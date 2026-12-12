const express = require('express');
const session = require('express-session');
const helmet = require('helmet');
const Database = require('better-sqlite3');
const path = require('path');
require('dotenv').config();

const app = express();
const db = new Database('aira-topup.sqlite');
db.pragma('journal_mode = WAL');
db.exec(`
CREATE TABLE IF NOT EXISTS orders (
 id INTEGER PRIMARY KEY AUTOINCREMENT,
 uid TEXT NOT NULL, package TEXT NOT NULL, payment TEXT NOT NULL,
 trxid TEXT DEFAULT '', customer_note TEXT DEFAULT '',
 status TEXT NOT NULL DEFAULT 'Pending',
 created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
`);
app.use(helmet({contentSecurityPolicy:false}));
app.use(express.json({limit:'20kb'}));
app.use(express.urlencoded({extended:false}));
app.use(session({
 secret: process.env.SESSION_SECRET || 'replace-this-secret-before-deploy',
 resave:false, saveUninitialized:false,
 cookie:{httpOnly:true,sameSite:'strict',secure:process.env.NODE_ENV==='production',maxAge:2*60*60*1000}
}));
app.use(express.static(path.join(__dirname,'public')));

const packages = ['25 Diamonds','50 Diamonds','115 Diamonds','240 Diamonds','355 Diamonds','610 Diamonds','1240 Diamonds','2530 Diamonds'];
const payments = ['bKash','Nagad','Rocket'];
const config = () => ({
 bkash:process.env.BKASH_NUMBER || '01601450225',
 nagad:process.env.NAGAD_NUMBER || '',
 rocket:process.env.ROCKET_NUMBER || ''
});
const adminOnly=(req,res,next)=>{
 if(!req.session.admin) return res.status(401).json({error:'Admin login required'});
 next();
};

app.get('/api/config',(req,res)=>res.json({payments:config()}));
app.post('/api/orders',(req,res)=>{
 const {uid,package:pkg,payment,trxid='',note=''}=req.body||{};
 if(!/^[0-9]{5,20}$/.test(String(uid||''))) return res.status(400).json({error:'সঠিক Player UID দিন।'});
 if(!packages.includes(pkg)) return res.status(400).json({error:'সঠিক Diamond Package নির্বাচন করুন।'});
 if(!payments.includes(payment)) return res.status(400).json({error:'পেমেন্ট পদ্ধতি নির্বাচন করুন।'});
 const result=db.prepare('INSERT INTO orders(uid,package,payment,trxid,customer_note) VALUES(?,?,?,?,?)')
  .run(String(uid),pkg,payment,String(trxid).slice(0,80),String(note).slice(0,300));
 res.json({ok:true,orderId:result.lastInsertRowid});
});
app.get('/api/track/:id',(req,res)=>{
 const order=db.prepare('SELECT id,package,status,created_at FROM orders WHERE id=?').get(Number(req.params.id));
 if(!order) return res.status(404).json({error:'অর্ডার পাওয়া যায়নি।'});
 res.json(order);
});
app.post('/api/admin/login',(req,res)=>{
 const user=process.env.ADMIN_USERNAME||'admin';
 const pass=process.env.ADMIN_PASSWORD;
 if(!pass) return res.status(503).json({error:'সার্ভারে ADMIN_PASSWORD সেট করা হয়নি।'});
 if(req.body.username!==user || req.body.password!==pass) return res.status(401).json({error:'লগইন তথ্য সঠিক নয়।'});
 req.session.admin=true; res.json({ok:true});
});
app.post('/api/admin/logout',adminOnly,(req,res)=>req.session.destroy(()=>res.json({ok:true})));
app.get('/api/admin/me',(req,res)=>res.json({loggedIn:!!req.session.admin}));
app.get('/api/admin/orders',adminOnly,(req,res)=>{
 res.json(db.prepare('SELECT * FROM orders ORDER BY id DESC LIMIT 300').all());
});
app.patch('/api/admin/orders/:id',adminOnly,(req,res)=>{
 const allowed=['Pending','Checking','Completed','Rejected'];
 if(!allowed.includes(req.body.status)) return res.status(400).json({error:'Invalid status'});
 const result=db.prepare('UPDATE orders SET status=? WHERE id=?').run(req.body.status,Number(req.params.id));
 if(!result.changes) return res.status(404).json({error:'অর্ডার পাওয়া যায়নি।'});
 res.json({ok:true});
});
app.listen(process.env.PORT||3000,()=>console.log('AIRA TOP UP BD running on port '+(process.env.PORT||3000)));
