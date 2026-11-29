'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Camera, MapPin, Sparkles, ShieldCheck, HeartHandshake, Star, ArrowRight, Zap, Coffee } from 'lucide-react';
import { MOCK_PHOTOGRAPHERS } from '@/lib/mock-data';

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen pb-24">
      {/* Brand Header */}
      <div className="bg-white px-4 pt-4 pb-3 flex items-center justify-between border-b border-slate-100 sticky top-0 z-20">
        <div className="flex items-center gap-2">
          {/* Logo Icon */}
          <div className="w-9 h-9 rounded-2xl bg-gradient-to-tr from-[#FF2D89] to-[#FF8347] flex items-center justify-center p-1.5 shadow-sm shadow-pink-200">
            <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full text-white stroke-current stroke-[8] stroke-linecap-round stroke-linejoin-round">
              <path d="M 25 35 L 25 25 L 35 25" />
              <path d="M 65 25 L 75 25 L 75 35" />
              <path d="M 25 65 L 25 75 L 35 75" />
              <path d="M 65 75 L 75 75 L 75 65" />
              <circle cx="50" cy="42" r="9" />
              <path d="M 43 56 C 43 50, 57 50, 57 56 L 54 70 L 60 82" />
              <path d="M 47 70 L 40 82" />
              <path d="M 55 58 Q 66 52 64 43" />
            </svg>
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-xl font-black tracking-tight text-[#FF2D89]">
                PicMe
              </span>
              <span className="text-[10px] font-extrabold bg-[#FFF0F6] text-[#FF2D89] px-2 py-0.5 rounded-full">
                อีสาน & มหาลัยรอบตัว
              </span>
            </div>
            <p className="text-[10px] font-semibold text-[#FF8347] -mt-0.5">แค่เรียก...ก็ได้รูปสวย</p>
          </div>
        </div>

        <Link
          href="/notifications"
          className="w-9 h-9 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-500 hover:text-[#FF2D89] active:scale-95"
        >
          🔔
        </Link>
      </div>

      {/* Hero Banner with Canva Visual Style */}
      <div className="p-4">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#FF2D89] via-[#FF586A] to-[#FF8347] p-6 text-white shadow-lg shadow-pink-200/50">
          <div className="relative z-10 space-y-2.5 max-w-[260px]">
            <span className="inline-block px-2.5 py-0.5 bg-white/20 backdrop-blur-md rounded-full text-[10px] font-bold tracking-wider uppercase">
              เริ่มต้นเพียง ฿59 เท่านั้น!
            </span>
            <h1 className="text-2xl font-black leading-tight drop-shadow-xs">
              ออกไปเที่ยวแล้วให้เราถ่ายรูปให้ ✨
            </h1>
            <p className="text-xs text-pink-50 leading-relaxed font-medium">
              ไปคาเฟ่ ร้านอาหาร หรือที่เที่ยว ก็มีคนถ่ายรูปให้ ไม่ต้องง้อเพื่อนหรือรอช่างภาพคิวเป็นเดือน
            </p>

            <Link
              href="/discover"
              className="inline-flex items-center gap-2 bg-white text-[#FF2D89] hover:bg-pink-50 active:scale-95 text-xs font-black px-4 py-2.5 rounded-2xl shadow-md transition-all mt-1"
            >
              <span>เรียกช่างภาพใกล้คุณ</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Decorative Corner camera icon */}
          <div className="absolute -right-4 -bottom-4 w-32 h-32 opacity-20 pointer-events-none">
            <svg viewBox="0 0 100 100" fill="currentColor">
              <circle cx="50" cy="50" r="40" />
            </svg>
          </div>
        </div>
      </div>

      {/* 4 Brand Pillars (from Canva slide) */}
      <div className="px-4 py-1">
        <div className="grid grid-cols-4 gap-2 text-center">
          <div className="bg-white p-2.5 rounded-2xl border border-slate-100 shadow-xs flex flex-col items-center gap-1">
            <div className="w-9 h-9 rounded-xl bg-[#FFF0F6] text-[#FF2D89] flex items-center justify-center">
              <Camera className="w-4 h-4" />
            </div>
            <span className="text-[11px] font-bold text-slate-800">สะดวก</span>
            <span className="text-[9px] text-slate-400">เรียกได้ทันที</span>
          </div>

          <div className="bg-white p-2.5 rounded-2xl border border-slate-100 shadow-xs flex flex-col items-center gap-1">
            <div className="w-9 h-9 rounded-xl bg-orange-50 text-[#FF8347] flex items-center justify-center">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <span className="text-[11px] font-bold text-slate-800">ปลอดภัย</span>
            <span className="text-[9px] text-slate-400">ยืนยันตัวตน</span>
          </div>

          <div className="bg-white p-2.5 rounded-2xl border border-slate-100 shadow-xs flex flex-col items-center gap-1">
            <div className="w-9 h-9 rounded-xl bg-purple-50 text-[#8A5CF6] flex items-center justify-center">
              <Zap className="w-4 h-4" />
            </div>
            <span className="text-[11px] font-bold text-slate-800">ราคาดี</span>
            <span className="text-[9px] text-slate-400">เริ่ม ฿59</span>
          </div>

          <div className="bg-white p-2.5 rounded-2xl border border-slate-100 shadow-xs flex flex-col items-center gap-1">
            <div className="w-9 h-9 rounded-xl bg-pink-50 text-[#FF2D89] flex items-center justify-center">
              <MapPin className="w-4 h-4" />
            </div>
            <span className="text-[11px] font-bold text-slate-800">รอบตัวคุณ</span>
            <span className="text-[9px] text-slate-400">มหาลัย/คาเฟ่</span>
          </div>
        </div>
      </div>

      {/* Pricing Teaser Packages (15 min ฿59 / 30 min ฿99 / 60 min ฿179) */}
      <div className="p-4">
        <div className="flex items-center justify-between mb-2.5">
          <div>
            <h2 className="text-sm font-extrabold text-slate-900">แพ็กเกจราคาเป็นกันเอง</h2>
            <p className="text-[11px] text-slate-400">สบายกระเป๋านิสิตนักศึกษา ได้รูปสวยชัวร์</p>
          </div>
          <span className="text-[10px] font-extrabold bg-[#FFF0F6] text-[#FF2D89] px-2 py-0.5 rounded-full">
            ราคาคุ้มสุด
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {/* Package 1 */}
          <div className="bg-white rounded-2xl p-3 border border-slate-100 shadow-xs text-center space-y-1 relative overflow-hidden">
            <span className="text-[10px] text-slate-400 font-bold block">15 นาที</span>
            <div className="text-xl font-black text-[#FF2D89]">฿59</div>
            <p className="text-[9px] text-slate-500 leading-tight">ถ่ายชิลคาเฟ่ ได้รูป 10-12 รูป</p>
          </div>

          {/* Package 2 (Best Seller) */}
          <div className="bg-gradient-to-b from-[#FFF0F6] to-white rounded-2xl p-3 border-2 border-[#FF2D89] shadow-md text-center space-y-1 relative">
            <span className="absolute -top-2 left-1/2 -translate-x-1/2 bg-[#FF2D89] text-white text-[8px] font-black px-2 py-0.2 rounded-full">
              ฮิตที่สุด
            </span>
            <span className="text-[10px] text-[#FF2D89] font-bold block pt-1">30 นาที</span>
            <div className="text-2xl font-black text-[#FF2D89]">฿99</div>
            <p className="text-[9px] text-slate-600 leading-tight">เดินเล่นรอบมหาลัย ได้รูป 25-30 รูป</p>
          </div>

          {/* Package 3 */}
          <div className="bg-white rounded-2xl p-3 border border-slate-100 shadow-xs text-center space-y-1">
            <span className="text-[10px] text-slate-400 font-bold block">60 นาที</span>
            <div className="text-xl font-black text-[#FF8347]">฿179</div>
            <p className="text-[9px] text-slate-500 leading-tight">พอร์ต & รับปริญญา 50+ รูปจุใจ</p>
          </div>
        </div>
      </div>

      {/* Featured Photographers Feed */}
      <div className="px-4 space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-sm font-extrabold text-slate-900">ช่างภาพพร้อมรับงานทันที</h2>
            <p className="text-[11px] text-slate-400">ช่างภาพ iPhone & ดิจิทัลการันตีสไตล์ตรงปก</p>
          </div>
          <Link href="/discover" className="text-xs font-bold text-[#FF2D89]">
            ดูทั้งหมด &gt;
          </Link>
        </div>

        <div className="space-y-2.5">
          {MOCK_PHOTOGRAPHERS.slice(0, 3).map((p) => {
            const minPrice = Math.min(...(p.packages?.map((pkg) => pkg.price_thb) || [59]));
            return (
              <Link
                key={p.id}
                href={`/photographers/${p.id}`}
                className="block bg-white border border-slate-100 rounded-3xl p-3.5 shadow-xs hover:border-pink-200 transition-all active:scale-[0.99]"
              >
                <div className="flex items-center gap-3">
                  <div className="relative w-12 h-12 rounded-2xl overflow-hidden border border-slate-100 shrink-0">
                    <Image
                      src={p.profile?.avatar_url || ''}
                      alt={p.profile?.full_name || ''}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <h3 className="font-bold text-xs text-slate-900 truncate">
                        {p.profile?.full_name}
                      </h3>
                      <span className="text-xs font-black text-[#FF2D89]">
                        เริ่ม ฿{minPrice}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 truncate mt-0.5">
                      {p.equipment} • {p.area}
                    </p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-[10px] text-amber-500 font-bold flex items-center">
                        <Star className="w-3 h-3 fill-amber-400 mr-0.5" />
                        {p.rating_avg.toFixed(2)} ({p.reviews_count})
                      </span>
                      <div className="flex gap-1">
                        {p.tags?.slice(0, 2).map((t) => (
                          <span key={t.id} className="text-[9px] bg-slate-50 text-slate-500 px-1.5 py-0.2 rounded">
                            #{t.label_th}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
