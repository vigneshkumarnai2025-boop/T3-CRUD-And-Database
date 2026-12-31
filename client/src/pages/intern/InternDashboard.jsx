import {
  CheckCircle2,
  ClipboardList,
  FileText,
  LayoutDashboard,
  TrendingUp,
  UserCheck,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import DashboardLayout from '../../components/layout/DashboardLayout';
import StatCard from '../../components/dashboard/StatCard';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import EmptyState from '../../components/common/EmptyState';

const INTERN_NAV_ITEMS = [
  { label: 'Overview', to: '/intern/dashboard', icon: LayoutDashboard, end: true },
  { label: 'My Application', icon: FileText, disabled: true, tag: 'T3' },
  { label: 'My Mentor', icon: UserCheck, disabled: true, tag: 'T3' },
  { label: 'My Tasks', icon: ClipboardList, disabled: true, tag: 'T3' },
];

export default function InternDashboard() {
  const { user } = useAuth();
  const firstName = user?.fullName?.split(' ')[0] || 'Intern';

  return (
    <DashboardLayout
      title="Intern Dashboard"
      subtitle="Track your application, mentor allocation, tasks, and progress"
      navItems={INTERN_NAV_ITEMS}
    >
      {/* Welcome Banner */}
      <Card
        padding="p-6 sm:p-7"
        className="border-brand-100 bg-gradient-to-r from-brand-600 to-indigo-700 text-white"
      >
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <Badge className="border-white/25 bg-white/15 text-white">
              Intern Workspace
            </Badge>
            <h2 className="mt-3 font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
              Welcome, {firstName}!
            </h2>
            <p className="mt-1.5 max-w-xl text-sm text-brand-100">
              Your authenticated session is active. In Phase T3 &amp; T4, you will submit
              your domain application, view your allocated mentor, and upload task work
              right from this dashboard.
            </p>
          </div>
          <div className="rounded-2xl border border-white/20 bg-white/10 px-4 py-3 text-xs text-brand-50">
            <p className="font-semibold uppercase tracking-wide text-brand-200">
              Account Email
            </p>
            <p className="mt-1 font-medium text-white">{user?.email}</p>
          </div>
        </div>
      </Card>

      {/* KPI Cards */}
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Application Status"
          value="Not Submitted"
          subtext="Available in Phase T3"
          icon={FileText}
          accentClass="bg-amber-50 text-amber-600 ring-amber-100"
        />
        <StatCard
          label="Assigned Mentor"
          value="Pending"
          subtext="Allocated after approval"
          icon={UserCheck}
          accentClass="bg-sky-50 text-sky-600 ring-sky-100"
        />
        <StatCard
          label="Tasks Completed"
          value="0 / 0"
          subtext="Assigned by program admin"
          icon={CheckCircle2}
          accentClass="bg-emerald-50 text-emerald-600 ring-emerald-100"
        />
        <StatCard
          label="Overall Progress"
          value="0%"
          subtext="Updates as tasks are reviewed"
          icon={TrendingUp}
          accentClass="bg-brand-50 text-brand-600 ring-brand-100"
        />
      </div>

      {/* Empty States Ready for T3/T4 */}
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Card>
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-base font-bold text-slate-900">Your Tasks</h3>
            <Badge variant="slate">Phase T3</Badge>
          </div>
          <EmptyState
            icon={ClipboardList}
            title="No tasks assigned yet"
            description="Once your application is approved and a mentor is allocated, your domain tasks will show up here."
          />
        </Card>

        <Card>
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-base font-bold text-slate-900">Mentor Allocation</h3>
            <Badge variant="slate">Phase T3</Badge>
          </div>
          <EmptyState
            icon={UserCheck}
            title="No mentor assigned yet"
            description="An admin will pair you with an active mentor matching your chosen domain after reviewing your application."
          />
        </Card>
      </div>
    </DashboardLayout>
  );
}
