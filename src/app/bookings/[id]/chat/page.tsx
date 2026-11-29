'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft, Send, Image as ImageIcon, ShieldAlert, Clock, CheckCheck, Lock } from 'lucide-react';
import { useAuth } from '@/lib/auth-context';
import { MOCK_PHOTOGRAPHERS } from '@/lib/mock-data';

export default function BookingChatPage() {
  const params = useParams();
  const router = useRouter();
  const bookingId = params.id as string;
  const { user, bookings, messages, sendMessage, markMessagesAsRead, isUserBlocked, submitReport, blockUser } = useAuth();

  const booking = bookings.find((b) => b.id === bookingId);
  const [inputText, setInputText] = useState('');
  const [showOptions, setShowOptions] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Relevant messages for this booking
  const chatMessages = messages.filter((m) => m.booking_id === bookingId);

  // Mark messages as read upon entering chat
  useEffect(() => {
    if (bookingId) {
      markMessagesAsRead(bookingId);
    }
  }, [bookingId, messages.length]);

  // Scroll to bottom on new message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages.length]);

  if (!booking) {
    return (
      <div className="p-8 text-center text-xs text-slate-500">
        ไม่พบรายการจองนี้
      </div>
    );
  }

  const otherUserId = user?.id === booking.customer_id ? booking.photographer_id : booking.customer_id;
  const otherUser =
    otherUserId === booking.photographer_id
      ? MOCK_PHOTOGRAPHERS.find((p) => p.id === booking.photographer_id)?.profile
      : booking.customer || { full_name: 'ลูกค้า PicMe', avatar_url: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=300' };

  // Check 14-day completion rule: Chat becomes read-only 14 days after completion
  const isCompleted = booking.status === 'completed';
  const completedDate = booking.updated_at ? new Date(booking.updated_at).getTime() : 0;
  const daysSinceCompleted = isCompleted ? (Date.now() - completedDate) / (1000 * 60 * 60 * 24) : 0;
  const isExpired = isCompleted && daysSinceCompleted > 14;

  const isBlocked = user ? isUserBlocked(user.id, otherUserId) : false;
  const canSend = (booking.status === 'accepted' || (booking.status === 'completed' && !isExpired)) && !isBlocked;

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || !canSend) return;
    sendMessage(bookingId, inputText.trim());
    setInputText('');
  };

  const handleSendSampleImage = () => {
    if (!canSend) return;
    sendMessage(
      bookingId,
      undefined,
      'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=600&auto=format&fit=crop&q=80'
    );
  };

  const handleReport = () => {
    const reason = prompt('ระบุเหตุผลในการรายงานการสนทนานี้:');
    if (reason && reason.trim()) {
      submitReport('message', bookingId, reason.trim());
      alert('ส่งรายงานเรียบร้อยแล้ว แอดมินจะตรวจสอบโดยเร็ว');
    }
    setShowOptions(false);
  };

  const handleBlock = () => {
    if (confirm(`คุณต้องการบล็อก ${otherUser?.full_name} ใช่หรือไม่? หลังจากบล็อกจะไม่สามารถแชทหรือจองคิวกันได้อีก`)) {
      blockUser(otherUserId);
      setShowOptions(false);
    }
  };

  return (
    <div className="flex flex-col h-screen max-w-md mx-auto bg-slate-50">
      {/* Header */}
      <div className="sticky top-0 z-30 bg-white border-b border-slate-100 px-4 py-3 flex items-center justify-between shadow-xs">
        <div className="flex items-center gap-3">
          <button
            onClick={() => router.back()}
            className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-700 active:scale-95"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div className="flex items-center gap-2">
            <div className="relative w-9 h-9 rounded-full overflow-hidden border border-slate-200">
              <Image
                src={otherUser?.avatar_url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300'}
                alt="user"
                fill
                className="object-cover"
              />
            </div>
            <div>
              <h2 className="text-xs font-bold text-slate-900 truncate max-w-[150px]">
                {otherUser?.full_name}
              </h2>
              <span className="text-[10px] text-emerald-600 flex items-center gap-1 font-medium">
                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
                ออนไลน์ในระบบ
              </span>
            </div>
          </div>
        </div>

        {/* Options / Report / Block */}
        <div className="relative">
          <button
            onClick={() => setShowOptions(!showOptions)}
            className="text-slate-400 hover:text-slate-600 p-1 font-bold text-sm"
          >
            •••
          </button>
          {showOptions && (
            <div className="absolute right-0 top-8 bg-white border border-slate-100 rounded-xl shadow-lg py-1 w-36 z-50 text-xs">
              <button
                onClick={handleReport}
                className="w-full text-left px-3 py-2 text-slate-700 hover:bg-slate-50 flex items-center gap-1.5 font-medium"
              >
                <ShieldAlert className="w-3.5 h-3.5 text-amber-500" />
                รายงานแชท
              </button>
              <button
                onClick={handleBlock}
                className="w-full text-left px-3 py-2 text-rose-600 hover:bg-rose-50 flex items-center gap-1.5 font-bold"
              >
                <Lock className="w-3.5 h-3.5" />
                บล็อกผู้ใช้
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Safety Notice & Booking Context */}
      <div className="bg-rose-50/70 border-b border-rose-100 px-4 py-2 flex items-center justify-between text-[11px] text-rose-800 font-medium">
        <span>นัดถ่าย: {booking.booking_date} เวลา {booking.booking_time} น. ({booking.location})</span>
        <span className="bg-rose-100 text-rose-700 px-1.5 py-0.5 rounded text-[10px] font-bold uppercase">
          {booking.status}
        </span>
      </div>

      {/* Messages List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {/* Timestamp Header */}
        <div className="text-center">
          <span className="text-[10px] bg-slate-200/80 text-slate-500 px-2.5 py-0.5 rounded-full">
            เริ่มการสนทนาสำหรับคิวงาน #{booking.id.slice(0, 8)}
          </span>
        </div>

        {chatMessages.length === 0 ? (
          <div className="text-center py-12 text-xs text-slate-400">
            ยังไม่มีข้อความ ทักทายหรือสอบถามสถานที่นัดหมายได้เลย!
          </div>
        ) : (
          chatMessages.map((msg) => {
            const isMe = msg.sender_id === user?.id;
            return (
              <div
                key={msg.id}
                className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[75%] rounded-2xl p-3 text-xs leading-relaxed ${
                    isMe
                      ? 'bg-rose-500 text-white rounded-br-none shadow-sm'
                      : 'bg-white text-slate-800 rounded-bl-none border border-slate-100 shadow-xs'
                  }`}
                >
                  {msg.image_url ? (
                    <div className="relative w-48 h-48 rounded-xl overflow-hidden mb-1">
                      <Image src={msg.image_url} alt="chat attachment" fill className="object-cover" />
                    </div>
                  ) : null}
                  {msg.body && <p>{msg.body}</p>}
                </div>
                <div className="flex items-center gap-1 text-[9px] text-slate-400 mt-1 px-1">
                  <span>
                    {new Date(msg.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                  {isMe && (
                    <span className={msg.read_at ? 'text-blue-500' : 'text-slate-400'}>
                      {msg.read_at ? 'อ่านแล้ว ✓✓' : 'ส่งแล้ว ✓'}
                    </span>
                  )}
                </div>
              </div>
            );
          })
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input or Closed Notice */}
      {!canSend ? (
        <div className="p-3 bg-amber-50 border-t border-amber-200 text-center text-xs text-amber-800 font-medium">
          {isBlocked
            ? 'การสนทนาถูกระงับเนื่องจากมีการบล็อกผู้ใช้'
            : isExpired
            ? 'การสนทนานี้ปิดอัตโนมัติเนื่องจากครบกำหนด 14 วันหลังจบงาน'
            : booking.status === 'pending'
            ? 'แชทจะเปิดใช้งานหลังจากช่างภาพตอบรับคิวงานแล้ว'
            : 'การสนทนานี้ปิดการส่งข้อความแล้ว'}
        </div>
      ) : (
        <form onSubmit={handleSend} className="p-2.5 bg-white border-t border-slate-100 flex items-center gap-2">
          <button
            type="button"
            onClick={handleSendSampleImage}
            title="แนบรูปภาพ"
            className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 shrink-0 active:scale-95 transition-all"
          >
            <ImageIcon className="w-4 h-4" />
          </button>

          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="พิมพ์ข้อความที่นี่..."
            className="flex-1 bg-slate-100 text-xs rounded-xl px-3.5 py-2.5 focus:outline-none focus:ring-2 focus:ring-rose-400/50"
          />

          <button
            type="submit"
            disabled={!inputText.trim()}
            className={`w-9 h-9 rounded-full flex items-center justify-center text-white shrink-0 transition-all ${
              inputText.trim() ? 'bg-rose-500 hover:bg-rose-600 active:scale-95' : 'bg-slate-300 cursor-not-allowed'
            }`}
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      )}
    </div>
  );
}
