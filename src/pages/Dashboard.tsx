import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Bell, ArrowRight, Sparkles, Plus, Search, Bookmark, Wallet } from 'lucide-react';
import StatusBadge from '@/components/ui/custom/StatusBadge';
import { campaigns, activities, alerts, payments, influencers, formatPrice } from '@/data/mockData';

const stats = [
  { label: 'Active Campaigns', value: campaigns.filter(c => c.status === 'Active').length.toString(), change: '+3 this month', trend: 'up', accent: 'violet' },
  { label: 'Total Influencers', value: influencers.length.toString(), change: '48 pending', trend: 'neutral', accent: 'cyan' },
  { label: 'Pending Payments', value: formatPrice(payments.filter(p => p.status === 'Ready' || p.status === 'Pending').reduce((s, p) => s + p.amount, 0)), change: `${payments.filter(p => p.status === 'Ready' || p.status === 'Pending').length} payments`, trend: 'up', accent: 'yellow' },
  { label: 'Content to Review', value: '8', change: 'Needs approval', trend: 'neutral', accent: 'orange' },
];

const accentMap: Record<string, string> = {
  violet: 'from-violet-600/20 to-violet-800/10 border-violet-600/30',
  cyan: 'from-cyan-600/20 to-cyan-800/10 border-cyan-600/30',
  yellow: 'from-yellow-600/20 to-yellow-800/10 border-yellow-600/30',
  orange: 'from-orange-600/20 to-orange-800/10 border-orange-600/30',
};

const quickActions = [
  { label: 'New Campaign', icon: Plus, to: '/campaigns', color: 'bg-white text-black hover:bg-zinc-100' },
  { label: 'Discover Influencers', icon: Search, to: '/discover', color: 'bg-violet-600 text-white hover:bg-violet-700' },
  { label: 'Create List', icon: Bookmark, to: '/saved-lists', color: 'border border-zinc-600 text-white hover:bg-zinc-800' },
  { label: 'View Finance', icon: Wallet, to: '/finance', color: 'border border-zinc-600 text-white hover:bg-zinc-800' },
];

const severityColors = {
  urgent: 'bg-red-500',
  warning: 'bg-yellow-500',
  info: 'bg-cyan-500',
};

export default function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen">
      {/* Hero Banner */}
      <div className="relative h-48 overflow-hidden">
        <img
          src="/images/dashboard-hero-pattern.jpg"
          alt=""
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0D0D0D] via-[#0D0D0D]/70 to-transparent" />
        <div className="absolute inset-0 px-8 flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-3xl font-bold text-white mb-1">Dashboard</h1>
            <p className="text-zinc-400 text-sm">Overview of your campaigns, influencers, and payments</p>
            <p className="text-zinc-600 text-xs mt-1">الرئيسية</p>
          </motion.div>
        </div>
      </div>

      <div className="px-8 py-6 space-y-8">
        {/* Stats Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.4 }}
              className={`relative overflow-hidden rounded-xl border bg-gradient-to-br ${accentMap[stat.accent]} p-5`}
            >
              <div className="text-xs text-zinc-400 uppercase tracking-wider mb-2">{stat.label}</div>
              <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
              <div className="flex items-center gap-1 text-xs">
                {stat.trend === 'up' ? (
                  <TrendingUp className="w-3 h-3 text-emerald-400" />
                ) : stat.trend === 'down' ? (
                  <TrendingDown className="w-3 h-3 text-red-400" />
                ) : null}
                <span className={stat.trend === 'up' ? 'text-emerald-400' : stat.trend === 'down' ? 'text-red-400' : 'text-zinc-400'}>
                  {stat.change}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Active Campaigns + Alerts */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Campaigns */}
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-white">Active Campaigns</h2>
              <button onClick={() => navigate('/campaigns')} className="text-sm text-violet-400 hover:text-violet-300 flex items-center gap-1">
                View All <ArrowRight className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-3">
              {campaigns.filter(c => c.status === 'Active').map((campaign, i) => (
                <motion.div
                  key={campaign.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  onClick={() => navigate(`/campaigns/${campaign.id}`)}
                  className="rounded-xl border border-[#333] bg-[#1A1A1A] p-5 hover:border-violet-600/40 transition-all cursor-pointer group"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <StatusBadge status={campaign.status} />
                        <StatusBadge status={campaign.managementMode} />
                      </div>
                      <h3 className="text-base font-semibold text-white group-hover:text-violet-400 transition-colors">{campaign.name}</h3>
                      <p className="text-xs text-zinc-500">For: {campaign.brand}</p>
                    </div>
                    <ArrowRight className="w-5 h-5 text-zinc-600 group-hover:text-violet-400 transition-colors" />
                  </div>
                  <div className="w-full h-1.5 bg-[#262626] rounded-full overflow-hidden mb-3">
                    <div
                      className="h-full rounded-full gradient-brand transition-all"
                      style={{ width: `${campaign.progress}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between text-xs text-zinc-400">
                    <span>{campaign.influencerIds.length} influencers</span>
                    <span>{formatPrice(campaign.budget)} budget</span>
                    <span>{campaign.progress}% complete</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Alerts */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Bell className="w-5 h-5 text-yellow-400" />
              <h2 className="text-lg font-semibold text-white">Needs Attention</h2>
            </div>
            <div className="space-y-2">
              {alerts.map((alert, i) => (
                <motion.div
                  key={alert.id}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + i * 0.1 }}
                  className="flex items-start gap-3 p-3 rounded-lg bg-[#1A1A1A] border border-[#333] hover:border-[#444] transition-colors"
                >
                  <span className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${severityColors[alert.severity]}`} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-zinc-300 leading-snug">{alert.message}</p>
                    <div className="flex items-center justify-between mt-1">
                      <span className="text-[10px] text-zinc-600">{alert.timestamp}</span>
                      {alert.action && (
                        <button className="text-xs text-violet-400 hover:text-violet-300 font-medium">
                          {alert.action} &rarr;
                        </button>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="flex flex-wrap gap-3">
          {quickActions.map((action) => (
            <button
              key={action.label}
              onClick={() => navigate(action.to)}
              className={`h-10 px-4 rounded-lg text-sm font-medium flex items-center gap-2 transition-all ${action.color}`}
            >
              <action.icon className="w-4 h-4" />
              {action.label}
            </button>
          ))}
        </div>

        {/* Recent Activity */}
        <div>
          <h2 className="text-lg font-semibold text-white mb-4">Recent Activity</h2>
          <div className="space-y-0">
            {activities.slice(0, 8).map((activity, i) => (
              <motion.div
                key={activity.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 + i * 0.05 }}
                className="flex items-center gap-3 py-3 border-b border-[#262626] last:border-0"
              >
                <img src={activity.actorAvatar} alt="" className="w-8 h-8 rounded-full object-cover border border-[#333]" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-zinc-300">
                    <span className="font-medium text-white">{activity.actor}</span>{' '}
                    {activity.action}{' '}
                    <span className="text-violet-400">{activity.target}</span>
                  </p>
                  <p className="text-xs text-zinc-600">{activity.timestamp}</p>
                </div>
                <ActivityIcon type={activity.type} />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function ActivityIcon({ type }: { type: string }) {
  const map: Record<string, { icon: typeof Sparkles; color: string }> = {
    add: { icon: Plus, color: 'text-violet-400 bg-violet-600/10' },
    message: { icon: Sparkles, color: 'text-cyan-400 bg-cyan-600/10' },
    payment: { icon: Wallet, color: 'text-yellow-400 bg-yellow-600/10' },
    approval: { icon: TrendingUp, color: 'text-emerald-400 bg-emerald-600/10' },
    sync: { icon: Sparkles, color: 'text-zinc-400 bg-zinc-600/10' },
  };
  const { icon: Icon, color } = map[type] || map.sync;
  return (
    <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${color}`}>
      <Icon className="w-4 h-4" />
    </div>
  );
}
