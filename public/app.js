let selected='';
const packages=['25 Diamonds','50 Diamonds','115 Diamonds','240 Diamonds','355 Diamonds','610 Diamonds','1240 Diamonds','2530 Diamonds'];
const $=id=>document.getElementById(id);
packages.forEach(name=>{const el=document.createElement('button');el.type='button';el.className='pkg';el.textContent='💎 '+name;el.onclick=()=>{document.querySelectorAll('.pkg').forEach(x=>x.classList.remove('selected'));el.classList.add('selected');selected=name;};$('packages').appendChild(el);});
let cfg={};
fetch('/api/config').then(r=>r.json()).then(c=>{cfg=c.payments;updatePay();});
function updatePay(){const method=$('payment').value;const key={bKash:'bkash',Nagad:'nagad',Rocket:'rocket'}[method];const number=key&&cfg[key];$('payinfo').textContent=method?(number?`${method} Personal: ${number}. পেমেন্টের আগে অর্ডারটি অ্যাডমিনের সঙ্গে নিশ্চিত করুন।`:`${method} নম্বর এখনো যোগ করা হয়নি। WhatsApp-এ যোগাযোগ করুন।`):'প্যাকেজ ও পেমেন্ট নির্বাচন করুন।';}
$('payment').onchange=updatePay;
$('order').onclick=async()=>{const payload={uid:$('uid').value.trim(),package:selected,payment:$('payment').value,trxid:$('trxid').value.trim(),note:$('note').value.trim()};try{const r=await fetch('/api/orders',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});const d=await r.json();if(!r.ok)throw Error(d.error);$('result').textContent=`অর্ডার গ্রহণ করা হয়েছে। আপনার Order ID: ${d.orderId} — এটি সংরক্ষণ করুন।`; }catch(e){$('result').textContent=e.message;}};
$('track').onclick=async()=>{try{const r=await fetch('/api/track/'+encodeURIComponent($('trackid').value.trim()));const d=await r.json();if(!r.ok)throw Error(d.error);$('trackresult').textContent=`Order #${d.id} | ${d.package} | Status: ${d.status} | ${d.created_at}`;}catch(e){$('trackresult').textContent=e.message;}};
