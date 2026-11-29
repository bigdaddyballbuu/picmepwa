'use client';

import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Bell, CheckCircle, MessageSquare, Calendar, Image as ImageIcon, Clock } from 'lucide-react';
import { useAuth } from '@/lib/auth-context';

export default function NotificationsPage() {
  const router = useRouter();
  const { user, notifications, markNotificationAsRead } = useAuth();

  const myNotifications = notifications.filter((n) => n.user_id === user?.id);

  const getIcon = (type: string) => {
    switch (type) {
      case 'new_message':
        return <MessageSquare className="w-4 h-4 text-blue-500" />;
      case 'booking_accepted':
      case 'photos_confirmed':
        return <CheckCircle className="w-4 h-4 text-emerald-500" />;
      case 'photos_delivered':
        return <ImageIcon className="w-4 h-4 text-rose-500" />;
      case 'booking_requested':
      case 'booking_rescheduled':
        return <Calendar className="w-4 h-4 text-purple-500" />;
      default:
        return <Bell className="w-4 h-4 text-amber-500" />;
    }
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
        <span className="font-bold text-sm text-slate-800">การแจ้งเตือน</span>
        <div className="w-8" />
      </div>

      <div className="p-4 space-y-3">
        {myNotifications.length === 0 ? (
          <div className="text-center py-16 space-y-2 text-slate-400">
            <Bell className="w-8 h-8 mx-auto text-slate-300" />
            <p className="text-xs">ยังไม่มีการแจ้งเตือนใหม่</p>
          </div>
        ) : (
          myNotifications.map((notif) => (
            <div
              key={notif.id}
              onClick={() => markNotificationAsRead(notif.id)}
              className={`p-3.5 rounded-2xl border transition-all cursor-pointer ${
                notif.is_read
                  ? 'bg-white border-slate-100 opacity-80'
                  : 'bg-white border-rose-200 ring-2 ring-rose-50 shadow-xs'
              }`}
            >
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center shrink-0 mt-0.5">
                  {getIcon(notif.type)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-xs text-slate-900">{notif.title}</h3>
                    <span className="text-[10px] text-slate-400">
                      {new Date(notif.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">{notif.body}</p>

                  {notif.booking_id && (
                    <div className="mt-2 flex gap-2">
                      <Link
                        href={`/bookings/${notif.booking_id}`}
                        className="text-[11px] font-bold text-rose-600 bg-rose-50 px-2.5 py-1 rounded-lg hover:underline"
                      >
                        ดูรายละเอียดคิวงาน →
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
