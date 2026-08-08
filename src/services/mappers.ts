import type {
  RawAppointmentDate,
  RawCouponData,
  RawDashboardData,
  RawDepartmentDto,
  RawDoctorDto,
  RawDoctorReviewData,
  RawSpecializationDto,
  RawUserData,
  RawUserDto,
  Appointment,
  Coupon,
  DashboardStats,
  Department,
  Doctor,
  DoctorReview,
  Specialization,
  User,
} from './types';

export function mapLoginUser(raw: RawUserData): User {
  const role = raw.role && raw.role.length > 0 ? raw.role[0].name : 'User';
  return {
    id: raw.id,
    firstName: raw.f_name || '',
    lastName: raw.l_name || '',
    email: raw.email || '',
    phoneNumber: raw.phone || raw.phone_sec || '',
    role: role || 'User',
    profileImage: raw.image || undefined,
    createdAt: raw.created_at || '',
    departmentName: raw.department_name,
  };
}

export function mapAdminUser(raw: RawUserDto): User {
  return {
    id: raw.id,
    firstName: raw.f_name || '',
    lastName: raw.l_name || '',
    email: raw.email || '',
    phoneNumber: raw.phone || '',
    role: 'Patient',
    profileImage: raw.image || undefined,
    createdAt: raw.created_at || '',
    departmentName: raw.city || undefined,
  };
}

export function mapAppointment(raw: RawAppointmentDate): Appointment {
  const patientName = [raw.patient_f_name, raw.patient_l_name].filter(Boolean).join(' ');
  const doctorName = [raw.doct_f_name, raw.doct_l_name].filter(Boolean).join(' ');

  return {
    id: raw.id,
    userId: raw.user_id,
    doctorId: raw.doct_id,
    appointmentDate: raw.date || '',
    appointmentTime: raw.time_slots || '',
    status: raw.status || 'unknown',
    reason: raw.type || raw.source || 'Appointment',
    notes: raw.meeting_link || '',
    createdAt: raw.created_at || '',
    patientName: patientName || `Patient #${raw.patient_id}`,
    doctorName: doctorName || `Doctor #${raw.doct_id}`,
    paymentStatus: raw.payment_status || '',
    appointmentType: raw.type || '',
  };
}

export function mapDepartment(raw: RawDepartmentDto): Department {
  return {
    id: raw.id,
    name: raw.title || 'Department',
    description: raw.description || '',
    image: raw.image || undefined,
    isActive: raw.active === 1,
    createdAt: raw.createdAt || '',
  };
}

export function mapSpecialization(raw: RawSpecializationDto): Specialization {
  return {
    id: raw.id,
    name: raw.title || 'Specialization',
    description: '',
    isActive: true,
    createdAt: raw.createdAt || '',
  };
}

export function mapCoupon(raw: RawCouponData): Coupon {
  const from = raw.StartDate || raw.CreatedAt || '';
  const until = raw.EndDate || raw.UpdatedAt || '';
  return {
    id: raw.id,
    code: raw.title || 'COUPON',
    description: raw.description || '',
    discountValue: raw.Value || 0,
    validFrom: from,
    validUntil: until,
    isActive: true,
    createdAt: raw.CreatedAt || '',
    updatedAt: raw.UpdatedAt || '',
  };
}

export function mapDoctorReview(raw: RawDoctorReviewData): DoctorReview {
  const patientName = [raw.f_name, raw.l_name].filter(Boolean).join(' ');
  const doctorName = [raw.doct_f_name, raw.doct_l_name].filter(Boolean).join(' ');
  return {
    id: raw.id,
    doctorId: raw.doctor_id,
    userId: raw.user_id,
    rating: Math.round(raw.points) || 0,
    comment: raw.description || '',
    createdAt: raw.created_at || '',
    patientName: patientName || `Patient #${raw.user_id}`,
    doctorName: doctorName || `Doctor #${raw.doctor_id}`,
  };
}

export function mapDoctor(raw: RawDoctorDto): Doctor {
  return {
    id: raw.id,
    userId: raw.user_id,
    firstName: raw.f_name || '',
    lastName: raw.l_name || '',
    email: raw.email || undefined,
    phoneNumber: raw.phone || undefined,
    specialization: raw.specialization || undefined,
    departmentName: raw.department_name || undefined,
    qualification: raw.description || undefined,
    experience: raw.ex_year || undefined,
    consultationFee: raw.opd_fee || undefined,
    profileImage: raw.image || undefined,
    bio: raw.description || undefined,
    isActive: raw.active ?? true,
    rating: raw.total_review_points ? Number(raw.total_review_points) : undefined,
    reviewCount: raw.number_of_reviews || undefined,
    totalAppointmentDone: raw.total_appointment_done || undefined,
  };
}

export function mapDashboardStats(raw: RawDashboardData): DashboardStats {
  return {
    totalAppointments: raw.total_appointments || 0,
    completedAppointments: raw.total_completed_appointment || 0,
    pendingAppointments: raw.total_pending_appointment || 0,
    cancelledAppointments: raw.total_cancelled_appointment || 0,
    totalPatients: raw.total_patients || 0,
    totalDoctors: raw.total_active_doctors || 0,
    totalRevenue: 0,
    totalDepartments: raw.total_departments || 0,
    totalReviews: raw.total_doctors_review || 0,
    totalFamilyMembers: raw.total_family_memebers || 0,
    totalPrescriptions: raw.total_prescriptions || 0,
  };
}
