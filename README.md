# PicMe - Mobile-First PWA Marketplace Setup Guide

PicMe เป็นเว็บแอปพลิเคชันมือถือ (PWA) เชื่อมต่อนิสิตนักศึกษาและบุคคลทั่วไปกับช่างภาพราคาประหยัด (iPhone & กล้องดิจิทัล) ด้วยระบบจับคู่ตาม **Moment / Vibe / Scene**

---

## 🚀 Quick Start (เริ่มต้นใช้งาน)

### 1. ติดตั้ง Dependencies
```bash
npm install
```

### 2. ตั้งค่า Environment Variables
คัดลอกไฟล์ `.env.example` ไปเป็น `.env.local`:
```bash
cp .env.example .env.local
```
กรอกข้อมูลของ Supabase:
```env
NEXT_PUBLIC_SUPABASE_URL=https://your-supabase-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key-here
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 3. ตั้งค่าฐานข้อมูล Supabase
เปิด Supabase Dashboard -> **SQL Editor** แล้วรันคำสั่งตามลำดับ:
1. `supabase/schema.sql`: โครงสร้างตารางทั้งหมด พร้อมเปิดใช้งาน Row Level Security (RLS) และ Storage Bucket policies
2. `supabase/seed.sql`: ข้อมูลตัวอย่างช่างภาพไทย 5 สไตล์, Tags, แพ็กเกจราคา และผลงานทดสอบ

### 4. รันแอปพลิเคชันสำหรับพัฒนา
```bash
npm run dev
```
เปิดใช้งานที่: [http://localhost:3000](http://localhost:3000)

---

## 📱 จุดเด่นของระบบที่พัฒนาใน Phase 1

1. **สลับบทบาทได้ทันที (Demo Role Switcher)**:
   - สลับระหว่าง **ลูกค้า (Customer)** และ **ช่างภาพ (Photographer)** ได้จากหน้าโปรไฟล์หรือแถบนำทาง
2. **ระบบแมตช์ตามมู้ด (Moment / Vibe / Scene)**:
   - ลูกค้าเลือกภาพ 3-5 รูปที่ชอบในหน้า `/discover/match` ระบบจะคำนวณ Tag Overlap และจัดอันดับช่างภาพที่ตรงกับไวบ์มากที่สุดพร้อมเปอร์เซ็นต์ความแมตช์
3. **การันตีสไตล์ตรงปก**:
   - ช่างภาพเลือก Signature Tags ได้สูงสุด 5 แท็ก
   - มีระบบลูกค้ารีวิว Style Match (ตรงปกเป๊ะ / ไม่ค่อยตรงปก) เฉพาะผู้ที่ผ่านการถ่ายงานสถานะ `completed` เท่านั้น
   - ช่างภาพสามารถกดตอบกลับรีวิวลูกค้าได้
4. **กระบวนการจองคิวครบวงจร**:
   - `pending` -> ช่างภาพได้รับใน Inbox -> กดตอบรับ (`accepted`) หรือ ปฏิเสธ (`declined`) -> กดจบงาน (`completed`) -> ปลดล็อกหน้ารีวิว
5. **บีบอัดรูปภาพฝั่งผู้ใช้ (Client-Side Compression)**:
   - แปลงและบีบอัดภาพเป็น WebP ก่อนอัปโหลด เพื่อให้ประหยัดแบนด์วิดท์และโหลดเร็วบนมือถือ
6. **PWA Installable**:
   - รองรับ Web App Manifest และ Service Worker แคชหน้าจอหลัก สามารถกด "Add to Home Screen" บน iOS Safari และ Android Chrome

---

## 🔮 Roadmap: สิ่งที่แนะนำให้พัฒนาใน Phase ถัดไป

1. **Chat & In-app Messaging**: ระบบพูดคุยสอบถามคิวงานแบบ Real-time ก่อนกดจอง
2. **LINE Integration**: แจ้งเตือนคิวงานและสถานะผ่าน LINE Notify / LINE OA
3. **Payment & Escrow System**: ระบบมัดจำและชำระเงินผ่าน PromptPay QR Code หรือบัตรเครดิต พร้อม Escrow ป้องกันการเทงาน
4. **Push Notifications**: ระบบแจ้งเตือน Web Push ผ่าน Service Worker เมื่อมีคำขอใหม่
5. **Admin Verification Panel**: ระบบตรวจสอบบัตรประชาชน / ผลงานช่างภาพก่อนให้ตรา Verified
