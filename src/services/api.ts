import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://localhost:44324/api/auth';

const api = axios.create({
  baseURL: API_BASE_URL,
});

// Add token to requests if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth APIs
export const authAPI = {
  register: (data: FormData) => api.post('/register', data),
  login: (data: FormData) => api.post('/login', data),
  loginWithPhone: (data: FormData) => api.post('/login_phone', data),
  updatePassword: (data: FormData) => api.post('/update_password', data),
  updateUserRole: (data: FormData) => api.post('/update-role', data),
  checkPhoneNumberExist: (number: string) => api.get(`/checkPhoneNumberExist/${number}`),
  getUser: (id: number) => api.get(`/get_user/${id}`),
};

// Admin APIs
export const adminAPI = {
  getAllUsers: () => api.get('/GetAll_User'),
  getAllAppointments: (search?: string, start?: number, end?: number, status?: string) =>
    api.get('/GetAll_appointment', { params: { search, start, end, status } }),
};

// Appointment APIs
export const appointmentAPI = {
  addAppointment: (data: FormData) => api.post('/add_appointment', data),
  getAppointmentsByUser: (userId: number) => api.get(`/user/${userId}`),
  getAppointment: (appointmentId: number) => api.get(`/get_appointment/${appointmentId}`),
  updateAppointmentStatus: (data: FormData) => api.post('/update_appointment_status', data),
  getAppointmentDate: (startDate: string, endDate: string) =>
    api.get('/get_appointment_date', { params: { start_date: startDate, end_date: endDate } }),
  getAppointmentsByDoctor: (doctorId: number) => api.get(`/get_appointments/doctor/${doctorId}`),
  getAppointmentsByPagination: (doctorId: number, start: number, end: number) =>
    api.get(`/get_appointments/${doctorId}/page`, { params: { start, end } }),
  updateAppointmentStatusById: (id: number, status: string) =>
    api.post(`/update_appointment_statusByID?id=${id}&status=${status}`),
  cancelAppointmentStatus: (id: number, status: string) =>
    api.post(`/Cancel_appointment_status?id=${id}&status=${status}`),
};

// Department APIs
export const departmentAPI = {
  addDepartment: (data: FormData) => api.post('/add_department', data),
  updateDepartment: (data: FormData) => api.post('/update_department', data),
  removeDepartmentImage: (data: FormData) => api.post('/remove_department_image', data),
  getDepartments: () => api.get('/get_department'),
  getDepartmentById: (id: number) => api.get(`/get_department/${id}`),
  deleteDepartment: (id: number) => api.post(`/delete_department?id=${id}`),
  getActiveDepartments: () => api.get('/get_department_active'),
};

// Doctor APIs
export const doctorAPI = {
  updateDoctor: (data: FormData) => api.post('/update_doctor', data),
  removeDoctorImage: (id: number) => api.delete(`/remove_doctor_image?id=${id}`),
  updateDoctorImage: (data: FormData) => api.put('/update_doctor_image', data),
  getDoctors: () => api.get('/get_doctor'),
  getDoctorById: (id: number) => api.get(`/get_doctor/${id}`),
  getDoctorTimeSlots: (doctorId: number) => api.get(`/get_doctor_time_slots/${doctorId}`),
  getDoctorTimeIntervals: (doctorId: number, day: string) =>
    api.get(`/get_doctor_time_interval/${doctorId}/${day}`),
  getDoctorVideoTimeSlots: (doctorId: number) => api.get(`/get_doctor_video_time_slots/${doctorId}`),
  getDoctorVideoTimeIntervals: (doctorId: number, day: string) =>
    api.get(`/get_doctor_videotime_interval/${doctorId}/${day}`),
  getBookedTimeSlotByDoctor: (doctorId: number, date?: string) =>
    api.get('/Get_Booked_time_Slot_By_DoctId', { params: { doct_id: doctorId, date } }),
};

// Patient APIs
export const patientAPI = {
  updateUser: (data: FormData) => api.post('/update_user', data),
  getUser: (id: number) => api.get(`/get_user/${id}`),
  addFamilyMember: (data: FormData) => api.post('/add_family_member', data),
  addFamilyMemberByDoc: (data: FormData) => api.post('/add_family_member-by-doc', data),
  getFamilyMembersByUser: (userId: number) => api.get(`/get_family_members/user/${userId}`),
  deleteFamilyMember: (id: number) => api.delete(`/delete_family_member?id=${id}`),
  updateFamilyMember: (data: FormData) => api.put('/update_family_member', data),
};

// Specialization APIs
export const specializationAPI = {
  addSpecialization: (data: FormData) => api.post('/add_specialization', data),
  updateSpecialization: (data: FormData) => api.post('/update_specialization', data),
  deleteSpecialization: (data: FormData) => api.post('/delete_specialization', data),
  getSpecializations: () => api.get('/get_specialization'),
  getSpecializationById: (id: number) => api.get(`/get_specialization/${id}`),
};

// TimeSlot APIs
export const timeSlotAPI = {
  addTimeSlot: (data: FormData) => api.post('/add_timeslots', data),
  addVideoTimeSlot: (data: FormData) => api.post('/add_video_timeslots', data),
  deleteVideoTimeSlot: (data: FormData) => api.post('/delete_videotimeslots', data),
  deleteTimeSlot: (data: FormData) => api.post('/delete_timeslots', data),
};

// Coupon APIs
export const couponAPI = {
  addCoupon: (data: FormData) => api.post('/add_coupon', data),
  updateCoupon: (data: FormData) => api.post('/update_coupon', data),
  getCoupons: () => api.get('/get_coupon'),
  getActiveCoupons: () => api.get('/get_coupon_active'),
  getCouponById: (id: number) => api.get(`/get_coupon/${id}`),
  validateCoupon: (title: string, userId: number) =>
    api.post('/get_validate', null, { params: { title, user_id: userId } }),
  deleteCoupon: (id: number) => api.post(`/delete_coupon?id=${id}`),
};

// Doctor Review APIs
export const doctorReviewAPI = {
  addDoctorReview: (data: FormData) => api.post('/add_doctor_review', data),
  getDoctorReviews: (doctorId: number) => api.get(`/doctor/${doctorId}`),
  getAllDoctorReviews: () => api.get('/get_all_doctor_review'),
};

// Dashboard APIs
export const dashboardAPI = {
  getDashboardCountByDoctor: (doctorId: number) => api.get(`/DashBoard/doctor/${doctorId}`),
  getAdminDashboardCount: () => api.get('/get_admin_dashboard_count'),
};

// Payment APIs
export const paymentAPI = {
  createOrder: (data: FormData) => api.post('/create-order', data),
  verifyPayment: (data: FormData) => api.post('/verify-payment', data),
};

// Settings APIs
export const settingsAPI = {
  getWebPages: () => api.get('/get_web_pages'),
};

// Social Media APIs
export const socialMediaAPI = {
  // Add social media endpoints if available
};

export default api;