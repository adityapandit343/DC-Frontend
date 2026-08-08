import { useQuery } from '@tanstack/react-query';
import { dashboardAPI } from '../../services/api';
import type { DashboardStats } from '../../services/types';
import { mapDashboardStats } from '../../services/mappers';
import { 
  Users, 
  Calendar, 
  Stethoscope, 
  DollarSign, 
  TrendingUp,
  Clock,
  CheckCircle,
  XCircle
} from 'lucide-react';

export default function Dashboard() {
  const { data: stats, isLoading, error } = useQuery<DashboardStats>({
    queryKey: ['adminDashboard'],
    queryFn: () => dashboardAPI.getAdminDashboardCount().then(res => mapDashboardStats(res.data.data)),
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
        Error loading dashboard data
      </div>
    );
  }

  const statsData = stats || {
    totalAppointments: 0,
    completedAppointments: 0,
    pendingAppointments: 0,
    cancelledAppointments: 0,
    totalPatients: 0,
    totalDoctors: 0,
    totalRevenue: 0,
  };

  const statCards = [
    {
      title: 'Total Appointments',
      value: statsData.totalAppointments,
      icon: Calendar,
      color: 'blue',
      trend: '+12%',
    },
    {
      title: 'Total Patients',
      value: statsData.totalPatients,
      icon: Users,
      color: 'green',
      trend: '+8%',
    },
    {
      title: 'Total Doctors',
      value: statsData.totalDoctors,
      icon: Stethoscope,
      color: 'purple',
      trend: '+5%',
    },
    {
      title: 'Total Revenue',
      value: `$${statsData.totalRevenue.toLocaleString()}`,
      icon: DollarSign,
      color: 'yellow',
      trend: '+15%',
    },
  ];

  const appointmentStats = [
    {
      title: 'Completed',
      value: statsData.completedAppointments,
      icon: CheckCircle,
      color: 'green',
    },
    {
      title: 'Pending',
      value: statsData.pendingAppointments,
      icon: Clock,
      color: 'yellow',
    },
    {
      title: 'Cancelled',
      value: statsData.cancelledAppointments,
      icon: XCircle,
      color: 'red',
    },
  ];

  const bgColorClasses = {
    blue: 'bg-blue-50',
    green: 'bg-green-50',
    purple: 'bg-purple-50',
    yellow: 'bg-yellow-50',
    red: 'bg-red-50',
  };

  const textColorClasses = {
    blue: 'text-blue-600',
    green: 'text-green-600',
    purple: 'text-purple-600',
    yellow: 'text-yellow-600',
    red: 'text-red-600',
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600">Overview of your healthcare platform</p>
      </div>

      {/* Main Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.title} className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-900 mt-2">{stat.value}</p>
                  <div className="flex items-center mt-2 text-sm">
                    <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
                    <span className="text-green-600">{stat.trend}</span>
                    <span className="text-gray-500 ml-1">from last month</span>
                  </div>
                </div>
                <div className={`p-3 rounded-lg ${bgColorClasses[stat.color as keyof typeof bgColorClasses]}`}>
                  <Icon className={`w-6 h-6 ${textColorClasses[stat.color as keyof typeof textColorClasses]}`} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Appointment Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {appointmentStats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.title} className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-900 mt-2">{stat.value}</p>
                </div>
                <div className={`p-3 rounded-lg ${bgColorClasses[stat.color as keyof typeof bgColorClasses]}`}>
                  <Icon className={`w-6 h-6 ${textColorClasses[stat.color as keyof typeof textColorClasses]}`} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Recent Activity Section */}
      <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h2>
        <div className="space-y-4">
          {[1, 2, 3, 4, 5].map((item) => (
            <div key={item} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                <Calendar className="w-5 h-5 text-blue-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900">New appointment booked</p>
                <p className="text-xs text-gray-500">2 minutes ago</p>
              </div>
              <span className="text-sm text-gray-600">Dr. Smith</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}