'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Camera, MapPin, Edit3, Shield, Star, LogOut, RefreshCw, Plus, Sparkles, Check } from 'lucide-react';
import { useAuth } from '@/lib/auth-context';
import { MOCK_PHOTOGRAPHERS } from '@/lib/mock-data';

export default function ProfilePage() {
  const { user, role, switchRole } = useAuth();

  const photographerProfile =
    role === 'photographer'
      ? MOCK_PHOTOGRAPHERS.find((p) => p.id === user?.id) || MOCK_PHOTOGRAPHERS[0]
      : null;

  return (
    <div className="flex flex-col min-h-screen pb-24">
      {/* Header */}
      <div className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-100 px-4 py-3 flex items-center justify-between">
        <h1 className="text-lg font-bold text-slate-800">โปรไฟล์ของฉัน</h1>
        <div className="flex items-center gap-1.5 bg-rose-50 px-2.5 py-1 rounded-full text-xs font-bold text-rose-600">
          <span>{role === 'photographer' ? 'ช่างภาพ 📷' : 'ลูกค้า 🎓'}</span>
        </div>
      </div>

      <div className="p-4 space-y-4">
        {/* User Card */}
        <div className="bg-white border border-slate-100 rounded-3xl p-4 shadow-xs flex items-center gap-4">
          <div className="relative w-16 h-16 rounded-2xl overflow-hidden border-2 border-rose-100 shrink-0">
            <Image
              src={user?.avatar_url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300'}
              alt={user?.full_name || 'User'}
              fill
              className="object-cover"
            />
          </div>
          <div className="flex-1 min-w-0">
            <h2 className="font-extrabold text-base text-slate-900 truncate">
              {user?.full_name}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">{user?.phone || '08x-xxx-xxxx'}</p>
            <div className="mt-2 inline-flex items-center gap-1 bg-slate-100 text-slate-600 text-[10px] font-bold px-2 py-0.5 rounded-md">
              <Shield className="w-3 h-3 text-slate-400" />
              <span>ยืนยันเบอร์โทรแล้ว</span>
            </div>
          </div>
        </div>

        {/* Demo Role Switcher Section */}
        <div className="bg-gradient-to-r from-slate-900 to-slate-800 text-white rounded-3xl p-4 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-xs">โหมดการใช้งาน (Demo Mode)</h3>
              <p className="text-[11px] text-slate-300">
                สลับบทบาทระหว่าง ลูกค้า, ช่างภาพ และ แอดมิน เพื่อทดสอบระบบได้ทันที
              </p>
            </div>
            <RefreshCw className="w-4 h-4 text-slate-400" />
          </div>

          <div className="grid grid-cols-3 gap-1.5 pt-1">
            <button
              onClick={() => switchRole('customer')}
              className={`py-2 px-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1 ${
                role === 'customer'
                  ? 'bg-rose-500 text-white shadow-md'
                  : 'bg-white/10 text-slate-300 hover:bg-white/20'
              }`}
            >
              <span>ลูกค้า</span>
              {role === 'customer' && <Check className="w-3.5 h-3.5" />}
            </button>
            <button
              onClick={() => switchRole('photographer')}
              className={`py-2 px-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1 ${
                role === 'photographer'
                  ? 'bg-rose-500 text-white shadow-md'
                  : 'bg-white/10 text-slate-300 hover:bg-white/20'
              }`}
            >
              <span>ช่างภาพ</span>
              {role === 'photographer' && <Check className="w-3.5 h-3.5" />}
            </button>
            <button
              onClick={() => switchRole('admin')}
              className={`py-2 px-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1 ${
                role === 'admin'
                  ? 'bg-amber-500 text-slate-900 shadow-md font-black'
                  : 'bg-white/10 text-slate-300 hover:bg-white/20'
              }`}
            >
              <span>แอดมิน</span>
              {role === 'admin' && <Check className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>

        {/* Quick Nav Links */}
        <div className="grid grid-cols-2 gap-2">
          <Link
            href="/notifications"
            className="p-3 bg-white border border-slate-100 rounded-2xl flex items-center justify-between text-xs font-bold text-slate-700 shadow-xs hover:border-rose-200"
          >
            <span>🔔 การแจ้งเตือน</span>
            <span className="text-slate-400">&gt;</span>
          </Link>
          {role === 'photographer' ? (
            <Link
              href="/profile/availability"
              className="p-3 bg-white border border-slate-100 rounded-2xl flex items-center justify-between text-xs font-bold text-slate-700 shadow-xs hover:border-rose-200"
            >
              <span>📅 จัดการคิว & วันว่าง</span>
              <span className="text-slate-400">&gt;</span>
            </Link>
          ) : role === 'admin' ? (
            <Link
              href="/admin"
              className="p-3 bg-slate-900 text-white rounded-2xl flex items-center justify-between text-xs font-bold shadow-xs hover:bg-slate-800"
            >
              <span>🛡️ แผงควบคุม Admin</span>
              <span className="text-slate-400">&gt;</span>
            </Link>
          ) : (
            <Link
              href="/bookings"
              className="p-3 bg-white border border-slate-100 rounded-2xl flex items-center justify-between text-xs font-bold text-slate-700 shadow-xs hover:border-rose-200"
            >
              <span>📋 การจองของฉัน</span>
              <span className="text-slate-400">&gt;</span>
            </Link>
          )}
        </div>

        {/* Photographer Profile Management Section (if role === photographer) */}
        {role === 'photographer' && photographerProfile && (
          <div className="bg-white border border-slate-100 rounded-3xl p-4 shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-bold text-sm text-slate-900">จัดการข้อมูลช่างภาพ</h3>
                <p className="text-[11px] text-slate-400">อุปกรณ์, แท็กประจำตัว, และแพ็กเกจราคา</p>
              </div>
              <Link
                href="/profile/edit"
                className="bg-rose-50 text-rose-600 hover:bg-rose-100 px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1"
              >
                <Edit3 className="w-3.5 h-3.5" />
                แก้ไขข้อมูล
              </Link>
            </div>

            <div className="bg-slate-50 rounded-2xl p-3 text-xs space-y-2 text-slate-600">
              <div className="flex items-center justify-between">
                <span className="text-slate-400">อุปกรณ์หลัก:</span>
                <span className="font-bold text-slate-800">{photographerProfile.equipment}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">พื้นที่รับงาน:</span>
                <span className="font-bold text-slate-800">{photographerProfile.area}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">คะแนนเฉลี่ย:</span>
                <span className="font-bold text-amber-500 flex items-center gap-0.5">
                  <Star className="w-3 h-3 fill-amber-400" />
                  {photographerProfile.rating_avg.toFixed(2)} ({photographerProfile.reviews_count} รีวิว)
                </span>
              </div>
            </div>

            {/* Signature Tags */}
            <div>
              <span className="text-[11px] font-bold text-slate-400 block mb-1">
                Signature Tags ที่เลือก (สูงสุด 5 แท็ก):
              </span>
              <div className="flex flex-wrap gap-1">
                {photographerProfile.tags?.map((t) => (
                  <span
                    key={t.id}
                    className="text-[11px] bg-rose-50 text-rose-600 px-2 py-0.5 rounded-lg font-medium"
                  >
                    #{t.label_th}
                  </span>
                ))}
              </div>
            </div>

            {/* Portfolio Overview */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[11px] font-bold text-slate-400">
                  รูปในพอร์ตโฟลิโอ ({photographerProfile.portfolio?.length || 0} ภาพ)
                </span>
                <Link href="/profile/edit" className="text-[11px] text-rose-500 font-bold">
                  + อัปโหลดเพิ่ม
                </Link>
              </div>
              <div className="grid grid-cols-4 gap-1.5">
                {photographerProfile.portfolio?.slice(0, 4).map((p) => (
                  <div key={p.id} className="relative aspect-square rounded-xl overflow-hidden bg-slate-100">
                    <Image src={p.image_url} alt="port" fill className="object-cover" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Quick App Info */}
        <div className="bg-slate-50 rounded-2xl p-4 text-xs text-slate-400 space-y-1.5 text-center">
          <p className="font-bold text-slate-600">PicMe Web App v1.0 (PWA)</p>
          <p>Next.js 16 + Tailwind CSS + Supabase + PWA Service Worker</p>
          <p>© 2026 PicMe Marketplace for Thai Students</p>
        </div>
      </div>
    </div>
  );
}
