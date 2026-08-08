// User Types
export interface User {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  role: string;
  profileImage?: string;
  createdAt: string;
  departmentName?: string;
}

// Raw backend DTOs
export interface RawUserData {
  id: number;
  wallet_amount: number;
  f_name: string;
  l_name: string;
  phone: string;
  isd_code: string;
  gender: string;
  dob: string;
  email: string;
  image: string;
  address: string;
  city: string;
  state: string;
  postal_code: number;
  isd_code_sec: string;
  phone_sec: string;
  email_verified_at: string;
  fcm: string;
  web_fcm: string;
  notification_seen_at: string;
  created_at: string;
  updated_at: string;
  is_deleted: number;
  deleted_at: string;
  role: Array<{ id: number; user_id: number; role_id: number; created_at: string; updated_at: string; name: string }>;
}

export interface RawUserDto {
  id: number;
  wallet_amount: number;
  f_name: string;
  l_name: string;
  phone: string;
  isd_code: string;
  gender: string;
  dob?: string;
  email?: string;
  image?: string;
  address?: string;
  city?: string;
  state?: string;
  postal_code?: string;
  isd_code_sec?: string;
  phone_sec?: string;
  email_verified_at?: string;
  remember_token?: string;
  created_at?: string;
  updated_at?: string;
}

// Auth Types
export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  password: string;
  role: string;
  profileImage?: File;
}

export interface AuthResponse<TData = User> {
  status: boolean;
  message: string;
  response: number;
  token?: string;
  data?: TData;
}

// Appointment Types
export interface Appointment {
  id: number;
  userId: number;
  doctorId: number;
  appointmentDate: string;
  appointmentTime: string;
  status: string;
  reason: string;
  notes?: string;
  createdAt: string;
  patientName?: string;
  doctorName?: string;
  paymentStatus?: string;
  appointmentType?: string;
}

export interface AppointmentRequest {
  userId: number;
  doctorId: number;
  appointmentDate: string;
  appointmentTime: string;
  reason: string;
}

export interface RawAppointmentDate {
  id: number;
  patient_id: number;
  status?: string;
  date?: string;
  time_slots?: string;
  doct_id: number;
  dept_id: number;
  type?: string;
  meeting_id?: string;
  meeting_link?: string;
  payment_status?: string;
  current_cancel_req_status?: string;
  source?: string;
  created_at?: string;
  updated_at?: string;
  user_id: number;
  patient_f_name?: string;
  patient_l_name?: string;
  dept_title?: string;
  doct_f_name?: string;
  doct_l_name?: string;
  doct_image?: string;
  doct_specialization?: string;
}

export interface Department {
  id: number;
  name: string;
  description: string;
  image?: string;
  isActive: boolean;
  createdAt: string;
}

export interface DepartmentRequest {
  name: string;
  description: string;
  image?: File;
}

export interface RawDepartmentDto {
  id: number;
  title?: string;
  description?: string;
  image?: string;
  active: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface Doctor {
  id: number;
  userId: number;
  firstName: string;
  lastName: string;
  email?: string;
  phoneNumber?: string;
  specialization?: string;
  departmentName?: string;
  qualification?: string;
  experience?: number;
  consultationFee?: number;
  profileImage?: string;
  bio?: string;
  isActive: boolean;
  rating?: number;
  reviewCount?: number;
  totalAppointmentDone?: number;
}

export interface RawDoctorDto {
  id: number;
  stop_booking: boolean;
  user_id: number;
  department?: number;
  description?: string;
  specialization?: string;
  ex_year?: number;
  active?: boolean;
  video_appointment: number;
  clinic_appointment: number;
  emergency_appointment: number;
  opd_fee?: number;
  video_fee?: number;
  emg_fee?: number;
  zoom_client_id?: string;
  zoom_secret_id?: string;
  insta_link?: string;
  fb_linik?: string;
  twitter_link?: string;
  you_tube_link?: string;
  created_at?: string;
  updated_at?: string;
  f_name?: string;
  l_name?: string;
  phone?: string;
  isd_code?: string;
  gender?: string;
  dob?: string;
  email?: string;
  image?: string;
  department_name?: string;
  total_review_points?: number;
  number_of_reviews?: number;
  average_rating?: string;
  total_appointment_done?: number;
  address?: string;
  city?: string;
  state?: string;
  postal_code?: string;
}

export interface Specialization {
  id: number;
  name: string;
  description: string;
  isActive: boolean;
  createdAt?: string;
}

export interface RawSpecializationDto {
  id: number;
  title?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface Coupon {
  id: number;
  code: string;
  description: string;
  discountValue: number;
  validFrom: string;
  validUntil: string;
  isActive: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface RawCouponData {
  id: number;
  title?: string;
  description?: string;
  Value?: number;
  StartDate?: string;
  EndDate?: string;
  CreatedAt?: string;
  UpdatedAt?: string;
}

export interface DoctorReview {
  id: number;
  doctorId: number;
  userId: number;
  rating: number;
  comment: string;
  createdAt: string;
  patientName?: string;
  doctorName?: string;
}

export interface RawDoctorReviewData {
  id: number;
  doctor_id: number;
  user_id: number;
  appointment_id: number;
  points: number;
  description?: string;
  created_at?: string;
  updated_at?: string;
  f_name?: string;
  l_name?: string;
  doct_f_name?: string;
  doct_l_name?: string;
}

export interface DashboardStats {
  totalAppointments: number;
  completedAppointments: number;
  pendingAppointments: number;
  cancelledAppointments: number;
  totalPatients: number;
  totalDoctors: number;
  totalRevenue: number;
  totalDepartments?: number;
  totalReviews?: number;
  totalFamilyMembers?: number;
  totalPrescriptions?: number;
}

export interface RawDashboardData {
  today_date?: string;
  total_today_appointment?: number;
  total_appointments?: number;
  total_pending_appointment?: number;
  total_confirmed_appointment?: number;
  total_rejected_appointment?: number;
  total_cancelled_appointment?: number;
  total_completed_appointment?: number;
  total_visited_appointment?: number;
  total_upcoming_appointments?: number;
  total_prescriptions?: number;
  total_medicine?: number;
  total_doctors_review?: number;
  total_cancel_req_initiated_appointment?: number;
  total_cancel_req_rejected_appointment?: number;
  total_cancel_req_approved_appointment?: number;
  total_cancel_req_processing_appointment?: number;
  total_users?: number;
  total_patients?: number;
  total_active_doctors?: number;
  total_departments?: number;
  total_family_memebers?: number;
}

export interface PaymentRequest {
  appointmentId: number;
  amount: number;
  currency: string;
}

export interface PaymentResponse {
  orderId: string;
  amount: number;
  currency: string;
  status: string;
}

export interface ApiResponse<T> {
  response: number;
  status: boolean;
  message: string;
  data?: T;
}

export interface PaginatedResponse<T> {
  response: number;
  total_record: number;
  data: T[];
}

// Department Types
export interface Department {
  id: number;
  name: string;
  description: string;
  image?: string;
  isActive: boolean;
  createdAt: string;
}

export interface DepartmentRequest {
  name: string;
  description: string;
  image?: File;
}

// Doctor Types
export interface Doctor {
  id: number;
  userId: number;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  specialization: string;
  departmentId: number;
  qualification: string;
  experience: number;
  consultationFee: number;
  profileImage?: string;
  bio?: string;
  isActive: boolean;
  rating?: number;
  reviewCount?: number;
}

export interface DoctorRequest {
  userId: number;
  specialization: string;
  departmentId: number;
  qualification: string;
  experience: number;
  consultationFee: number;
  bio?: string;
  profileImage?: File;
}

// Patient Types
export interface Patient {
  id: number;
  userId: number;
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  gender: string;
  bloodGroup?: string;
  address?: string;
  emergencyContact?: string;
}

export interface FamilyMember {
  id: number;
  userId: number;
  firstName: string;
  lastName: string;
  relationship: string;
  dateOfBirth: string;
  gender: string;
  bloodGroup?: string;
}

// Specialization Types
export interface Specialization {
  id: number;
  name: string;
  description: string;
  isActive: boolean;
}

// TimeSlot Types
export interface TimeSlot {
  id: number;
  doctorId: number;
  dayOfWeek: string;
  startTime: string;
  endTime: string;
  isVideoConsultation: boolean;
  isActive: boolean;
}

// Coupon Types
export interface Coupon {
  id: number;
  code: string;
  description: string;
  discountPercentage: number;
  maxDiscountAmount: number;
  minOrderAmount: number;
  validFrom: string;
  validUntil: string;
  usageLimit: number;
  usedCount: number;
  isActive: boolean;
}

// Review Types
export interface DoctorReview {
  id: number;
  doctorId: number;
  userId: number;
  rating: number;
  comment: string;
  createdAt: string;
}

// Dashboard Types
export interface DashboardStats {
  totalAppointments: number;
  completedAppointments: number;
  pendingAppointments: number;
  cancelledAppointments: number;
  totalPatients: number;
  totalDoctors: number;
  totalRevenue: number;
}

// Payment Types
export interface PaymentRequest {
  appointmentId: number;
  amount: number;
  currency: string;
}

export interface PaymentResponse {
  orderId: string;
  amount: number;
  currency: string;
  status: string;
}

// API Response Types
export interface ApiResponse<T> {
  response: number;
  status: boolean;
  message: string;
  data?: T;
}

export interface PaginatedResponse<T> {
  response: number;
  total_record: number;
  data: T[];
}