'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Plus, Trash2, Calendar, Clock, Check, AlertCircle } from 'lucide-react';
import { useAuth } from '@/lib/auth-context';

const DAYS = ['อาทิตย์ (Sun)', 'จันทร์ (Mon)', 'อังคาร (Tue)', 'พุธ (Wed)', 'พฤหัสบดี (Thu)', 'ศุกร์ (Fri)', 'เสาร์ (Sat)'];

export default function AvailabilityPage() {
  const router = useRouter();
  const { user, availability, addAvailabilitySlot, removeAvailabilitySlot, blockedDates, addBlockedDate, removeBlockedDate } = useAuth();

  const [selectedDay, setSelectedDay] = useState(0);
  const [startTime, setStartTime] = useState('09:00');
  const [endTime, setEndTime] = useState('18:00');

  const [blockedDateInput, setBlockedDateInput] = useState('');
  const [blockedReasonInput, setBlockedReasonInput] = useState('');

  const myAvailability = availability.filter((a) => a.photographer_id === user?.id);
  const myBlocked = blockedDates.filter((b) => b.photographer_id === user?.id);

  const handleAddSlot = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    if (startTime >= endTime) {
      alert('เวลาเริ่มต้นต้องน้อยกว่าเวลาสิ้นสุด');
      return;
    }
    addAvailabilitySlot({
      photographer_id: user.id,
      day_of_week: Number(selectedDay),
      start_time: startTime,
      end_time: endTime,
      is_active: true,
    });
    alert('เพิ่มช่วงเวลาว่างสำเร็จ');
  };

  const handleAddBlocked = (e: React.FormEvent) => {
    e.preventDefault();
    if (!blockedDateInput) return;
    addBlockedDate(blockedDateInput, blockedReasonInput.trim() || 'ติดธุระส่วนตัว');
    setBlockedDateInput('');
    setBlockedReasonInput('');
    alert('บันทึกวันปิดรับงานสำเร็จ');
  };

  return (
    <div className="flex flex-col min-h-screen pb-24 max-w-md mx-auto bg-slate-50">
      {/* Header */}
      <div className="sticky top-0 z-30 bg-white border-b border-slate-100 px-4 py-3 flex items-center justify-between">
        <button
          onClick={() => router.back()}
          className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-700 active:scale-95"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <span className="font-bold text-sm text-slate-800">จัดการตารางคิวงาน & วันว่าง</span>
        <div className="w-8" />
      </div>

      <div className="p-4 space-y-5">
        {/* Anti Double-booking Notice */}
        <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-3 flex items-start gap-2 text-emerald-900 text-xs">
          <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
          <p>
            <strong>ระบบป้องกันจองซ้อน (Double-Booking Prevention):</strong> ระบบจะตรวจสอบตารางว่างและป้องกันไม่ให้มีลูกค้านัดหมายชนกันในวันและเวลาเดียวกันทั้งหน้าเว็บและฐานข้อมูล
          </p>
        </div>

        {/* 1. Weekly Recurring Availability */}
        <div className="bg-white rounded-3xl p-4 border border-slate-100 shadow-xs space-y-3">
          <div>
            <h2 className="font-bold text-sm text-slate-900">วันและเวลาที่รับงานประจำสัปดาห์</h2>
            <p className="text-[11px] text-slate-400">ลูกค้าจะสามารถเลือกเวลาได้เฉพาะช่วงที่คุณเปิดรับ</p>
          </div>

          <form onSubmit={handleAddSlot} className="bg-slate-50 p-3 rounded-2xl border border-slate-200 text-xs space-y-2">
            <div>
              <label className="text-[11px] font-bold text-slate-600 block mb-1">วันในสัปดาห์</label>
              <select
                value={selectedDay}
                onChange={(e) => setSelectedDay(Number(e.target.value))}
                className="w-full bg-white border border-slate-200 rounded-xl p-2 font-medium"
              >
                {DAYS.map((day, idx) => (
                  <option key={idx} value={idx}>{day}</option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-[11px] font-bold text-slate-600 block mb-1">เวลาเริ่ม</label>
                <input
                  type="time"
                  value={startTime}
                  onChange={(e) => setStartTime(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded-xl p-2 font-medium"
                />
              </div>
              <div>
                <label className="text-[11px] font-bold text-slate-600 block mb-1">เวลาสิ้นสุด</label>
                <input
                  type="time"
                  value={endTime}
                  onChange={(e) => setEndTime(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded-xl p-2 font-medium"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-1 active:scale-98"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>เพิ่มช่วงเวลาว่าง</span>
            </button>
          </form>

          {/* Slots list */}
          <div className="space-y-1.5 pt-1">
            {myAvailability.length === 0 ? (
              <p className="text-xs text-slate-400 text-center py-2">ยังไม่ได้กำหนดวันว่างประจำสัปดาห์</p>
            ) : (
              myAvailability.map((slot) => (
                <div key={slot.id} className="flex items-center justify-between p-2.5 bg-slate-50 rounded-xl text-xs">
                  <span className="font-bold text-slate-700">{DAYS[slot.day_of_week]}</span>
                  <span className="text-slate-500">{slot.start_time} - {slot.end_time} น.</span>
                  <button
                    onClick={() => removeAvailabilitySlot(slot.id)}
                    className="text-slate-400 hover:text-rose-500"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>

        {/* 2. Blocked Dates (Vacation / Full days) */}
        <div className="bg-white rounded-3xl p-4 border border-slate-100 shadow-xs space-y-3">
          <div>
            <h2 className="font-bold text-sm text-slate-900">วันหยุด / ปิดรับคิวเฉพาะกิจ (Blocked Dates)</h2>
            <p className="text-[11px] text-slate-400">ปิดรับงานทั้งวันในวันที่ติดธุระ</p>
          </div>

          <form onSubmit={handleAddBlocked} className="bg-slate-50 p-3 rounded-2xl border border-slate-200 text-xs space-y-2">
            <div>
              <label className="text-[11px] font-bold text-slate-600 block mb-1">เลือกวันที่ต้องการปิดรับ</label>
              <input
                type="date"
                required
                value={blockedDateInput}
                onChange={(e) => setBlockedDateInput(e.target.value)}
                className="w-full bg-white border border-slate-200 rounded-xl p-2 font-medium"
              />
            </div>
            <div>
              <label className="text-[11px] font-bold text-slate-600 block mb-1">เหตุผล (ไม่บังคับ)</label>
              <input
                type="text"
                placeholder="เช่น ติดถ่ายงานสัมมนา, ไปเที่ยวต่างจังหวัด"
                value={blockedReasonInput}
                onChange={(e) => setBlockedReasonInput(e.target.value)}
                className="w-full bg-white border border-slate-200 rounded-xl p-2 font-medium"
              />
            </div>
            <button
              type="submit"
              className="w-full py-2 bg-rose-500 hover:bg-rose-600 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-1 active:scale-98"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>บันทึกวันปิดรับคิว</span>
            </button>
          </form>

          {/* Blocked Dates List */}
          <div className="space-y-1.5 pt-1">
            {myBlocked.length === 0 ? (
              <p className="text-xs text-slate-400 text-center py-2">ไม่มีวันปิดรับงาน</p>
            ) : (
              myBlocked.map((b) => (
                <div key={b.id} className="flex items-center justify-between p-2.5 bg-rose-50/60 border border-rose-100 rounded-xl text-xs">
                  <div>
                    <span className="font-bold text-rose-900 block">{b.blocked_date}</span>
                    <span className="text-[10px] text-rose-600">{b.reason}</span>
                  </div>
                  <button
                    onClick={() => removeBlockedDate(b.blocked_date)}
                    className="text-slate-400 hover:text-rose-500"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
