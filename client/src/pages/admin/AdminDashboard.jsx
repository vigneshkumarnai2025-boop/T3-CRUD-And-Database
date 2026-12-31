import {
  Activity,
  ClipboardList,
  FileCheck2,
  FileText,
  LayoutDashboard,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import DashboardLayout from '../../components/layout/DashboardLayout';
import StatCard from '../../components/dashboard/StatCard';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import EmptyState from '../../components/common/EmptyState';

const ADMIN_NAV_ITEMS = [
  { label: 'Overview', to: '/admin/dashboard', icon: LayoutDashboard, end: true },
  { label: 'Applications', icon: FileText, disabled: true, tag: 'T3' },
  { label: 'Mentors', icon: Users, disabled: true, tag: 'T3' },
  { label: 'Tasks', icon: ClipboardList, disabled: true, tag: 'T3' },
  { label: 'Submissions', icon: FileCheck2, disabled: true, tag: 'T3' },
  { label: 'Activity Log', icon: Activity, disabled: true, tag: 'T5' },
];

const UPCOMING_MODULES = [
  {
    title: 'Applications Review Queue',
    description: 'Approve, reject, add notes, and allocate mentors to approved interns.',
    phase: 'T3',
    icon: FileText,
  },
  {
    title: 'Mentor Directory & Load',
    description: 'Add mentors by domain, manage capacity limits, and inspect assignments.',
    phase: 'T3',
    icon: Users,
  },
  {
    title: 'Task & Submission Manager',
    description: 'Create milestone tasks, review GitHub/live links, score work, and request revisions.',
    phase: 'T3',
    icon: ClipboardList,
  },
  {
    title: 'Analytics & Audit Log',
    description: 'Search, filter, view cohort charts, and trace all portal actions.',
    phase: 'T5',
    icon: Activity,
  },
];

export default function AdminDashboard() {
  const { user } = useAuth();

  return (
    <DashboardLayout
      title="Admin Dashboard"
      subtitle="Manage internship applications, mentors, tasks, submissions, and analytics"
      navItems={ADMIN_NAV_ITEMS}
    >
      {/* Admin Banner */}
      <Card
        padding="p-6 sm:p-7"
        className="border-slate-800 bg-slate-900 text-white"
      >
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <Badge className="border-sky-400/30 bg-sky-500/15 text-sky-300">
              <ShieldCheck className="h-3.5 w-3.5" />
              Admin Console
            </Badge>
            <h2 className="mt-3 font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
              Hello, {user?.fullName || 'Admin'}
            </h2>
            <p className="mt-1.5 max-w-xl text-sm text-slate-300">
              Role-based access control is verified on the server. Full CRUD modules for
              applications, mentors, tasks, and submissions unlock in Phase T3.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-700 bg-slate-800/80 px-4 py-3 text-xs text-slate-300">
            <p className="font-semibold uppercase tracking-wide text-slate-400">
              Signed in as
            </p>
            <p className="mt-1 font-medium text-white">{user?.email}</p>
          </div>
        </div>
      </Card>

      {/* KPI Cards */}
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Total Applications"
          value="0"
          subtext="Database integration in T3"
          icon={FileText}
          accentClass="bg-brand-50 text-brand-600 ring-brand-100"
        />
        <StatCard
          label="Active Mentors"
          value="0"
          subtext="Across 6 domains"
          icon={Users}
          accentClass="bg-sky-50 text-sky-600 ring-sky-100"
        />
        <StatCard
          label="Assigned Tasks"
          value="0"
          subtext="Tracked per intern"
          icon={ClipboardList}
          accentClass="bg-amber-50 text-amber-600 ring-amber-100"
        />
        <StatCard
          label="Pending Reviews"
          value="0"
          subtext="Awaiting feedback & score"
          icon={FileCheck2}
          accentClass="bg-emerald-50 text-emerald-600 ring-emerald-100"
        />
      </div>

      {/* Module Overview */}
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {UPCOMING_MODULES.map((mod) => {
          const Icon = mod.icon;
          return (
            <Card key={mod.title} hover padding="p-5">
              <div className="flex items-start justify-between gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-800">
                  <Icon className="h-5 w-5" />
                </div>
                <Badge variant="slate">Phase {mod.phase}</Badge>
              </div>
              <h3 className="mt-4 text-base font-bold text-slate-900">{mod.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                {mod.description}
              </p>
            </Card>
          );
        })}
      </div>

      {/* Activity Placeholder */}
      <Card className="mt-6">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-base font-bold text-slate-900">Recent Portal Activity</h3>
          <Badge variant="slate">Phase T5</Badge>
        </div>
        <EmptyState
          icon={Activity}
          title="No activity logged yet"
          description="Application approvals, mentor allocations, task assignments, and submission reviews will stream here."
        />
      </Card>
    </DashboardLayout>
  );
}
