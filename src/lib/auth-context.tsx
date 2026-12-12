'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  UserRole,
  Profile,
  Booking,
  Message,
  PhotographerAvailability,
  PhotographerBlockedDate,
  NotificationItem,
  Report,
  BlockedUser,
  PhotographerProfile,
} from '@/types/database.types';
import { MOCK_PHOTOGRAPHERS } from '@/lib/mock-data';

interface AuthContextType {
  user: Profile | null;
  role: UserRole;
  switchRole: (newRole: UserRole) => void;
  loginAs: (role: UserRole, id?: string) => void;
  logout: () => void;
  // Bookings
  bookings: Booking[];
  addBooking: (booking: Booking) => { success: boolean; error?: string };
  updateBookingStatus: (id: string, status: Booking['status'], declineReason?: string) => void;
  cancelBooking: (id: string, reason: string) => void;
  requestReschedule: (id: string, newDate: string, newTime: string, reason: string) => void;
  respondReschedule: (id: string, accept: boolean) => void;
  // Photo Delivery
  deliverPhotos: (bookingId: string, previews: string[], originals: string[], deadlineDays?: number) => void;
  confirmDelivery: (bookingId: string) => void;
  getSignedDownloadUrls: (bookingId: string) => Promise<string[]>;
  // Reviews
  addReview: (bookingId: string, rating: number, comment: string, styleMatch: boolean) => void;
  replyReview: (bookingId: string, replyText: string) => void;
  // Chat
  messages: Message[];
  sendMessage: (bookingId: string, body?: string, imageUrl?: string) => void;
  markMessagesAsRead: (bookingId: string) => void;
  // Availability & Blocks
  availability: PhotographerAvailability[];
  blockedDates: PhotographerBlockedDate[];
  addAvailabilitySlot: (slot: Omit<PhotographerAvailability, 'id'>) => void;
  removeAvailabilitySlot: (slotId: string) => void;
  addBlockedDate: (blockedDate: string, reason: string) => void;
  removeBlockedDate: (blockedDate: string) => void;
  isSlotAvailable: (photographerId: string, dateStr: string, timeStr: string) => { available: boolean; reason?: string };
  // Notifications
  notifications: NotificationItem[];
  markNotificationAsRead: (notificationId: string) => void;
  // Admin & Moderation
  photographersList: PhotographerProfile[];
  approvePhotographer: (id: string) => void;
  rejectPhotographer: (id: string) => void;
  toggleHidePortfolioItem: (itemId: string) => void;
  toggleHideReview: (reviewId: string) => void;
  toggleSuspendUser: (userId: string) => void;
  reports: Report[];
  submitReport: (targetType: Report['target_type'], targetId: string, reason: string) => void;
  resolveReport: (reportId: string, status: Report['status'], adminNotes?: string) => void;
  // User Blocking
  blockedUsers: BlockedUser[];
  blockUser: (targetUserId: string) => void;
  unblockUser: (targetUserId: string) => void;
  isUserBlocked: (userId1: string, userId2: string) => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const DEMO_CUSTOMER: Profile = {
  id: 'cccccccc-cccc-cccc-cccc-000000000001',
  role: 'customer',
  full_name: 'พลอย (นิสิตจุฬาฯ)',
  avatar_url: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=300&auto=format&fit=crop&q=80',
  phone: '089-123-4567',
};

export const DEMO_PHOTOGRAPHER: Profile = {
  id: 'aaaaaaaa-aaaa-aaaa-aaaa-000000000001',
  role: 'photographer',
  full_name: 'โฟกัส มช. (Focus)',
  avatar_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80',
  phone: '081-987-6543',
};

export const DEMO_ADMIN: Profile = {
  id: 'ffffffff-ffff-ffff-ffff-000000000001',
  role: 'admin',
  full_name: 'แอดมิน PicMe (Admin)',
  avatar_url: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&auto=format&fit=crop&q=80',
  phone: '080-000-0000',
};

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [role, setRole] = useState<UserRole>('customer');
  const [user, setUser] = useState<Profile | null>(DEMO_CUSTOMER);

  // 1. Bookings State
  const [bookings, setBookings] = useState<Booking[]>([
    {
      id: 'bbbbbbbb-bbbb-bbbb-bbbb-000000000001',
      customer_id: 'cccccccc-cccc-cccc-cccc-000000000001',
      photographer_id: 'aaaaaaaa-aaaa-aaaa-aaaa-000000000001',
      package_id: 'p1-2',
      booking_date: '2026-11-10',
      booking_time: '16:00',
      location: 'อ่างแก้ว มหาวิทยาลัยเชียงใหม่',
      notes: 'ถ่ายรูปเล่นกับแฟนครับ อยากได้ฟีลเผลอๆ แสงเย็นส้มๆ',
      reference_images: [
        'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=600&auto=format&fit=crop&q=80'
      ],
      status: 'completed',
      created_at: new Date(Date.now() - 86400000 * 5).toISOString(),
      updated_at: new Date(Date.now() - 86400000 * 3).toISOString(),
      review: {
        id: 'rev-1',
        booking_id: 'bbbbbbbb-bbbb-bbbb-bbbb-000000000001',
        customer_id: 'cccccccc-cccc-cccc-cccc-000000000001',
        photographer_id: 'aaaaaaaa-aaaa-aaaa-aaaa-000000000001',
        rating: 5,
        comment: 'ช่างภาพใจดีมากครับ ถ่ายรูปสวยเป๊ะตามที่คุยไว้เลย แนะนำท่าโพสท์เก่งมาก ได้รูปไวเว่อร์ แนะนำเลยครับ!',
        photos: [],
        style_match: true,
        reply_text: 'ขอบคุณมากๆ ครับ ยินดีที่ได้ร่วมงานกันครับ มีโอกาสแวะมาเชียงใหม่ทักมาได้เสมอนะครับ 😊',
        replied_at: new Date(Date.now() - 86400000 * 4).toISOString(),
      }
    },
    {
      id: 'bbbbbbbb-bbbb-bbbb-bbbb-000000000003',
      customer_id: 'cccccccc-cccc-cccc-cccc-000000000001',
      photographer_id: 'aaaaaaaa-aaaa-aaaa-aaaa-000000000001',
      package_id: 'p1-1',
      booking_date: '2026-12-05',
      booking_time: '15:00',
      location: 'อ่างแก้ว ม.เชียงใหม่',
      notes: 'ถ่ายรูปรับปริญญานอกรอบกับครอบครัวครับ',
      reference_images: [
        'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=600&auto=format&fit=crop&q=80'
      ],
      status: 'accepted',
      delivery_deadline: new Date(Date.now() + 86400000 * 5).toISOString(),
      created_at: new Date(Date.now() - 86400000 * 1).toISOString(),
      updated_at: new Date().toISOString(),
    },
    {
      id: 'bbbbbbbb-bbbb-bbbb-bbbb-000000000002',
      customer_id: 'cccccccc-cccc-cccc-cccc-000000000001',
      photographer_id: 'aaaaaaaa-aaaa-aaaa-aaaa-000000000002',
      package_id: 'p2-1',
      booking_date: '2026-11-28',
      booking_time: '17:30',
      location: 'สยามสแควร์วัน ชั้นดาดฟ้า',
      notes: 'อยากได้ภาพสตรีทแฟชั่นเท่ๆ กับแสงนีออนครับ',
      reference_images: [
        'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=600&auto=format&fit=crop&q=80'
      ],
      status: 'pending',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    }
  ]);

  // 2. Chat Messages State
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'msg-1',
      booking_id: 'bbbbbbbb-bbbb-bbbb-bbbb-000000000003',
      sender_id: 'cccccccc-cccc-cccc-cccc-000000000001',
      body: 'สวัสดีครับพี่โฟกัส นัดเจอกันแถวลานจอดรถอ่างแก้วได้ไหมครับ',
      created_at: new Date(Date.now() - 7200000).toISOString(),
      read_at: new Date(Date.now() - 3600000).toISOString(),
    },
    {
      id: 'msg-2',
      booking_id: 'bbbbbbbb-bbbb-bbbb-bbbb-000000000003',
      sender_id: 'aaaaaaaa-aaaa-aaaa-aaaa-000000000001',
      body: 'สวัสดีครับน้องพลอย ได้เลยครับ เดี๋ยวพี่เตรียมเลนส์พอร์ตเทรตไปให้ครับผม!',
      created_at: new Date(Date.now() - 3600000).toISOString(),
    }
  ]);

  // 3. Availability & Blocked Dates State
  const [availability, setAvailability] = useState<PhotographerAvailability[]>([
    { id: 'av-1', photographer_id: 'aaaaaaaa-aaaa-aaaa-aaaa-000000000001', day_of_week: 0, start_time: '09:00', end_time: '18:00', is_active: true },
    { id: 'av-2', photographer_id: 'aaaaaaaa-aaaa-aaaa-aaaa-000000000001', day_of_week: 5, start_time: '13:00', end_time: '19:00', is_active: true },
    { id: 'av-3', photographer_id: 'aaaaaaaa-aaaa-aaaa-aaaa-000000000001', day_of_week: 6, start_time: '08:00', end_time: '18:30', is_active: true },
  ]);

  const [blockedDates, setBlockedDates] = useState<PhotographerBlockedDate[]>([
    { id: 'bl-1', photographer_id: 'aaaaaaaa-aaaa-aaaa-aaaa-000000000001', blocked_date: '2026-12-25', reason: 'ติดถ่ายงานสัมมนาเต็มวัน' }
  ]);

  // 4. Notifications State
  const [notifications, setNotifications] = useState<NotificationItem[]>([
    {
      id: 'notif-1',
      user_id: 'cccccccc-cccc-cccc-cccc-000000000001',
      booking_id: 'bbbbbbbb-bbbb-bbbb-bbbb-000000000003',
      type: 'booking_accepted',
      title: 'ช่างภาพยืนยันคิวงานแล้ว!',
      body: 'คุณโฟกัสตอบรับคิวงานวันที่ 5 ธ.ค. แล้ว ตอนนี้คุณสามารถแชทคุยรายละเอียดได้เลย',
      is_read: false,
      created_at: new Date(Date.now() - 3600000 * 2).toISOString(),
    },
    {
      id: 'notif-2',
      user_id: 'aaaaaaaa-aaaa-aaaa-aaaa-000000000001',
      booking_id: 'bbbbbbbb-bbbb-bbbb-bbbb-000000000003',
      type: 'new_message',
      title: 'มีข้อความใหม่',
      body: 'พลอย: นัดเจอกันแถวลานจอดรถอ่างแก้วได้ไหมครับ',
      is_read: false,
      created_at: new Date(Date.now() - 3600000).toISOString(),
    }
  ]);

  // 5. Photographers State (including unapproved for admin review)
  const [photographersList, setPhotographersList] = useState<PhotographerProfile[]>([
    ...MOCK_PHOTOGRAPHERS.map(p => ({ ...p, approval_status: 'approved' as const })),
    {
      id: 'aaaaaaaa-aaaa-aaaa-aaaa-000000000099',
      bio: 'ช่างภาพหน้าใหม่ ถ่ายโพรไฟล์นิสิต ม.ธรรมศาสตร์ รังสิต โทนสตรีทคลีนๆ',
      equipment: '📷 Sony A6400 + Sigma 30mm f/1.4',
      area: 'ม.ธรรมศาสตร์ รังสิต',
      rating_avg: 0,
      reviews_count: 0,
      is_verified: false,
      approval_status: 'pending',
      id_card_url: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=600&auto=format&fit=crop&q=80',
      profile: {
        id: 'aaaaaaaa-aaaa-aaaa-aaaa-000000000099',
        role: 'photographer',
        full_name: 'เก้า ชัตเตอร์ (Kao Shutter)',
        avatar_url: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=300&auto=format&fit=crop&q=80',
      },
      tags: [
        { id: '11111111-1111-1111-1111-000000000002', category: 'moment', name: 'profile', label_th: 'โพรไฟล์ / พอร์ต' },
        { id: '22222222-2222-2222-2222-000000000005', category: 'vibe', name: 'street', label_th: 'สตรีท แฟชั่น' },
      ],
      packages: [
        { id: 'pkg-99', photographer_id: 'aaaaaaaa-aaaa-aaaa-aaaa-000000000099', name: 'Student Profile 1 ชม.', duration_hours: 1, edited_photos_count: 15, price_thb: 800 }
      ],
      portfolio: [
        { id: 'port-99', photographer_id: 'aaaaaaaa-aaaa-aaaa-aaaa-000000000099', image_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&auto=format&fit=crop&q=80', caption: 'พอร์ตทดลอง' }
      ]
    }
  ]);

  // 6. Reports State
  const [reports, setReports] = useState<Report[]>([
    {
      id: 'rep-1',
      reporter_id: 'cccccccc-cccc-cccc-cccc-000000000001',
      target_type: 'profile',
      target_id: 'aaaaaaaa-aaaa-aaaa-aaaa-000000000099',
      reason: 'ข้อมูลอุปกรณ์ไม่ชัดเจน รบกวนตรวจสอบ',
      status: 'pending',
      created_at: new Date(Date.now() - 86400000).toISOString(),
      reporter: DEMO_CUSTOMER,
    }
  ]);

  // 7. Blocked Users State
  const [blockedUsers, setBlockedUsers] = useState<BlockedUser[]>([]);

  // LocalStorage Persistence
  useEffect(() => {
    try {
      const savedRole = localStorage.getItem('picme_role') as UserRole;
      if (savedRole) {
        setRole(savedRole);
        if (savedRole === 'admin') setUser(DEMO_ADMIN);
        else if (savedRole === 'photographer') setUser(DEMO_PHOTOGRAPHER);
        else setUser(DEMO_CUSTOMER);
      }
      const savedBookings = localStorage.getItem('picme_bookings_v2');
      if (savedBookings) setBookings(JSON.parse(savedBookings));
      const savedMessages = localStorage.getItem('picme_messages_v2');
      if (savedMessages) setMessages(JSON.parse(savedMessages));
      const savedBlocked = localStorage.getItem('picme_blocked_v2');
      if (savedBlocked) setBlockedUsers(JSON.parse(savedBlocked));
      const savedNotifs = localStorage.getItem('picme_notifications_v2');
      if (savedNotifs) setNotifications(JSON.parse(savedNotifs));
    } catch {
      // ignore
    }
  }, []);

  const persistBookings = (newBookings: Booking[]) => {
    setBookings(newBookings);
    try { localStorage.setItem('picme_bookings_v2', JSON.stringify(newBookings)); } catch {}
  };

  const persistMessages = (newMessages: Message[]) => {
    setMessages(newMessages);
    try { localStorage.setItem('picme_messages_v2', JSON.stringify(newMessages)); } catch {}
  };

  const persistNotifications = (newNotifs: NotificationItem[]) => {
    setNotifications(newNotifs);
    try { localStorage.setItem('picme_notifications_v2', JSON.stringify(newNotifs)); } catch {}
  };

  const persistBlockedUsers = (newBlocked: BlockedUser[]) => {
    setBlockedUsers(newBlocked);
    try { localStorage.setItem('picme_blocked_v2', JSON.stringify(newBlocked)); } catch {}
  };

  const switchRole = (newRole: UserRole) => {
    setRole(newRole);
    if (newRole === 'admin') setUser(DEMO_ADMIN);
    else if (newRole === 'photographer') setUser(DEMO_PHOTOGRAPHER);
    else setUser(DEMO_CUSTOMER);
    try { localStorage.setItem('picme_role', newRole); } catch {}
  };

  const loginAs = (targetRole: UserRole) => switchRole(targetRole);
  const logout = () => setUser(null);

  // Helper to add in-app notification & trigger server-side Telegram/Email notify
  const sendNotification = (userId: string, bookingId: string | undefined, type: NotificationItem['type'], title: string, body: string) => {
    const newNotif: NotificationItem = {
      id: 'notif-' + Date.now(),
      user_id: userId,
      booking_id: bookingId,
      type,
      title,
      body,
      is_read: false,
      created_at: new Date().toISOString(),
    };
    persistNotifications([newNotif, ...notifications]);

    // Fire-and-forget to server-side /api/notify (Telegram Bot)
    fetch('/api/notify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, body, type, bookingId }),
    }).catch(() => {
      // Ignore network errors in demo/offline mode
    });
  };

  // Availability & Double-Booking Check
  const isSlotAvailable = (photographerId: string, dateStr: string, timeStr: string) => {
    // 1. Check blocked dates
    const isBlocked = blockedDates.some(
      (b) => b.photographer_id === photographerId && b.blocked_date === dateStr
    );
    if (isBlocked) {
      return { available: false, reason: 'ช่างภาพปิดรับคิวงานในวันที่เลือกนี้' };
    }

    // 2. Check weekly availability
    const dateObj = new Date(dateStr);
    const dayOfWeek = dateObj.getDay(); // 0-6
    const hasWeeklySlot = availability.some(
      (a) => a.photographer_id === photographerId && a.day_of_week === dayOfWeek && a.is_active
    );
    // If photographer has defined slots, enforce them
    const photographerHasConfig = availability.some((a) => a.photographer_id === photographerId);
    if (photographerHasConfig && !hasWeeklySlot) {
      return { available: false, reason: 'ช่างภาพไม่ได้รับงานในวันประจำสัปดาห์นี้' };
    }

    // 3. Double booking check
    const hasConflict = bookings.some(
      (b) =>
        b.photographer_id === photographerId &&
        b.booking_date === dateStr &&
        b.booking_time === timeStr &&
        ['pending', 'accepted', 'reschedule_requested'].includes(b.status)
    );
    if (hasConflict) {
      return { available: false, reason: 'ช่างภาพมีนัดหมายในช่วงวันและเวลานี้แล้ว' };
    }

    return { available: true };
  };

  // User Blocking Check
  const isUserBlocked = (userId1: string, userId2: string) => {
    return blockedUsers.some(
      (b) =>
        (b.blocker_id === userId1 && b.blocked_id === userId2) ||
        (b.blocker_id === userId2 && b.blocked_id === userId1)
    );
  };

  // Booking Actions
  const addBooking = (booking: Booking) => {
    if (isUserBlocked(booking.customer_id, booking.photographer_id)) {
      return { success: false, error: 'คุณไม่สามารถทำการจองกับผู้ใช้นี้ได้เนื่องจากมีการบล็อกกัน' };
    }

    const check = isSlotAvailable(booking.photographer_id, booking.booking_date, booking.booking_time);
    if (!check.available) {
      return { success: false, error: check.reason };
    }

    const updated = [booking, ...bookings];
    persistBookings(updated);

    // Notify photographer
    sendNotification(
      booking.photographer_id,
      booking.id,
      'booking_requested',
      'มีคำขอจองคิวใหม่!',
      `ลูกค้าได้ส่งคำขอจองคิววันที่ ${booking.booking_date} เวลา ${booking.booking_time} น.`
    );

    return { success: true };
  };

  const updateBookingStatus = (id: string, status: Booking['status'], declineReason?: string) => {
    const targetBooking = bookings.find((b) => b.id === id);
    const updated = bookings.map((b) => {
      if (b.id === id) {
        return {
          ...b,
          status,
          decline_reason: declineReason || b.decline_reason,
          updated_at: new Date().toISOString(),
        };
      }
      return b;
    });
    persistBookings(updated);

    if (targetBooking) {
      if (status === 'accepted') {
        sendNotification(
          targetBooking.customer_id,
          id,
          'booking_accepted',
          'คำขอจองได้รับการตอบรับ!',
          'ช่างภาพยืนยันคิวแล้ว ตอนนี้คุณสามารถแชทคุยรายละเอียดนัดหมายได้ทันที'
        );
      } else if (status === 'declined') {
        sendNotification(
          targetBooking.customer_id,
          id,
          'booking_declined',
          'คำขอจองถูกปฏิเสธ',
          `ช่างภาพไม่สามารถรับคิวนี้ได้: ${declineReason || 'ติดธุระ'}`
        );
      }
    }
  };

  const cancelBooking = (id: string, reason: string) => {
    const targetBooking = bookings.find((b) => b.id === id);
    if (!targetBooking || !user) return;

    const updated = bookings.map((b) => {
      if (b.id === id) {
        return {
          ...b,
          status: 'cancelled' as const,
          cancelled_by: user.id,
          cancelled_at: new Date().toISOString(),
          cancel_reason: reason,
          updated_at: new Date().toISOString(),
        };
      }
      return b;
    });
    persistBookings(updated);

    const notifyUserId = user.id === targetBooking.customer_id ? targetBooking.photographer_id : targetBooking.customer_id;
    sendNotification(
      notifyUserId,
      id,
      'booking_cancelled',
      'การจองถูกยกเลิก',
      `${user.full_name} ได้ยกเลิกการจอง: "${reason}"`
    );
  };

  const requestReschedule = (id: string, newDate: string, newTime: string, reason: string) => {
    const targetBooking = bookings.find((b) => b.id === id);
    if (!targetBooking || !user) return;

    // Check conflict for new slot
    const check = isSlotAvailable(targetBooking.photographer_id, newDate, newTime);
    if (!check.available) {
      alert(check.reason);
      return;
    }

    const updated = bookings.map((b) => {
      if (b.id === id) {
        return {
          ...b,
          status: 'reschedule_requested' as const,
          reschedule_proposed_by: user.id,
          reschedule_proposed_date: newDate,
          reschedule_proposed_time: newTime,
          reschedule_reason: reason,
          updated_at: new Date().toISOString(),
        };
      }
      return b;
    });
    persistBookings(updated);

    const notifyUserId = user.id === targetBooking.customer_id ? targetBooking.photographer_id : targetBooking.customer_id;
    sendNotification(
      notifyUserId,
      id,
      'booking_rescheduled',
      'มีคำขอเลื่อนนัดหมาย',
      `${user.full_name} ขอเลื่อนเป็นวันที่ ${newDate} เวลา ${newTime} น. เหตุผล: "${reason}"`
    );
  };

  const respondReschedule = (id: string, accept: boolean) => {
    const targetBooking = bookings.find((b) => b.id === id);
    if (!targetBooking) return;

    const updated = bookings.map((b) => {
      if (b.id === id) {
        if (accept && b.reschedule_proposed_date && b.reschedule_proposed_time) {
          return {
            ...b,
            status: 'accepted' as const,
            booking_date: b.reschedule_proposed_date,
            booking_time: b.reschedule_proposed_time,
            reschedule_proposed_by: undefined,
            reschedule_proposed_date: undefined,
            reschedule_proposed_time: undefined,
            reschedule_reason: undefined,
            updated_at: new Date().toISOString(),
          };
        } else {
          return {
            ...b,
            status: 'accepted' as const, // revert back to accepted original
            reschedule_proposed_by: undefined,
            reschedule_proposed_date: undefined,
            reschedule_proposed_time: undefined,
            reschedule_reason: undefined,
            updated_at: new Date().toISOString(),
          };
        }
      }
      return b;
    });
    persistBookings(updated);
  };

  // Photo Delivery
  const deliverPhotos = (bookingId: string, previews: string[], originals: string[], deadlineDays: number = 7) => {
    const targetBooking = bookings.find((b) => b.id === bookingId);
    const deadline = new Date(Date.now() + deadlineDays * 86400000).toISOString();

    const updated = bookings.map((b) => {
      if (b.id === bookingId) {
        return {
          ...b,
          delivery_photos_preview: previews,
          delivery_photos_original: originals,
          delivered_at: new Date().toISOString(),
          delivery_deadline: b.delivery_deadline || deadline,
          updated_at: new Date().toISOString(),
        };
      }
      return b;
    });
    persistBookings(updated);

    if (targetBooking) {
      sendNotification(
        targetBooking.customer_id,
        bookingId,
        'photos_delivered',
        'ช่างภาพส่งภาพตัวอย่างแล้ว!',
        'คุณสามารถเปิดดูรูปตัวอย่าง และกด "ยืนยันรับงาน" เพื่อดาวน์โหลดรูปต้นฉบับความละเอียดสูง'
      );
    }
  };

  const confirmDelivery = (bookingId: string) => {
    const targetBooking = bookings.find((b) => b.id === bookingId);
    const updated = bookings.map((b) => {
      if (b.id === bookingId) {
        return {
          ...b,
          status: 'completed' as const,
          confirmed_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        };
      }
      return b;
    });
    persistBookings(updated);

    if (targetBooking) {
      sendNotification(
        targetBooking.photographer_id,
        bookingId,
        'photos_confirmed',
        'ลูกค้ายืนยันรับงานแล้ว 🎉',
        'งานถ่ายภาพเสร็จสมบูรณ์เรียบร้อย ลูกค้าสามารถเขียนรีวิวได้แล้ว'
      );
    }
  };

  const getSignedDownloadUrls = async (bookingId: string) => {
    const booking = bookings.find((b) => b.id === bookingId);
    if (!booking || !booking.delivery_photos_original) return [];
    // Simulate generation of secure signed download URLs expiring in 60 minutes
    return booking.delivery_photos_original.map(
      (url) => `${url}&token=signed_exp_${Date.now() + 3600000}`
    );
  };

  // Chat
  const sendMessage = (bookingId: string, body?: string, imageUrl?: string) => {
    const targetBooking = bookings.find((b) => b.id === bookingId);
    if (!targetBooking || !user) return;

    if (isUserBlocked(targetBooking.customer_id, targetBooking.photographer_id)) {
      alert('ไม่สามารถส่งข้อความได้เนื่องจากมีการบล็อกกัน');
      return;
    }

    const newMsg: Message = {
      id: 'msg-' + Date.now(),
      booking_id: bookingId,
      sender_id: user.id,
      body,
      image_url: imageUrl,
      created_at: new Date().toISOString(),
    };
    persistMessages([...messages, newMsg]);

    const recipientId = user.id === targetBooking.customer_id ? targetBooking.photographer_id : targetBooking.customer_id;
    sendNotification(
      recipientId,
      bookingId,
      'new_message',
      `ข้อความใหม่จาก ${user.full_name}`,
      body ? (body.length > 50 ? body.slice(0, 50) + '...' : body) : 'ส่งรูปภาพ'
    );
  };

  const markMessagesAsRead = (bookingId: string) => {
    if (!user) return;
    const updated = messages.map((m) => {
      if (m.booking_id === bookingId && m.sender_id !== user.id && !m.read_at) {
        return { ...m, read_at: new Date().toISOString() };
      }
      return m;
    });
    persistMessages(updated);
  };

  // Reviews
  const addReview = (bookingId: string, rating: number, comment: string, styleMatch: boolean) => {
    const updated = bookings.map((b) => {
      if (b.id === bookingId) {
        return {
          ...b,
          review: {
            id: 'rev-' + Date.now(),
            booking_id: bookingId,
            customer_id: b.customer_id,
            photographer_id: b.photographer_id,
            rating,
            comment,
            photos: [],
            style_match: styleMatch,
            created_at: new Date().toISOString(),
          },
        };
      }
      return b;
    });
    persistBookings(updated);
  };

  const replyReview = (bookingId: string, replyText: string) => {
    const updated = bookings.map((b) => {
      if (b.id === bookingId && b.review) {
        return {
          ...b,
          review: {
            ...b.review,
            reply_text: replyText,
            replied_at: new Date().toISOString(),
          },
        };
      }
      return b;
    });
    persistBookings(updated);
  };

  // Availability Management
  const addAvailabilitySlot = (slot: Omit<PhotographerAvailability, 'id'>) => {
    const newSlot: PhotographerAvailability = {
      ...slot,
      id: 'av-' + Date.now(),
    };
    setAvailability([...availability, newSlot]);
  };

  const removeAvailabilitySlot = (slotId: string) => {
    setAvailability(availability.filter((s) => s.id !== slotId));
  };

  const addBlockedDate = (blockedDate: string, reason: string) => {
    if (!user) return;
    const newBlocked: PhotographerBlockedDate = {
      id: 'bl-' + Date.now(),
      photographer_id: user.id,
      blocked_date: blockedDate,
      reason,
      created_at: new Date().toISOString(),
    };
    setBlockedDates([...blockedDates, newBlocked]);
  };

  const removeBlockedDate = (blockedDate: string) => {
    setBlockedDates(blockedDates.filter((b) => b.blocked_date !== blockedDate));
  };

  // Notifications
  const markNotificationAsRead = (notificationId: string) => {
    const updated = notifications.map((n) =>
      n.id === notificationId ? { ...n, is_read: true, read_at: new Date().toISOString() } : n
    );
    persistNotifications(updated);
  };

  // Admin Actions
  const approvePhotographer = (id: string) => {
    setPhotographersList(
      photographersList.map((p) =>
        p.id === id
          ? { ...p, approval_status: 'approved' as const, approved_at: new Date().toISOString() }
          : p
      )
    );
  };

  const rejectPhotographer = (id: string) => {
    setPhotographersList(
      photographersList.map((p) =>
        p.id === id ? { ...p, approval_status: 'rejected' as const } : p
      )
    );
  };

  const toggleHidePortfolioItem = (itemId: string) => {
    setPhotographersList(
      photographersList.map((p) => ({
        ...p,
        portfolio: p.portfolio?.map((item) =>
          item.id === itemId ? { ...item, is_hidden: !item.is_hidden } : item
        ),
      }))
    );
  };

  const toggleHideReview = (reviewId: string) => {
    const updated = bookings.map((b) => {
      if (b.review && b.review.id === reviewId) {
        return {
          ...b,
          review: {
            ...b.review,
            is_hidden: !b.review.is_hidden,
          },
        };
      }
      return b;
    });
    persistBookings(updated);
  };

  const toggleSuspendUser = (userId: string) => {
    // Suspend toggle simulation
    alert(`อัปเดตสถานะระงับผู้ใช้รหัส ${userId} เรียบร้อยแล้ว`);
  };

  // Reports
  const submitReport = (targetType: Report['target_type'], targetId: string, reason: string) => {
    if (!user) return;
    const newReport: Report = {
      id: 'rep-' + Date.now(),
      reporter_id: user.id,
      target_type: targetType,
      target_id: targetId,
      reason,
      status: 'pending',
      created_at: new Date().toISOString(),
      reporter: user,
    };
    setReports([newReport, ...reports]);
  };

  const resolveReport = (reportId: string, status: Report['status'], adminNotes?: string) => {
    setReports(
      reports.map((r) =>
        r.id === reportId
          ? { ...r, status, admin_notes: adminNotes, resolved_at: new Date().toISOString() }
          : r
      )
    );
  };

  // User Blocking
  const blockUser = (targetUserId: string) => {
    if (!user) return;
    if (user.id === targetUserId) return;
    const newBlock: BlockedUser = {
      id: 'block-' + Date.now(),
      blocker_id: user.id,
      blocked_id: targetUserId,
      created_at: new Date().toISOString(),
    };
    persistBlockedUsers([...blockedUsers, newBlock]);
  };

  const unblockUser = (targetUserId: string) => {
    if (!user) return;
    persistBlockedUsers(
      blockedUsers.filter(
        (b) => !(b.blocker_id === user.id && b.blocked_id === targetUserId)
      )
    );
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        role,
        switchRole,
        loginAs,
        logout,
        bookings,
        addBooking,
        updateBookingStatus,
        cancelBooking,
        requestReschedule,
        respondReschedule,
        deliverPhotos,
        confirmDelivery,
        getSignedDownloadUrls,
        addReview,
        replyReview,
        messages,
        sendMessage,
        markMessagesAsRead,
        availability,
        blockedDates,
        addAvailabilitySlot,
        removeAvailabilitySlot,
        addBlockedDate,
        removeBlockedDate,
        isSlotAvailable,
        notifications,
        markNotificationAsRead,
        photographersList,
        approvePhotographer,
        rejectPhotographer,
        toggleHidePortfolioItem,
        toggleHideReview,
        toggleSuspendUser,
        reports,
        submitReport,
        resolveReport,
        blockedUsers,
        blockUser,
        unblockUser,
        isUserBlocked,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
