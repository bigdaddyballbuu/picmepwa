export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type UserRole = 'customer' | 'photographer' | 'admin';
export type TagCategory = 'moment' | 'vibe' | 'scene';
export type BookingStatus = 'pending' | 'accepted' | 'declined' | 'completed' | 'cancelled' | 'reschedule_requested';
export type PhotographerApprovalStatus = 'pending' | 'approved' | 'rejected';
export type NotificationType =
  | 'booking_requested'
  | 'booking_accepted'
  | 'booking_declined'
  | 'booking_rescheduled'
  | 'booking_cancelled'
  | 'booking_reminder_24h'
  | 'new_message'
  | 'photos_delivered'
  | 'photos_confirmed';
export type ReportTargetType = 'profile' | 'review' | 'portfolio_item' | 'message';
export type ReportStatus = 'pending' | 'resolved' | 'dismissed';

export interface Profile {
  id: string;
  role: UserRole;
  full_name: string;
  avatar_url?: string;
  phone?: string;
  is_suspended?: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface PhotographerProfile {
  id: string;
  bio: string;
  equipment: string;
  area: string;
  rating_avg: number;
  reviews_count: number;
  is_verified: boolean;
  approval_status: PhotographerApprovalStatus;
  id_card_url?: string;
  approved_at?: string;
  approved_by?: string;
  created_at?: string;
  updated_at?: string;
  // Joined fields
  profile?: Profile;
  tags?: Tag[];
  packages?: Package[];
  portfolio?: PortfolioItem[];
}

export interface Tag {
  id: string;
  category: TagCategory;
  name: string;
  label_th: string;
  created_at?: string;
}

export interface PhotographerTag {
  id: string;
  photographer_id: string;
  tag_id: string;
  tag?: Tag;
}

export interface PortfolioItem {
  id: string;
  photographer_id: string;
  image_url: string;
  thumbnail_url?: string;
  caption?: string;
  is_hidden?: boolean;
  created_at?: string;
  tags?: Tag[];
}

export interface Package {
  id: string;
  photographer_id: string;
  name: string;
  description?: string;
  duration_hours: number;
  edited_photos_count: number;
  price_thb: number;
  created_at?: string;
}

export interface Booking {
  id: string;
  customer_id: string;
  photographer_id: string;
  package_id: string;
  booking_date: string;
  booking_time: string;
  location: string;
  notes?: string;
  reference_images: string[];
  status: BookingStatus;
  decline_reason?: string;
  delivery_deadline?: string;
  delivery_photos_preview?: string[];
  delivery_photos_original?: string[];
  delivered_at?: string;
  confirmed_at?: string;
  cancelled_by?: string;
  cancelled_at?: string;
  cancel_reason?: string;
  reschedule_proposed_by?: string;
  reschedule_proposed_date?: string;
  reschedule_proposed_time?: string;
  reschedule_reason?: string;
  created_at?: string;
  updated_at?: string;
  // Joined fields
  customer?: Profile;
  photographer?: PhotographerProfile;
  package?: Package;
  review?: Review;
  unread_messages_count?: number;
}

export interface Review {
  id: string;
  booking_id: string;
  customer_id: string;
  photographer_id: string;
  rating: number;
  comment?: string;
  photos: string[];
  style_match: boolean;
  reply_text?: string;
  replied_at?: string;
  is_hidden?: boolean;
  created_at?: string;
  customer?: Profile;
}

export interface Message {
  id: string;
  booking_id: string;
  sender_id: string;
  body?: string;
  image_url?: string;
  read_at?: string;
  created_at: string;
}

export interface PhotographerAvailability {
  id: string;
  photographer_id: string;
  day_of_week: number; // 0=Sunday, 6=Saturday
  start_time: string;
  end_time: string;
  is_active: boolean;
}

export interface PhotographerBlockedDate {
  id: string;
  photographer_id: string;
  blocked_date: string;
  reason?: string;
  created_at?: string;
}

export interface NotificationItem {
  id: string;
  user_id: string;
  booking_id?: string;
  type: NotificationType;
  title: string;
  body: string;
  is_read: boolean;
  read_at?: string;
  created_at: string;
}

export interface Report {
  id: string;
  reporter_id: string;
  target_type: ReportTargetType;
  target_id: string;
  reason: string;
  status: ReportStatus;
  admin_notes?: string;
  resolved_at?: string;
  created_at: string;
  reporter?: Profile;
}

export interface BlockedUser {
  id: string;
  blocker_id: string;
  blocked_id: string;
  created_at: string;
}
