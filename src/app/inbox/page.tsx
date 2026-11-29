'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Calendar,
  Clock,
  MapPin,
  Check,
  X,
  CheckCircle,
  MessageCircle,
  UploadCloud,
  AlertTriangle,
  Download,
  ShieldCheck,
  FileText,
  CalendarDays,
} from 'lucide-react';
import { useAuth } from '@/lib/auth-context';

export default function PhotographerInboxPage() {
  const {
    user,
    bookings,
    updateBookingStatus,
    replyReview,
    switchRole,
    deliverPhotos,
    respondReschedule,
    messages,
  } = useAuth();
  const [tab, setTab] = useState<'pending' | 'accepted' | 'completed'>('pending');
  const [replyInput, setReplyInput] = useState<{ [bookingId: string]: string }>({});

  // Delivery Modal State
  const [deliveryModalId, setDeliveryModalId] = useState<string | null>(null);
  const [deliveryDeadlineDays, setDeliveryDeadlineDays] = useState(5);
  const [previewUrls, setPreviewUrls] = useState<string[]>([
    'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=600&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=600&auto=format&fit=crop&q=80',
  ]);

  // Filter requests for current photographer
  const myRequests = bookings.filter((b) => b.photographer_id === user?.id);
  const currentItems = myRequests.filter((b) => {
    if (tab === 'pending') return b.status === 'pending' || b.status === 'reschedule_requested';
    if (tab === 'accepted') return b.status === 'accepted';
    return b.status === 'completed';
  });

  const getUnreadCount = (bookingId: string) => {
    if (!user) return 0;
    return messages.filter(
      (m) => m.booking_id === bookingId && m.sender_id !== user.id && !m.read_at
    ).length;
  };

  const handleAccept = (id: string) => {
    updateBookingStatus(id, 'accepted');
  };

  const handleDecline = (id: string) => {
    const reason = prompt('ระบุเหตุผลในการปฏิเสธ (เช่น คิวเต็ม, สถานที่ไกลเกินไป):') || 'ติดคิวอื่นในช่วงเวลาดังกล่าว';
    updateBookingStatus(id, 'declined', reason);
  };

  const handleSendReply = (bookingId: string) => {
    const text = replyInput[bookingId];
    if (!text || !text.trim()) return;
    replyReview(bookingId, text.trim());
    setReplyInput({ ...replyInput, [bookingId]: '' });
  };

  const handleConfirmDeliver = () => {
    if (!deliveryModalId) return;
    // Low-res watermarked previews + high-res originals stored in private bucket
    const originals = previewUrls.map((url) => `${url}&res=original_raw_highres`);
    deliverPhotos(deliveryModalId, previewUrls, originals, deliveryDeadlineDays);
    setDeliveryModalId(null);
    alert('ส่งมอบรูปภาพตัวอย่างให้ลูกค้าเรียบร้อยแล้ว! ลูกค้าจะตรวจสอบและกด "ยืนยันรับรูป"');
  };

  return (
    <div className="flex flex-col min-h-screen pb-24">
      {/* Header */}
      <div className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-100 px-4 py-3 flex items-center justify-between">
        <div>
          <h1 className="text-lg font-bold text-slate-800">กล่องงานช่างภาพ (Inbox)</h1>
          <p className="text-xs text-slate-400">จัดการคำขอจอง แชท และส่งมอบรูปภาพ</p>
        </div>

        {/* Quick Demo Switcher */}
        <button
          onClick={() => switchRole('customer')}
          className="text-[10px] bg-rose-50 text-rose-600 hover:bg-rose-100 px-2.5 py-1 rounded-full font-bold"
        >
          สลับเป็นลูกค้า 👤
        </button>
      </div>

      {/* Tabs */}
      <div className="grid grid-cols-3 p-4 pb-2 gap-2 text-center text-xs">
        {[
          { key: 'pending', label: 'รอดำเนินการ', count: myRequests.filter((r) => r.status === 'pending' || r.status === 'reschedule_requested').length },
          { key: 'accepted', label: 'กำลังดำเนินการ', count: myRequests.filter((r) => r.status === 'accepted').length },
          { key: 'completed', label: 'สำเร็จแล้ว', count: myRequests.filter((r) => r.status === 'completed').length },
        ].map((item) => (
          <button
            key={item.key}
            onClick={() => setTab(item.key as any)}
            className={`py-2 px-3 rounded-xl font-bold transition-all flex flex-col items-center gap-0.5 ${
              tab === item.key
                ? 'bg-slate-900 text-white shadow-sm'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            <span>{item.label}</span>
            <span
              className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                tab === item.key ? 'bg-rose-500 text-white' : 'bg-slate-200 text-slate-600'
              }`}
            >
              {item.count}
            </span>
          </button>
        ))}
      </div>

      {/* Requests Feed */}
      <div className="p-4 space-y-4">
        {currentItems.length === 0 ? (
          <div className="text-center py-16 text-slate-400 text-xs space-y-2">
            <div className="text-3xl">📥</div>
            <p className="font-medium">ไม่มีรายการในหมวดนี้</p>
          </div>
        ) : (
          currentItems.map((item) => {
            const unread = getUnreadCount(item.id);

            // Overdue check
            const deadlineTime = item.delivery_deadline ? new Date(item.delivery_deadline).getTime() : 0;
            const isOverdue = item.status === 'accepted' && deadlineTime > 0 && Date.now() > deadlineTime;

            return (
              <div
                key={item.id}
                className="bg-white border border-slate-100 rounded-3xl p-4 shadow-xs space-y-3"
              >
                {/* Header */}
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center font-bold text-sm">
                      ลูกค้า
                    </div>
                    <div>
                      <h3 className="font-bold text-sm text-slate-900">คำขอจองคิว</h3>
                      <p className="text-[11px] text-slate-400">รหัสจอง #{item.id.slice(0, 8)}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5">
                    {/* Chat button */}
                    {item.status !== 'declined' && (
                      <Link
                        href={`/bookings/${item.id}/chat`}
                        className="relative bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold px-3 py-1.5 rounded-xl flex items-center gap-1 active:scale-95 transition-all shadow-xs"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span>แชท</span>
                        {unread > 0 && (
                          <span className="w-4 h-4 bg-rose-500 text-white text-[9px] font-black rounded-full flex items-center justify-center">
                            {unread}
                          </span>
                        )}
                      </Link>
                    )}
                  </div>
                </div>

                {/* Overdue Warning Flag */}
                {isOverdue && (
                  <div className="bg-rose-50 border border-rose-200 rounded-2xl p-2.5 flex items-center gap-2 text-rose-700 text-xs font-bold">
                    <AlertTriangle className="w-4 h-4 shrink-0 text-rose-500" />
                    <span>⚠️ เกินกำหนดส่งมอบรูปภาพแล้ว! กรุณาส่งมอบภาพให้ลูกค้าโดยเร็ว</span>
                  </div>
                )}

                {/* Schedule Info */}
                <div className="bg-slate-50 rounded-2xl p-3 text-xs space-y-1.5 text-slate-700">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-3.5 h-3.5 text-slate-400" />
                    <span>
                      วันที่: <strong>{item.booking_date}</strong> เวลา <strong>{item.booking_time} น.</strong>
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5 text-slate-400" />
                    <span>สถานที่: <strong>{item.location}</strong></span>
                  </div>
                  {item.delivery_deadline && item.status === 'accepted' && (
                    <div className="flex items-center gap-2 text-amber-700 font-medium">
                      <Clock className="w-3.5 h-3.5 text-amber-500" />
                      <span>
                        กำหนดส่งรูป: {new Date(item.delivery_deadline).toLocaleDateString('th-TH')}
                      </span>
                    </div>
                  )}
                  {item.notes && (
                    <div className="pt-2 border-t border-slate-200/60 text-slate-600">
                      <strong className="text-slate-800">บรีฟลูกค้า:</strong> &quot;{item.notes}&quot;
                    </div>
                  )}
                </div>

                {/* Reschedule Proposal if customer requested */}
                {item.status === 'reschedule_requested' && (
                  <div className="bg-purple-50 p-3 rounded-2xl border border-purple-200 text-purple-900 text-xs space-y-2">
                    <div className="font-bold flex items-center gap-1.5">
                      <CalendarDays className="w-4 h-4 text-purple-600" />
                      <span>ลูกค้าขอเลื่อนวันเวลาเป็น: {item.reschedule_proposed_date} เวลา {item.reschedule_proposed_time} น.</span>
                    </div>
                    <p className="text-[11px] text-purple-700">&quot;{item.reschedule_reason}&quot;</p>
                    <div className="flex gap-2 pt-1">
                      <button
                        onClick={() => respondReschedule(item.id, true)}
                        className="flex-1 py-1.5 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-xl text-xs"
                      >
                        ยอมรับการเลื่อน
                      </button>
                      <button
                        onClick={() => respondReschedule(item.id, false)}
                        className="flex-1 py-1.5 bg-slate-200 text-slate-700 font-bold rounded-xl text-xs"
                      >
                        คงวันเวลาเดิม
                      </button>
                    </div>
                  </div>
                )}

                {/* Photo Delivery Previews if uploaded */}
                {item.delivery_photos_preview && item.delivery_photos_preview.length > 0 && (
                  <div className="bg-slate-50 p-3 rounded-2xl border border-slate-200 space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-slate-800">
                        ภาพตัวอย่างที่ส่งแล้ว ({item.delivery_photos_preview.length} รูป)
                      </span>
                      {item.confirmed_at ? (
                        <span className="text-[11px] text-emerald-600 font-bold flex items-center gap-1">
                          <CheckCircle className="w-3.5 h-3.5" />
                          ลูกค้ายืนยันแล้ว
                        </span>
                      ) : (
                        <span className="text-[11px] text-amber-600 font-medium">
                          รอลูกค้ากดยืนยันรับงาน
                        </span>
                      )}
                    </div>
                    <div className="grid grid-cols-4 gap-1.5">
                      {item.delivery_photos_preview.map((p, i) => (
                        <div key={i} className="relative aspect-square rounded-lg overflow-hidden border border-slate-200">
                          <Image src={p} alt="preview" fill className="object-cover" />
                          <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                            <span className="text-[8px] text-white font-black tracking-widest uppercase opacity-80">
                              PICME
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Action Buttons */}
                {item.status === 'pending' && (
                  <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100">
                    <button
                      onClick={() => handleDecline(item.id)}
                      className="py-2.5 bg-slate-100 hover:bg-slate-200 active:scale-95 text-slate-700 font-bold text-xs rounded-xl transition-all flex items-center justify-center gap-1"
                    >
                      <X className="w-3.5 h-3.5" />
                      ปฏิเสธคิว
                    </button>
                    <button
                      onClick={() => handleAccept(item.id)}
                      className="py-2.5 bg-emerald-500 hover:bg-emerald-600 active:scale-95 text-white font-bold text-xs rounded-xl shadow-sm transition-all flex items-center justify-center gap-1"
                    >
                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                      รับงานนี้
                    </button>
                  </div>
                )}

                {/* Delivery Action Button (accepted status) */}
                {item.status === 'accepted' && (
                  <div className="pt-2 border-t border-slate-100">
                    <button
                      onClick={() => setDeliveryModalId(item.id)}
                      className="w-full py-2.5 bg-gradient-to-r from-rose-500 to-rose-600 hover:from-rose-600 text-white font-bold text-xs rounded-xl shadow-sm flex items-center justify-center gap-1.5 active:scale-98 transition-all"
                    >
                      <UploadCloud className="w-4 h-4" />
                      <span>{item.delivery_photos_preview?.length ? 'อัปเดตส่งรูปภาพเพิ่ม' : 'ส่งมอบรูปภาพให้ลูกค้า (Photo Delivery)'}</span>
                    </button>
                  </div>
                )}

                {/* Review section if completed */}
                {item.status === 'completed' && item.review && (
                  <div className="bg-amber-50/60 border border-amber-200/50 rounded-2xl p-3 space-y-2 mt-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-amber-900">
                        คะแนนรีวิว: {item.review.rating} ดาว ⭐
                      </span>
                      {item.review.style_match && (
                        <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full">
                          สไตล์ตรงปก ✓
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-700">{item.review.comment}</p>

                    {/* Reply Form */}
                    {item.review.reply_text ? (
                      <div className="bg-white p-2.5 rounded-xl border border-slate-100 text-[11px] text-slate-600">
                        <strong className="text-rose-600">ตอบกลับแล้ว:</strong> {item.review.reply_text}
                      </div>
                    ) : (
                      <div className="flex gap-2 pt-1">
                        <input
                          type="text"
                          placeholder="ตอบกลับรีวิวลูกค้า..."
                          value={replyInput[item.id] || ''}
                          onChange={(e) =>
                            setReplyInput({ ...replyInput, [item.id]: e.target.value })
                          }
                          className="flex-1 bg-white border border-slate-200 text-xs rounded-xl px-3 py-1.5 focus:outline-none focus:ring-1 focus:ring-rose-400"
                        />
                        <button
                          onClick={() => handleSendReply(item.id)}
                          className="bg-slate-900 text-white text-xs font-bold px-3 py-1.5 rounded-xl"
                        >
                          ตอบกลับ
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* Photo Delivery Modal */}
      {deliveryModalId && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-5 max-w-sm w-full shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-extrabold text-sm text-slate-900">ส่งมอบรูปภาพให้ลูกค้า</h3>
                <p className="text-[11px] text-slate-400">ภาพพรีวิวจะติดลายน้ำอัตโนมัติ</p>
              </div>
              <button onClick={() => setDeliveryModalId(null)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="bg-slate-50 p-3 rounded-2xl border border-slate-200 text-xs space-y-2">
              <span className="font-bold text-slate-700 block">รูปตัวอย่างที่พร้อมส่ง ({previewUrls.length} ภาพ):</span>
              <div className="grid grid-cols-2 gap-2">
                {previewUrls.map((url, i) => (
                  <div key={i} className="relative aspect-square rounded-xl overflow-hidden border border-slate-200">
                    <Image src={url} alt="deliver" fill className="object-cover" />
                    <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                      <span className="text-[10px] text-white font-black tracking-widest uppercase">
                        PREVIEW
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                กำหนดส่งภาพฉบับสมบูรณ์ (วัน)
              </label>
              <input
                type="number"
                min={1}
                max={30}
                value={deliveryDeadlineDays}
                onChange={(e) => setDeliveryDeadlineDays(Number(e.target.value))}
                className="w-full bg-slate-50 border border-slate-200 text-xs rounded-xl p-2.5 font-bold"
              />
            </div>

            <div className="bg-emerald-50 text-emerald-800 p-2.5 rounded-xl text-[11px] flex items-start gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>
                เมื่อลูกค้าตรวจสอบพรีวิวและกด &quot;ยืนยันรับงาน&quot; ระบบจะออก Signed URL ให้ดาวน์โหลดไฟล์ต้นฉบับความละเอียดสูงทันที
              </span>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => setDeliveryModalId(null)}
                className="flex-1 py-2.5 bg-slate-100 text-slate-700 font-bold text-xs rounded-xl"
              >
                ยกเลิก
              </button>
              <button
                onClick={handleConfirmDeliver}
                className="flex-1 py-2.5 bg-rose-500 hover:bg-rose-600 text-white font-bold text-xs rounded-xl shadow-md"
              >
                ยืนยันส่งภาพ
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
