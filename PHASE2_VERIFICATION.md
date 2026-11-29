# PicMe Phase 2 - Verification & Feature Documentation

Phase 2 builds upon the working Phase 1 architecture, prioritizing functionality, data integrity, and privacy.

---

## 📂 New Database Migrations & Seeds

1. **`supabase/migrations/002_phase2_schema.sql`**:
   - `user_role` extended to include `admin`.
   - `booking_status` extended to include `reschedule_requested`.
   - New tables:
     - `messages`: Per-booking chat with unread tracking & 14-day completion policy.
     - `photographer_availability`: Recurring weekly availability slots (0=Sun to 6=Sat).
     - `photographer_blocked_dates`: Ad-hoc blocked calendar dates.
     - `notifications`: User notifications with unread tracking.
     - `reports`: Content & profile reports for moderation.
     - `blocked_users`: Bilateral blocking of messaging & bookings.
   - Server-side trigger `trg_prevent_double_booking`: Blocks overlapping slots and blocked dates directly in PostgreSQL.
   - Storage buckets configured: `booking-deliveries-private` (private bucket for originals), `booking-deliveries-preview` (public previews), `chat-attachments`, `photographer-verification`.
2. **`supabase/seed_phase2.sql`**:
   - Seeds Admin profile (`ffffffff-ffff-ffff-ffff-000000000001`), pending photographer verification candidate (`เก้า ชัตเตอร์`), recurring availability slots, pre-seeded active chat messages, and notification entries.

---

## 🛠️ Summary of Phase 2 Implemented Features

### 1. Chat per booking (`/bookings/[id]/chat`)
- **Realtime ready**: Chat is scoped to `booking_id`, with sender/recipient tracking and image attachment support.
- **Access control**: Only active when booking status is `accepted` or `completed` (read-only 14 days after completion).
- **Unread counter**: Realtime badge on `/bookings` and `/inbox` items.

### 2. Photo delivery (`/inbox` and `/bookings/[id]`)
- **Watermarked Preview**: Photographer sends previews to customer.
- **High-Res Original Protection**: Original photos remain in private storage (`booking-deliveries-private`) until customer confirms delivery.
- **Customer Confirmation**: Customer inspects previews -> clicks "ยืนยันรับงาน" -> booking transitions to `completed` -> system yields time-limited Signed URLs for download.
- **Delivery Deadline & Overdue Flag**: Automatically calculates and warns photographers if past `delivery_deadline`.

### 3. Photographer availability & Server-side Double-booking Prevention (`/profile/availability`)
- Photographers can add/remove recurring weekday slots and block specific dates.
- Booking form `/bookings/new` rejects conflicting time slots before submission and database trigger `trg_prevent_double_booking` rejects conflicts server-side.

### 4. Cancel & Reschedule Flow
- Either customer or photographer can request rescheduling with proposed date/time and reason.
- Opposing side can accept (updating booking time) or decline (reverting back to accepted).
- Both parties can cancel with mandatory reason logging (`cancelled_by`, `cancelled_at`, `cancel_reason`).

### 5. Notifications & In-App Feed (`/notifications`)
- Dedicated `/notifications` screen displaying unread updates with direct booking deep-links.
- Pluggable `notify()` helper (`src/lib/notifications.ts`) configured for Email (Resend) and LINE Messaging API integration.

### 6. Basic Admin Panel (`/admin`)
- Accessible only when role is `admin`.
- Photographer Verification: Review submitted student card/ID photo and approve or reject.
- Report moderation & Hide/Unhide review toggle.

### 7. Report and User Blocking
- "รายงาน (Report)" button on photographer profiles, reviews, and inside chat.
- "บล็อกผู้ใช้ (Block)" action preventing messaging and new booking submissions between both accounts.

---

## 🧪 Manual Testing Instructions (Step-by-Step)

### A. Testing Roles & Role Switcher
1. Go to `/profile`.
2. Use the **โหมดการใช้งาน (Demo Mode)** switcher to toggle between:
   - **ลูกค้า (Customer - พลอย)**
   - **ช่างภาพ (Photographer - โฟกัส มช.)**
   - **แอดมิน (Admin)**

### B. Testing Chat per booking
1. As **ลูกค้า (Customer)**, go to `/bookings`. You will see an accepted booking with Focus CMU.
2. Click **"แชท"** (displays unread badge). Send text or click the photo icon to send a sample image.
3. Switch role to **ช่างภาพ (Photographer)** in `/profile`.
4. Go to `/inbox` -> click **"แชท"** -> view the incoming message and reply back.

### C. Testing Photo Delivery & Download
1. As **ช่างภาพ (Photographer)**, open `/inbox` -> click **"ส่งมอบรูปภาพให้ลูกค้า (Photo Delivery)"**.
2. Confirm submission of preview photos.
3. Switch role to **ลูกค้า (Customer)** -> open `/bookings/bbbbbbbb-bbbb-bbbb-bbbb-000000000003`.
4. Observe the watermarked preview grid. Click **"ตรวจสอบรูปแล้ว • ยืนยันรับงาน"**.
5. The booking status becomes `completed`, and the **"ดาวน์โหลดไฟล์ต้นฉบับความละเอียดสูง (Signed URL)"** button unlocks.

### D. Testing Availability & Double-Booking Prevention
1. As **ลูกค้า (Customer)**, try booking Focus CMU at `/bookings/new?photographerId=aaaaaaaa-aaaa-aaaa-aaaa-000000000001` on **2026-12-25** (which is a blocked date in seed data).
2. The form immediately displays the conflict warning and prevents booking submission.
3. As **ช่างภาพ (Photographer)**, visit `/profile/availability` to manage weekly working hours and blocked dates.

### E. Testing Admin Verification & Reports
1. Switch role to **แอดมิน (Admin)** in `/profile`.
2. Visit `/admin`.
3. Under **"อนุมัติช่างภาพ"**, observe the pending applicant "เก้า ชัตเตอร์" with student ID preview. Click **"อนุมัติ (Approve)"**.
4. Check **"รายงาน"** and **"ซ่อนเนื้อหา/รีวิว"** tabs to test content moderation.
