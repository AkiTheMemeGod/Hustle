import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts';
import { useFetch } from '../hooks/useFetch';
import { StatusBadge } from '../components/Badge';
import { PageHeader } from '../components/PageHeader';
import { formatCurrency, formatDate, countryFlag } from '../utils/format';
import { cardClass, metricValueClass } from '../utils/ui';

const PIE_COLORS = ['#6482AD', '#7FA1C3', '#9DB2BF', '#526D82'];
const CHART_TICK = { fill: 'var(--ink-muted)', fontSize: 11 };

const MetricCard = ({ label, value, sub }) => (
  <div className={`${cardClass} p-5 transition duration-200 hover:shadow-brand-lg`}>
    <p className="text-xs font-medium uppercase tracking-wider text-ink-muted">{label}</p>
    <p className={metricValueClass}>{value}</p>
    {sub && <p className="mt-1 text-xs text-ink-faint">{sub}</p>}
  </div>
);

export default function Dashboard() {
  const { data, loading } = useFetch('/dashboard/stats');
  const [chartCurrency, setChartCurrency] = useState('INR');

  if (loading || !data) {
    return (
      <div className="flex min-h-[40vh] items-center justify-center text-ink-muted">
        Loading dashboard...
      </div>
    );
  }

  const { metrics, recentProjects, upcomingFollowUps, monthlyEarnings, projectStatusBreakdown } = data;

  const chartData = monthlyEarnings.map((m) => ({
    name: m.label,
    amount: chartCurrency === 'INR' ? m.INR : m.USD,
  }));

  return (
    <div className="space-y-8">
      <PageHeader title="Dashboard" subtitle="Your freelance business at a glance" />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard label="Total Clients" value={metrics.totalClients} />
        <MetricCard label="Active Projects" value={metrics.activeProjects} />
        <MetricCard
          label="Total Earned"
          value={`${formatCurrency(metrics.totalEarnedINR, 'INR')} · ${formatCurrency(metrics.totalEarnedUSD, 'USD')}`}
        />
        <MetricCard label="Leads in Pipeline" value={metrics.leadsInPipeline} />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className={`${cardClass} p-5`}>
          <h2 className="mb-4 font-display text-lg font-semibold text-ink">Recent Projects</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="table-head">
                  <th className="pb-2 pr-4">Project</th>
                  <th className="pb-2 pr-4">Client</th>
                  <th className="pb-2">Status</th>
                </tr>
              </thead>
              <tbody>
                {recentProjects.map((p) => (
                  <tr key={p._id} className="table-row">
                    <td className="py-2.5 pr-4">
                      <Link
                        to={`/projects/${p._id}`}
                        className="font-medium text-accent hover:underline"
                      >
                        {p.title}
                      </Link>
                    </td>
                    <td className="py-2.5 pr-4 text-ink-muted">{p.client?.businessName || p.client?.name}</td>
                    <td className="py-2.5">
                      <StatusBadge status={p.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className={`${cardClass} p-5`}>
          <h2 className="mb-4 font-display text-lg font-semibold text-ink">Upcoming Follow-ups</h2>
          {upcomingFollowUps.length === 0 ? (
            <p className="text-sm text-ink-muted">No upcoming follow-ups</p>
          ) : (
            <ul className="space-y-2">
              {upcomingFollowUps.map((f) => (
                <li
                  key={`${f.type}-${f.id}`}
                  className="flex items-center justify-between rounded-xl bg-[color:color-mix(in_srgb,var(--accent-soft)_14%,transparent)] px-3 py-2.5"
                >
                  <div>
                    <Link
                      to={f.type === 'client' ? `/clients/${f.id}` : '/cold-calls'}
                      className="font-medium text-accent hover:underline"
                    >
                      {countryFlag(f.country)} {f.businessName || f.name}
                    </Link>
                    <p className="text-xs text-ink-muted">{f.status}</p>
                  </div>
                  <span className="text-sm tabular-nums text-ink-muted">{formatDate(f.followUpDate)}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className={`${cardClass} p-5`}>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-display text-lg font-semibold text-ink">Monthly Earnings</h2>
            <div className="flex overflow-hidden rounded-xl border border-[color:var(--border)]">
              {['INR', 'USD'].map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setChartCurrency(c)}
                  className={`px-3 py-1.5 text-xs font-medium tabular-nums transition ${
                    chartCurrency === c
                      ? 'bg-accent text-on-accent'
                      : 'bg-[color:var(--surface-raised)] text-ink-muted hover:bg-[color:color-mix(in_srgb,var(--accent-soft)_18%,transparent)]'
                  }`}
                >
                  {c === 'INR' ? 'INR' : 'USD'}
                </button>
              ))}
            </div>
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={chartData}>
              <XAxis dataKey="name" tick={CHART_TICK} />
              <YAxis tick={CHART_TICK} />
              <Tooltip
                contentStyle={{
                  background: 'var(--surface-raised)',
                  border: '1px solid var(--border)',
                  borderRadius: 12,
                  color: 'var(--ink)',
                }}
                formatter={(v) => formatCurrency(v, chartCurrency)}
              />
              <Bar dataKey="amount" fill="#6482AD" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className={`${cardClass} p-5`}>
          <h2 className="mb-4 font-display text-lg font-semibold text-ink">Project Status</h2>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie
                data={projectStatusBreakdown}
                dataKey="count"
                nameKey="status"
                cx="50%"
                cy="50%"
                innerRadius={52}
                outerRadius={82}
                paddingAngle={3}
              >
                {projectStatusBreakdown.map((_, i) => (
                  <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} stroke="var(--canvas)" strokeWidth={2} />
                ))}
              </Pie>
              <Legend wrapperStyle={{ fontSize: 12, color: 'var(--ink-muted)' }} />
              <Tooltip
                contentStyle={{
                  background: 'var(--surface-raised)',
                  border: '1px solid var(--border)',
                  borderRadius: 12,
                  color: 'var(--ink)',
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
