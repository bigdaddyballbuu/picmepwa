'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Calendar,
  Clock,
  MapPin,
  CheckCircle,
  XCircle,
  Clock4,
  Star,
  MessageCircle,
  CalendarDays,
  X,
  AlertTriangle,
} from 'lucide-react';
import { useAuth } from '@/lib/auth-context';
import { MOCK_PHOTOGRAPHERS } from '@/lib/mock-data';

export default function BookingsPage() {
  const { user, bookings, role, switchRole, cancelBooking, requestReschedule, respondReschedule, messages } = useAuth();
  const [filterTab, setFilterTab] = useState<'all' | 'pending' | 'accepted' | 'completed' | 'cancelled'>('all');

  // Cancel & Reschedule Modals
  const [cancelModalId, setCancelModalId] = useState<string | null>(null);
  const [cancelReason, setCancelReason] = useState('');
  const [rescheduleModalId, setRescheduleModalId] = useState<string | null>(null);
  const [newDate, setNewDate] = useState('');
  const [newTime, setNewTime] = useState('');
  const [rescheduleReason, setRescheduleReason] = useState('');

  // Customer's bookings
  const myBookings = bookings.filter((b) => b.customer_id === user?.id);

  const filtered = myBookings.filter((b) => {
    if (filterTab === 'all') return true;
    return b.status === filterTab;
  });

  const getUnreadCount = (bookingId: string) => {
    if (!user) return 0;
    return messages.filter(
      (m) => m.booking_id === bookingId && m.sender_id !== user.id && !m.read_at
    ).length;
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return (
          <span className="flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full bg-amber-50 text-amber-600 border border-amber-200">
            <Clock4 className="w-3 h-3" />
            รอช่างภาพตอบรับ
          </span>
        );
      case 'accepted':
        return (
          <span className="flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full bg-blue-50 text-blue-600 border border-blue-200">
            <CheckCircle className="w-3 h-3" />
            นัดหมายแล้ว
          </span>
        );
      case 'reschedule_requested':
        return (
          <span className="flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full bg-purple-50 text-purple-600 border border-purple-200">
            <CalendarDays className="w-3 h-3" />
            ขอเลื่อนนัด
          </span>
        );
      case 'completed':
        return (
          <span className="flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-200">
            <CheckCircle className="w-3 h-3" />
            ถ่ายงานสำเร็จ
          </span>
        );
      case 'cancelled':
        return (
          <span className="flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-500 border border-slate-200">
            <XCircle className="w-3 h-3" />
            ยกเลิกแล้ว
          </span>
        );
      case 'declined':
        return (
          <span className="flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full bg-rose-50 text-rose-600 border border-rose-200">
            <XCircle className="w-3 h-3" />
            ปฏิเสธคิว
          </span>
        );
      default:
        return null;
    }
  };

  const handleConfirmCancel = () => {
    if (!cancelModalId || !cancelReason.trim()) {
      alert('กรุณากรอกเหตุผลในการยกเลิก');
      return;
    }
    cancelBooking(cancelModalId, cancelReason.trim());
    setCancelModalId(null);
    setCancelReason('');
  };

  const handleConfirmReschedule = () => {
    if (!rescheduleModalId || !newDate || !newTime || !rescheduleReason.trim()) {
      alert('กรุณากรอกข้อมูลวัน เวลาใหม่ และเหตุผลให้ครบถ้วน');
      return;
    }
    requestReschedule(rescheduleModalId, newDate, newTime, rescheduleReason.trim());
    setRescheduleModalId(null);
    setNewDate('');
    setNewTime('');
    setRescheduleReason('');
  };

  return (
    <div className="flex flex-col min-h-screen pb-24">
      {/* Header */}
      <div className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-100 px-4 py-3 flex items-center justify-between">
        <div>
          <h1 className="text-lg font-bold text-slate-800">การจองของฉัน</h1>
          <p className="text-xs text-slate-400">ติดตามสถานะคิวถ่ายภาพและแชทกับช่างภาพ</p>
        </div>

        {/* Quick Switch */}
        <button
          onClick={() => switchRole('photographer')}
          className="text-[10px] bg-slate-100 text-slate-600 hover:bg-slate-200 px-2.5 py-1 rounded-full font-bold"
        >
          สลับเป็นช่างภาพ 🔄
        </button>
      </div>

      {/* Status Filter Tabs */}
      <div className="flex gap-2 p-4 pb-2 overflow-x-auto no-scrollbar">
        {[
          { key: 'all', label: 'ทั้งหมด' },
          { key: 'pending', label: 'รอดำเนินการ' },
          { key: 'accepted', label: 'ยืนยันแล้ว' },
          { key: 'completed', label: 'เสร็จสิ้น' },
          { key: 'cancelled', label: 'ยกเลิก' },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setFilterTab(tab.key as any)}
            className={`text-xs px-3.5 py-1.5 rounded-full whitespace-nowrap font-medium transition-all ${
              filterTab === tab.key
                ? 'bg-rose-500 text-white font-bold shadow-xs'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Bookings List */}
      <div className="p-4 space-y-3">
        {filtered.length === 0 ? (
          <div className="text-center py-16 space-y-3">
            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto text-2xl">
              📅
            </div>
            <h3 className="font-bold text-slate-700 text-sm">ยังไม่มีรายการจองในหมวดนี้</h3>
            <p className="text-xs text-slate-400 max-w-xs mx-auto">
              ลองเลือกหาช่างภาพที่คุณถูกใจ แล้วกดจองเพื่อเริ่มต้นคิวแรกของคุณ
            </p>
            <Link
              href="/discover"
              className="inline-block mt-2 bg-rose-500 text-white text-xs font-bold px-4 py-2 rounded-xl"
            >
              ค้นหาช่างภาพ
            </Link>
          </div>
        ) : (
          filtered.map((b) => {
            const photographer =
              MOCK_PHOTOGRAPHERS.find((p) => p.id === b.photographer_id) || MOCK_PHOTOGRAPHERS[0];
            const pkg =
              photographer.packages?.find((p) => p.id === b.package_id) || photographer.packages?.[0];
            const unread = getUnreadCount(b.id);

            return (
              <div
                key={b.id}
                className="bg-white border border-slate-100 rounded-2xl p-4 shadow-xs space-y-3"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="relative w-12 h-12 rounded-xl overflow-hidden shrink-0 border border-slate-100">
                      <Image
                        src={photographer.profile?.avatar_url || ''}
                        alt="photographer"
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <h3 className="font-bold text-sm text-slate-900">
                        {photographer.profile?.full_name}
                      </h3>
                      <p className="text-[11px] text-slate-500 font-medium">{pkg?.name}</p>
                    </div>
                  </div>
                  {getStatusBadge(b.status)}
                </div>

                {/* Details */}
                <div className="bg-slate-50/80 rounded-xl p-3 text-xs space-y-1.5 text-slate-600">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-3.5 h-3.5 text-slate-400" />
                    <span>
                      วันที่ <strong>{b.booking_date}</strong> เวลา <strong>{b.booking_time} น.</strong>
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5 text-slate-400" />
                    <span className="truncate">{b.location}</span>
                  </div>
                  {b.notes && (
                    <div className="text-[11px] text-slate-500 italic pt-1 border-t border-slate-200/50">
                      &quot;{b.notes}&quot;
                    </div>
                  )}

                  {/* Reschedule Proposal Display */}
                  {b.status === 'reschedule_requested' && (
                    <div className="bg-purple-50 p-2.5 rounded-lg border border-purple-200 text-purple-900 mt-2 space-y-1">
                      <div className="font-bold flex items-center gap-1 text-[11px]">
                        <AlertTriangle className="w-3.5 h-3.5 text-purple-600" />
                        <span>ขอเลื่อนเป็น: {b.reschedule_proposed_date} เวลา {b.reschedule_proposed_time} น.</span>
                      </div>
                      <p className="text-[10px] text-purple-700">เหตุผล: &quot;{b.reschedule_reason}&quot;</p>
                      {b.reschedule_proposed_by !== user?.id && (
                        <div className="flex gap-2 pt-1">
                          <button
                            onClick={() => respondReschedule(b.id, true)}
                            className="bg-purple-600 hover:bg-purple-700 text-white font-bold text-[10px] px-2.5 py-1 rounded-md"
                          >
                            ยอมรับการเลื่อน
                          </button>
                          <button
                            onClick={() => respondReschedule(b.id, false)}
                            className="bg-slate-200 text-slate-700 font-bold text-[10px] px-2.5 py-1 rounded-md"
                          >
                            ปฏิเสธ
                          </button>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Cancellation Reason Display */}
                  {b.status === 'cancelled' && b.cancel_reason && (
                    <div className="bg-slate-100 p-2 rounded-lg text-[11px] text-slate-600 mt-1">
                      <strong>เหตุผลที่ยกเลิก:</strong> &quot;{b.cancel_reason}&quot;
                    </div>
                  )}
                </div>

                {/* Action Row */}
                <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                  <span className="font-black text-rose-600 text-sm">
                    ฿{pkg?.price_thb.toLocaleString()}
                  </span>

                  <div className="flex items-center gap-2">
                    {/* Chat button (Available if accepted or completed) */}
                    {(b.status === 'accepted' || b.status === 'completed' || b.status === 'reschedule_requested') && (
                      <Link
                        href={`/bookings/${b.id}/chat`}
                        className="relative bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold px-3 py-1.5 rounded-xl flex items-center gap-1.5 active:scale-95 transition-all shadow-xs"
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

                    {/* Reschedule & Cancel options for upcoming accepted/pending bookings */}
                    {['pending', 'accepted'].includes(b.status) && (
                      <>
                        <button
                          onClick={() => {
                            setRescheduleModalId(b.id);
                            setNewDate(b.booking_date);
                            setNewTime(b.booking_time);
                          }}
                          className="text-xs text-purple-600 hover:text-purple-700 font-bold px-2 py-1 bg-purple-50 rounded-lg"
                        >
                          เลื่อนนัด
                        </button>
                        <button
                          onClick={() => setCancelModalId(b.id)}
                          className="text-xs text-slate-400 hover:text-rose-500 font-medium px-1"
                        >
                          ยกเลิก
                        </button>
                      </>
                    )}

                    {/* Review Button if completed */}
                    {b.status === 'completed' && !b.review && (
                      <Link
                        href={`/bookings/${b.id}/review`}
                        className="bg-amber-400 hover:bg-amber-500 text-slate-900 text-xs font-bold px-3 py-1.5 rounded-xl flex items-center gap-1 shadow-xs active:scale-95 transition-all"
                      >
                        <Star className="w-3.5 h-3.5 fill-slate-900" />
                        รีวิวสไตล์
                      </Link>
                    )}

                    {b.status === 'completed' && b.review && (
                      <span className="text-[11px] text-emerald-600 font-bold flex items-center gap-1">
                        <CheckCircle className="w-3.5 h-3.5" />
                        รีวิวแล้ว
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Cancel Modal */}
      {cancelModalId && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-5 max-w-xs w-full shadow-xl space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-sm text-slate-800">ยกเลิกการจองคิว</h3>
              <button onClick={() => setCancelModalId(null)} className="text-slate-400">
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs text-slate-500">
              กรุณาระบุเหตุผลในการยกเลิกเพื่อบันทึกในระบบและแจ้งให้อีกฝ่ายทราบ
            </p>
            <textarea
              rows={3}
              required
              value={cancelReason}
              onChange={(e) => setCancelReason(e.target.value)}
              placeholder="ระบุเหตุผล เช่น ติดสอบกะทันหัน, สภาพอากาศไม่เอื้ออำนวย..."
              className="w-full bg-slate-50 text-xs border border-slate-200 rounded-xl p-2.5 focus:outline-none focus:ring-1 focus:ring-rose-400"
            />
            <div className="flex gap-2 pt-1">
              <button
                onClick={() => setCancelModalId(null)}
                className="flex-1 py-2 bg-slate-100 text-slate-700 text-xs font-bold rounded-xl"
              >
                ย้อนกลับ
              </button>
              <button
                onClick={handleConfirmCancel}
                className="flex-1 py-2 bg-rose-500 hover:bg-rose-600 text-white text-xs font-bold rounded-xl"
              >
                ยืนยันยกเลิก
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Reschedule Modal */}
      {rescheduleModalId && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-5 max-w-xs w-full shadow-xl space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-sm text-slate-800">ขอเลื่อนวันและเวลาถ่าย</h3>
              <button onClick={() => setRescheduleModalId(null)} className="text-slate-400">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-2 text-xs">
              <div>
                <label className="text-[11px] font-bold text-slate-600 block mb-1">วันที่ต้องการเลื่อน</label>
                <input
                  type="date"
                  value={newDate}
                  onChange={(e) => setNewDate(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2"
                />
              </div>
              <div>
                <label className="text-[11px] font-bold text-slate-600 block mb-1">เวลา</label>
                <input
                  type="time"
                  value={newTime}
                  onChange={(e) => setNewTime(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2"
                />
              </div>
              <div>
                <label className="text-[11px] font-bold text-slate-600 block mb-1">เหตุผลในการขอเลื่อน</label>
                <textarea
                  rows={2}
                  value={rescheduleReason}
                  onChange={(e) => setRescheduleReason(e.target.value)}
                  placeholder="เช่น มหาลัยเลื่อนวันซ้อมรับปริญญา..."
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2"
                />
              </div>
            </div>
            <div className="flex gap-2 pt-1">
              <button
                onClick={() => setRescheduleModalId(null)}
                className="flex-1 py-2 bg-slate-100 text-slate-700 text-xs font-bold rounded-xl"
              >
                ยกเลิก
              </button>
              <button
                onClick={handleConfirmReschedule}
                className="flex-1 py-2 bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold rounded-xl"
              >
                ส่งคำขอเลื่อน
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
