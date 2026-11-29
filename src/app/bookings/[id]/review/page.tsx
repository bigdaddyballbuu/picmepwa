'use client';

import React, { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft, Star, ThumbsUp, ThumbsDown, Check, ShieldCheck } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useAuth } from '@/lib/auth-context';

export default function ReviewPage() {
  const params = useParams();
  const router = useRouter();
  const { bookings, addReview } = useAuth();
  const bookingId = params.id as string;

  const booking = bookings.find((b) => b.id === bookingId);

  const [rating, setRating] = useState(5);
  const [styleMatch, setStyleMatch] = useState(true);
  const [comment, setComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!comment.trim()) {
      alert('กรุณากรอกความคิดเห็นเกี่ยวกับงาน');
      return;
    }
    setIsSubmitting(true);

    setTimeout(() => {
      addReview(bookingId, rating, comment.trim(), styleMatch);
      confetti({
        particleCount: 80,
        spread: 60,
      });
      setIsSubmitting(false);
      router.push('/bookings');
    }, 500);
  };

  return (
    <div className="flex flex-col min-h-screen pb-24">
      {/* Header */}
      <div className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-100 px-4 py-3 flex items-center justify-between">
        <button
          onClick={() => router.back()}
          className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-700 active:scale-95"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <span className="font-bold text-sm text-slate-800">เขียนรีวิวช่างภาพ</span>
        <div className="w-8" />
      </div>

      <form onSubmit={handleSubmit} className="p-4 space-y-5">
        {/* Banner */}
        <div className="bg-rose-50 border border-rose-100 rounded-2xl p-4 text-center space-y-1">
          <h2 className="font-bold text-rose-900 text-sm">การถ่ายภาพสำเร็จเรียบร้อย! 🎉</h2>
          <p className="text-xs text-rose-700">
            รีวิวของคุณช่วยให้นิสิตนักศึกษาคนอื่นตัดสินใจเลือกช่างภาพได้อย่างมั่นใจ
          </p>
        </div>

        {/* 1. Star Rating */}
        <div className="text-center space-y-2">
          <label className="text-xs font-bold text-slate-700 block">
            ให้คะแนนความพึงพอใจโดยรวม
          </label>
          <div className="flex justify-center gap-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                type="button"
                key={star}
                onClick={() => setRating(star)}
                className="p-1 active:scale-125 transition-transform"
              >
                <Star
                  className={`w-8 h-8 ${
                    star <= rating
                      ? 'fill-amber-400 text-amber-400'
                      : 'text-slate-200 fill-slate-100'
                  }`}
                />
              </button>
            ))}
          </div>
          <p className="text-xs font-bold text-amber-600">
            {rating === 5 && 'ยอดเยี่ยม ประทับใจมาก ⭐⭐⭐⭐⭐'}
            {rating === 4 && 'ดีมาก พอใจกับผลงาน ⭐⭐⭐⭐'}
            {rating === 3 && 'ปานกลาง พอใช้ได้ ⭐⭐⭐'}
            {rating <= 2 && 'ต้องปรับปรุง ⭐⭐'}
          </p>
        </div>

        {/* 2. Style Match Question */}
        <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-4 space-y-3">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-600" />
            <div>
              <h3 className="text-xs font-bold text-slate-900">
                สไตล์รูปตรงปกกับที่คุยไว้ไหม? (Style Match)
              </h3>
              <p className="text-[11px] text-slate-500">
                โทนภาพ มุมกล้อง และมู้ดตรงกับแท็กและเรฟเฟอเรนซ์หรือไม่
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 pt-1">
            <button
              type="button"
              onClick={() => setStyleMatch(true)}
              className={`py-3 px-4 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
                styleMatch
                  ? 'bg-emerald-500 text-white shadow-md ring-2 ring-emerald-200'
                  : 'bg-white text-slate-700 border border-slate-200'
              }`}
            >
              <ThumbsUp className="w-4 h-4" />
              <span>ตรงปกเป๊ะ!</span>
            </button>
            <button
              type="button"
              onClick={() => setStyleMatch(false)}
              className={`py-3 px-4 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
                !styleMatch
                  ? 'bg-rose-500 text-white shadow-md ring-2 ring-rose-200'
                  : 'bg-white text-slate-700 border border-slate-200'
              }`}
            >
              <ThumbsDown className="w-4 h-4" />
              <span>ไม่ค่อยตรงปก</span>
            </button>
          </div>
        </div>

        {/* 3. Comment */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-slate-700 block">
            ความคิดเห็นของคุณ
          </label>
          <textarea
            rows={4}
            required
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="เช่น ช่างภาพเป็นกันเองมาก สอนโพสท์ท่าตลอด ถ่ายได้โทนฟิล์มตามที่อยากได้ ส่งรูปไว แนะนำเลยครับ..."
            className="w-full bg-slate-50 text-xs border border-slate-200 rounded-xl p-3 font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-rose-400"
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-3.5 bg-gradient-to-r from-rose-500 to-rose-600 hover:from-rose-600 hover:to-rose-700 active:scale-98 text-white font-bold text-xs rounded-2xl shadow-lg transition-all"
        >
          {isSubmitting ? 'กำลังบันทึกรีวิว...' : 'ส่งรีวิว'}
        </button>
      </form>
    </div>
  );
}
