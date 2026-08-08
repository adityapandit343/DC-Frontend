import { useQuery } from '@tanstack/react-query';
import { dashboardAPI } from '../../services/api';
import type { DashboardStats } from '../../services/types';
import { mapDashboardStats } from '../../services/mappers';
import {
  Users, Calendar, Stethoscope, DollarSign, TrendingUp, Clock,
  CheckCircle, XCircle, ArrowUpRight, MoreHorizontal, Activity,
} from 'lucide-react';

export default function Dashboard() {
  const { data: stats, isLoading, error } = useQuery<DashboardStats>({
    queryKey: ['adminDashboard'],
    queryFn: () => dashboardAPI.getAdminDashboardCount().then(res => mapDashboardStats(res.data.data)),
  });

  if (isLoading) return <div className="page-loading"><div className="loading-ring" /><span>Loading your overview</span></div>;
  if (error) return <div className="error-panel">Unable to load dashboard data. Please try again.</div>;

  const statsData = stats || { totalAppointments: 0, completedAppointments: 0, pendingAppointments: 0, cancelledAppointments: 0, totalPatients: 0, totalDoctors: 0, totalRevenue: 0 };
  const statCards = [
    { title: 'Appointments', value: statsData.totalAppointments, trend: '+12.8%', icon: Calendar, tone: 'teal' },
    { title: 'Active patients', value: statsData.totalPatients, trend: '+8.4%', icon: Users, tone: 'blue' },
    { title: 'Medical team', value: statsData.totalDoctors, trend: '+5.2%', icon: Stethoscope, tone: 'violet' },
    { title: 'Total revenue', value: `$${statsData.totalRevenue.toLocaleString()}`, trend: '+15.1%', icon: DollarSign, tone: 'amber' },
  ];
  const appointmentStats = [
    { title: 'Completed', value: statsData.completedAppointments, icon: CheckCircle, tone: 'success' },
    { title: 'Awaiting confirmation', value: statsData.pendingAppointments, icon: Clock, tone: 'warning' },
    { title: 'Cancelled', value: statsData.cancelledAppointments, icon: XCircle, tone: 'danger' },
  ];
  const activity = [
    ['New appointment booked', 'A patient booked with Dr. Sarah Wilson', '2 min ago', 'teal'],
    ['Appointment completed', 'Dr. Michael Chen completed a consultation', '18 min ago', 'blue'],
    ['New patient registered', 'A new patient profile was created', '42 min ago', 'violet'],
    ['Payment received', 'Payment processed for consultation #2841', '1 hr ago', 'amber'],
  ];

  return (
    <div className="dashboard-page">
      <section className="dashboard-hero">
        <div>
          <div className="eyebrow"><span className="live-dot" /> Live overview</div>
          <h1>Good morning, <span>{'Admin'}</span></h1>
          <p>Here&apos;s what&apos;s happening across your practice today.</p>
        </div>
        <button className="ghost-action"><Calendar size={16} /> Today, Jun 24 <ArrowUpRight size={15} /></button>
      </section>

      <section className="metric-grid">
        {statCards.map(({ title, value, trend, icon: Icon, tone }) => (
          <article className="metric-card" key={title}>
            <div className="metric-top"><span>{title}</span><div className={`metric-icon ${tone}`}><Icon size={18} /></div></div>
            <div className="metric-value">{value}</div>
            <div className="metric-trend"><TrendingUp size={14} /> {trend} <span>vs last month</span></div>
          </article>
        ))}
      </section>

      <div className="dashboard-columns">
        <section className="surface-card activity-card">
          <div className="section-heading"><div><div className="eyebrow">Practice pulse</div><h2>Recent activity</h2></div><button className="icon-button" aria-label="More activity options"><MoreHorizontal size={19} /></button></div>
          <div className="activity-list">
            {activity.map(([title, description, time, tone]) => <div className="activity-row" key={title}><div className={`activity-mark ${tone}`}><Activity size={16} /></div><div className="activity-copy"><strong>{title}</strong><span>{description}</span></div><time>{time}</time></div>)}
          </div>
          <button className="text-action">View all activity <ArrowUpRight size={15} /></button>
        </section>

        <section className="surface-card appointment-card">
          <div className="section-heading"><div><div className="eyebrow">Today</div><h2>Appointment status</h2></div><span className="date-chip">24 Jun</span></div>
          <div className="status-list">{appointmentStats.map(({ title, value, icon: Icon, tone }) => <div className="status-row" key={title}><div className={`status-icon ${tone}`}><Icon size={17} /></div><span>{title}</span><strong>{value}</strong></div>)}</div>
          <div className="progress-block"><div><span>Daily completion</span><strong>{statsData.totalAppointments ? Math.round((statsData.completedAppointments / statsData.totalAppointments) * 100) : 0}%</strong></div><div className="progress-track"><div className="progress-fill" style={{ width: `${statsData.totalAppointments ? Math.round((statsData.completedAppointments / statsData.totalAppointments) * 100) : 0}%` }} /></div></div>
        </section>
      </div>
    </div>
  );
}

