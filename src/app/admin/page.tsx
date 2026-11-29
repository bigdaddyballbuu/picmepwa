'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Shield,
  Check,
  X,
  AlertTriangle,
  Eye,
  EyeOff,
  UserCheck,
  UserX,
  RefreshCw,
  Search,
} from 'lucide-react';
import { useAuth } from '@/lib/auth-context';

export default function AdminDashboardPage() {
  const {
    user,
    role,
    switchRole,
    photographersList,
    approvePhotographer,
    rejectPhotographer,
    toggleHidePortfolioItem,
    toggleHideReview,
    toggleSuspendUser,
    reports,
    resolveReport,
    bookings,
  } = useAuth();

  const [tab, setTab] = useState<'verifications' | 'reports' | 'moderation'>('verifications');

  // Guard for admin role
  if (role !== 'admin') {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center space-y-3">
        <Shield className="w-12 h-12 text-rose-500 mx-auto" />
        <h2 className="text-base font-bold text-slate-800">หน้านี้สำหรับผู้ดูแลระบบ (Admin) เท่านั้น</h2>
        <p className="text-xs text-slate-500 max-w-xs">
          คุณสามารถกดสลับบทบาทเป็นแอดมินเพื่อทดสอบระบบได้ทันที
        </p>
        <button
          onClick={() => switchRole('admin')}
          className="bg-slate-900 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-md active:scale-95"
        >
          สลับเป็น Admin (Demo Mode) 🛡️
        </button>
      </div>
    );
  }

  const pendingPhotographers = photographersList.filter((p) => p.approval_status === 'pending');
  const allReviews = bookings.filter((b) => b.review).map((b) => b.review!);

  return (
    <div className="flex flex-col min-h-screen pb-24 max-w-md mx-auto bg-slate-50">
      {/* Header */}
      <div className="sticky top-0 z-30 bg-slate-900 text-white px-4 py-3 flex items-center justify-between shadow-md">
        <div className="flex items-center gap-2">
          <Shield className="w-5 h-5 text-rose-400" />
          <div>
            <h1 className="font-black text-sm tracking-tight">PicMe Admin Center</h1>
            <p className="text-[10px] text-slate-300">ระบบตรวจสอบและจัดการแพลตฟอร์ม</p>
          </div>
        </div>

        <button
          onClick={() => switchRole('customer')}
          className="text-[10px] bg-white/20 hover:bg-white/30 px-2.5 py-1 rounded-full font-bold"
        >
          ออกจาก Admin ✕
        </button>
      </div>

      {/* Admin Tabs */}
      <div className="grid grid-cols-3 p-3 gap-1.5 bg-slate-100 text-xs font-bold text-center">
        <button
          onClick={() => setTab('verifications')}
          className={`py-2 px-1 rounded-xl transition-all ${
            tab === 'verifications' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          อนุมัติช่างภาพ ({pendingPhotographers.length})
        </button>
        <button
          onClick={() => setTab('reports')}
          className={`py-2 px-1 rounded-xl transition-all ${
            tab === 'reports' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          รายงาน ({reports.filter((r) => r.status === 'pending').length})
        </button>
        <button
          onClick={() => setTab('moderation')}
          className={`py-2 px-1 rounded-xl transition-all ${
            tab === 'moderation' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          ซ่อนเนื้อหา/รีวิว
        </button>
      </div>

      <div className="p-4 space-y-4">
        {/* Tab 1: Photographer Verification Approval Gate */}
        {tab === 'verifications' && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-xs font-bold text-slate-700">คำขอเปิดรับงานช่างภาพใหม่</h2>
              <span className="text-[11px] text-slate-400">ช่างภาพจะแสดงในหน้าสำรวจเฉพาะเมื่อได้รับอนุมัติแล้ว</span>
            </div>

            {pendingPhotographers.length === 0 ? (
              <div className="text-center py-12 bg-white rounded-2xl border border-slate-200 text-xs text-slate-400">
                ไม่มีช่างภาพที่รอการอนุมัติในขณะนี้
              </div>
            ) : (
              pendingPhotographers.map((p) => (
                <div key={p.id} className="bg-white border border-slate-200 rounded-2xl p-4 space-y-3 shadow-xs">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="relative w-12 h-12 rounded-xl overflow-hidden border border-slate-200 shrink-0">
                        <Image src={p.profile?.avatar_url || ''} alt="avatar" fill className="object-cover" />
                      </div>
                      <div>
                        <h3 className="font-bold text-xs text-slate-900">{p.profile?.full_name}</h3>
                        <p className="text-[11px] text-slate-500">{p.equipment}</p>
                        <p className="text-[10px] text-slate-400">{p.area}</p>
                      </div>
                    </div>
                    <span className="text-[10px] font-bold bg-amber-50 text-amber-600 px-2 py-0.5 rounded-full border border-amber-200">
                      รอการอนุมัติ
                    </span>
                  </div>

                  {/* ID Card / Student card preview */}
                  {p.id_card_url && (
                    <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200">
                      <span className="text-[10px] font-bold text-slate-600 block mb-1">
                        บัตรประชาชน / บัตรนักศึกษาที่อัปโหลด:
                      </span>
                      <div className="relative w-full h-32 rounded-lg overflow-hidden border border-slate-300">
                        <Image src={p.id_card_url} alt="id card" fill className="object-cover" />
                      </div>
                    </div>
                  )}

                  {/* Approval Actions */}
                  <div className="grid grid-cols-2 gap-2 pt-1">
                    <button
                      onClick={() => rejectPhotographer(p.id)}
                      className="py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl flex items-center justify-center gap-1 active:scale-95"
                    >
                      <X className="w-3.5 h-3.5 text-rose-500" />
                      ไม่อนุมัติ (Reject)
                    </button>
                    <button
                      onClick={() => approvePhotographer(p.id)}
                      className="py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-1 shadow-xs active:scale-95"
                    >
                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                      อนุมัติ (Approve)
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* Tab 2: Reports List */}
        {tab === 'reports' && (
          <div className="space-y-3">
            <h2 className="text-xs font-bold text-slate-700">รายการแจ้งปัญหาและรายงาน (Reports)</h2>

            {reports.length === 0 ? (
              <div className="text-center py-12 bg-white rounded-2xl border border-slate-200 text-xs text-slate-400">
                ไม่มีรายงานที่ต้องจัดการ
              </div>
            ) : (
              reports.map((rep) => (
                <div key={rep.id} className="bg-white border border-slate-200 rounded-2xl p-4 space-y-2 shadow-xs text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-800">
                      รายงานประเภท: <span className="text-rose-600 uppercase font-extrabold">{rep.target_type}</span>
                    </span>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        rep.status === 'pending'
                          ? 'bg-amber-100 text-amber-700'
                          : 'bg-emerald-100 text-emerald-700'
                      }`}
                    >
                      {rep.status === 'pending' ? 'รอดำเนินการ' : 'จัดการแล้ว'}
                    </span>
                  </div>

                  <p className="text-slate-600 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                    &quot;{rep.reason}&quot;
                  </p>

                  <div className="text-[10px] text-slate-400">
                    แจ้งโดย: {rep.reporter?.full_name || 'ผู้ใช้ PicMe'} • {new Date(rep.created_at).toLocaleDateString('th-TH')}
                  </div>

                  {rep.status === 'pending' && (
                    <div className="flex gap-2 pt-2 border-t border-slate-100">
                      <button
                        onClick={() => resolveReport(rep.id, 'dismissed', 'ตรวจสอบแล้ว ไม่พบการกระทำผิด')}
                        className="flex-1 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold rounded-lg text-xs"
                      >
                        ยกเลิกรายงาน
                      </button>
                      <button
                        onClick={() => resolveReport(rep.id, 'resolved', 'ดำเนินการตักเตือน/จัดการเรียบร้อย')}
                        className="flex-1 py-1.5 bg-rose-500 hover:bg-rose-600 text-white font-bold rounded-lg text-xs"
                      >
                        จัดการสำเร็จ
                      </button>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        )}

        {/* Tab 3: Moderation (Hide Reviews / Portfolio) */}
        {tab === 'moderation' && (
          <div className="space-y-4">
            <div>
              <h2 className="text-xs font-bold text-slate-700 mb-2">จัดการรีวิว (ซ่อน / แสดง)</h2>
              <div className="space-y-2">
                {allReviews.map((rev) => (
                  <div key={rev.id} className="bg-white border border-slate-200 rounded-xl p-3 text-xs flex items-center justify-between">
                    <div className="min-w-0 flex-1 pr-2">
                      <div className="flex items-center gap-1 text-amber-500 font-bold">
                        <span>⭐ {rev.rating}</span>
                        {rev.is_hidden && (
                          <span className="text-[10px] bg-rose-100 text-rose-700 px-1.5 rounded">
                            ซ่อนอยู่
                          </span>
                        )}
                      </div>
                      <p className="text-slate-600 truncate mt-0.5">{rev.comment}</p>
                    </div>
                    <button
                      onClick={() => toggleHideReview(rev.id)}
                      className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 shrink-0"
                    >
                      {rev.is_hidden ? <Eye className="w-4 h-4 text-emerald-600" /> : <EyeOff className="w-4 h-4 text-rose-500" />}
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-xs font-bold text-slate-700 mb-2">ระงับผู้ใช้งาน (Suspend Users)</h2>
              <div className="bg-white rounded-2xl border border-slate-200 p-3 space-y-2 text-xs">
                <p className="text-slate-500">
                  ผู้ใช้ที่ถูกระงับจะไม่สามารถเข้าใช้งานหรือจองคิวบนระบบได้
                </p>
                <div className="flex items-center justify-between pt-1">
                  <span className="font-bold text-slate-800">เก้า ชัตเตอร์ (ช่างภาพ)</span>
                  <button
                    onClick={() => toggleSuspendUser('aaaaaaaa-aaaa-aaaa-aaaa-000000000099')}
                    className="px-3 py-1 bg-rose-100 text-rose-700 font-bold rounded-lg text-xs"
                  >
                    ระงับบัญชี
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
