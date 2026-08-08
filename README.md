# Siwan Doctor Admin Dashboard

A comprehensive React admin dashboard for managing healthcare services, built with React, TypeScript, Tailwind CSS, and React Query.

## Features

- **Authentication System**: Secure login with role-based access control
- **Dashboard**: Overview of platform statistics and metrics
- **User Management**: Manage all platform users (Admin, Doctors, Patients)
- **Doctor Management**: Complete CRUD operations for healthcare providers
- **Patient Management**: Patient records and family member management
- **Appointment Management**: Comprehensive appointment scheduling and status management
- **Department Management**: Hospital department management
- **Specialization Management**: Medical specialization categories
- **Coupon System**: Discount coupon management
- **Review Management**: Patient review and feedback system
- **Settings**: Platform configuration and settings

## Tech Stack

- **Frontend**: React 19 with TypeScript
- **Routing**: React Router v6
- **State Management**: React Query (TanStack Query)
- **Styling**: Tailwind CSS
- **Forms**: React Hook Form with Zod validation
- **HTTP Client**: Axios
- **Icons**: Lucide React
- **Build Tool**: Vite

## Getting Started

### Prerequisites

- Node.js 18+ installed
- Backend API running on `http://localhost:5000`

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Build for production:
```bash
npm run build
```

### Environment Configuration

The API base URL is configured in `src/services/api.ts`. Update it to match your backend URL:

```typescript
const API_BASE_URL = 'http://localhost:5000/api/auth';
```

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── LoadingSpinner.tsx
│   └── Modal.tsx
├── contexts/           # React contexts
│   └── AuthContext.tsx
├── layouts/            # Layout components
│   └── AdminLayout.tsx
├── pages/              # Page components
│   ├── Login.tsx
│   └── admin/
│       ├── Dashboard.tsx
│       ├── Users.tsx
│       ├── Doctors.tsx
│       ├── Patients.tsx
│       ├── Appointments.tsx
│       ├── Departments.tsx
│       ├── Specializations.tsx
│       ├── Coupons.tsx
│       ├── Reviews.tsx
│       └── Settings.tsx
├── services/           # API services
│   ├── api.ts
│   └── types.ts
├── lib/               # Utility functions
│   └── utils.ts
├── App.tsx            # Main app component
├── main.tsx           # Entry point
└── index.css          # Global styles
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run linter

## API Integration

The frontend integrates with the following backend API endpoints:

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/login_phone` - Phone number login
- `POST /api/auth/update_password` - Update password
- `POST /api/auth/update-role` - Update user role

### Admin
- `GET /api/auth/GetAll_User` - Get all users
- `GET /api/auth/GetAll_appointment` - Get all appointments

### Appointments
- `POST /api/auth/add_appointment` - Create appointment
- `GET /api/auth/user/{userId}` - Get user appointments
- `GET /api/auth/get_appointment/{id}` - Get appointment by ID
- `POST /api/auth/update_appointment_status` - Update appointment status

### Departments
- `POST /api/auth/add_department` - Add department
- `GET /api/auth/get_department` - Get all departments
- `POST /api/auth/update_department` - Update department
- `POST /api/auth/delete_department` - Delete department

### Doctors
- `POST /api/auth/update_doctor` - Update doctor
- `GET /api/auth/get_doctor` - Get all doctors
- `GET /api/auth/get_doctor/{id}` - Get doctor by ID

### Patients
- `POST /api/auth/update_user` - Update patient
- `GET /api/auth/get_user/{id}` - Get patient by ID
- `POST /api/auth/add_family_member` - Add family member

### Specializations
- `POST /api/auth/add_specialization` - Add specialization
- `GET /api/auth/get_specialization` - Get all specializations
- `POST /api/auth/update_specialization` - Update specialization

### Coupons
- `POST /api/auth/add_coupon` - Add coupon
- `GET /api/auth/get_coupon` - Get all coupons
- `POST /api/auth/update_coupon` - Update coupon

### Reviews
- `POST /api/auth/add_doctor_review` - Add doctor review
- `GET /api/auth/get_all_doctor_review` - Get all reviews

### Dashboard
- `GET /api/auth/get_admin_dashboard_count` - Get admin dashboard stats

## Authentication

The application uses JWT-based authentication. Tokens are stored in localStorage and managed through the AuthContext.

### Protected Routes

All admin routes are protected and require authentication. Users are redirected to the login page if not authenticated.

## Features by Role

### Admin
- Full access to all dashboard features
- User management (CRUD operations)
- System settings configuration
- View all appointments and users

### Doctor
- View own appointments
- Manage availability
- Patient consultations

### Patient
- Book appointments
- View medical records
- Manage family members

## Styling

The application uses Tailwind CSS for styling. Custom utilities are available in `lib/utils.ts` for conditional class merging.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT License - see LICENSE file for details