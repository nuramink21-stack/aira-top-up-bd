AIRA TOP UP BD — সেটআপ নির্দেশনা

প্রয়োজন: Node.js 18 বা নতুন সংস্করণ।

1) ZIP ফাইল Extract করুন।
2) টার্মিনালে প্রজেক্ট ফোল্ডারে যান।
3) চালান: npm install
4) .env.example কপি করে .env নামে রাখুন।
5) .env ফাইলে ADMIN_PASSWORD ও SESSION_SECRET অবশ্যই শক্তিশালী নতুন মান দিয়ে বদলান।
6) BKASH_NUMBER-এ আপনার নম্বর আছে। Nagad/Rocket নম্বর পরে .env ফাইলে যোগ করতে পারবেন।
7) চালান: npm start
8) ব্রাউজারে খুলুন: http://localhost:3000
9) Admin: http://localhost:3000/admin.html

গুরুত্বপূর্ণ:
- এটি একটি প্রাথমিক self-hosted starter; ইন্টারনেটে লাইভ করতে hosting/server ও domain লাগবে।
- Personal bKash নম্বরে স্বয়ংক্রিয় payment verification নেই। গ্রাহক টাকা পাঠালে অ্যাডমিনকে Transaction ID ও পেমেন্ট ম্যানুয়ালি যাচাই করতে হবে।
- অর্ডার সাবমিট হলেই ডায়মন্ড পাঠানো হয় না। যাচাই ও অনুমোদনের পর ডেলিভারি ম্যানুয়ালি করতে হবে।
- ডায়মন্ডের মূল্য এখানে ইচ্ছাকৃতভাবে নির্ধারণ করা হয়নি; আপনার অনুমোদিত মূল্যতালিকা বসাতে হবে।
- বাস্তব কাস্টমার ডেটা নেওয়ার আগে HTTPS, নিয়মিত database backup, শক্তিশালী admin password এবং hosting security নিশ্চিত করুন।
- Free Fire/Garena-এর সঙ্গে এই সাইটের কোনো অফিসিয়াল সম্পর্ক নেই।
