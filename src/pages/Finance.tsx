import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  Search, TrendingUp, DollarSign, Wallet,
  Clock
} from 'lucide-react';
import TopBar from '@/components/layout/TopBar';
import StatusBadge from '@/components/ui/custom/StatusBadge';
import {
  payments, campaigns, getInfluencerById, getCampaignById, formatPrice
} from '@/data/mockData';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const mockCashFlow = [
  { month: 'Jan', collected: 120, paid: 80 },
  { month: 'Feb', collected: 180, paid: 120 },
  { month: 'Mar', collected: 250, paid: 180 },
  { month: 'Apr', collected: 320, paid: 240 },
  { month: 'May', collected: 450, paid: 350 },
  { month: 'Jun', collected: 520, paid: 420 },
];

const mockStatusBreakdown = [
  { name: 'Pending', value: 35, color: '#EAB308' },
  { name: 'Ready', value: 25, color: '#7C3AED' },
  { name: 'Paid', value: 30, color: '#22C55E' },
  { name: 'Overdue', value: 10, color: '#EF4444' },
];

export default function Finance() {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter] = useState<string[]>([]);

  const totalCollected = campaigns.reduce((s, c) => s + c.budget, 0);
  const totalPaid = payments.filter(p => p.status === 'Paid').reduce((s, p) => s + p.amount, 0);
  const pendingAmount = payments.filter(p => p.status === 'Pending' || p.status === 'Ready').reduce((s, p) => s + p.amount, 0);

  const filteredPayments = useMemo(() => {
    let result = [...payments];
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(p => {
        const inf = getInfluencerById(p.influencerId);
        const camp = getCampaignById(p.campaignId);
        return inf?.name.toLowerCase().includes(q) || camp?.name.toLowerCase().includes(q);
      });
    }
    if (statusFilter.length > 0) result = result.filter(p => statusFilter.includes(p.status));
    return result;
  }, [searchQuery, statusFilter]);

  const stats = [
    { label: 'Total Collected', value: formatPrice(totalCollected), icon: DollarSign, color: 'text-emerald-400' },
    { label: 'Paid to Influencers', value: formatPrice(totalPaid), icon: Wallet, color: 'text-violet-400' },
    { label: 'Pending Payments', value: formatPrice(pendingAmount), icon: Clock, color: 'text-yellow-400' },
    { label: 'Reserved Amount', value: formatPrice(totalCollected - totalPaid), icon: TrendingUp, color: 'text-cyan-400' },
  ];

  return (
    <div className="min-h-screen">
      <TopBar title="Finance" subtitle="المالية" />

      <div className="px-8 py-6 space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="p-5 bg-[#1A1A1A] border border-[#333] rounded-xl"
            >
              <div className="flex items-center gap-2 mb-2">
                <stat.icon className={`w-4 h-4 ${stat.color}`} />
                <span className="text-[10px] text-zinc-500 uppercase tracking-wider">{stat.label}</span>
              </div>
              <div className={`text-2xl font-bold ${stat.color}`}>{stat.value}</div>
            </motion.div>
          ))}
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="p-5 bg-[#1A1A1A] border border-[#333] rounded-xl"
          >
            <h3 className="text-sm font-semibold text-white mb-4">Cash Flow (SAR thousands)</h3>
            <ResponsiveContainer width="100%" height={250}>
              <AreaChart data={mockCashFlow}>
                <defs>
                  <linearGradient id="col" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22C55E" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#22C55E" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="pd" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#7C3AED" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#7C3AED" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                <XAxis dataKey="month" stroke="#666" fontSize={11} />
                <YAxis stroke="#666" fontSize={11} />
                <Tooltip contentStyle={{ background: '#1A1A1A', border: '1px solid #333', borderRadius: 8 }} />
                <Area type="monotone" dataKey="collected" name="Collected" stroke="#22C55E" fill="url(#col)" strokeWidth={2} />
                <Area type="monotone" dataKey="paid" name="Paid" stroke="#7C3AED" fill="url(#pd)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="p-5 bg-[#1A1A1A] border border-[#333] rounded-xl"
          >
            <h3 className="text-sm font-semibold text-white mb-4">Payment Status Breakdown</h3>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie data={mockStatusBreakdown} cx="50%" cy="50%" innerRadius={60} outerRadius={90} paddingAngle={4} dataKey="value">
                  {mockStatusBreakdown.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ background: '#1A1A1A', border: '1px solid #333', borderRadius: 8 }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex flex-wrap justify-center gap-4 mt-2">
              {mockStatusBreakdown.map(d => (
                <div key={d.name} className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ background: d.color }} />
                  <span className="text-xs text-zinc-400">{d.name}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Payments Table */}
        <div>
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <h2 className="text-lg font-semibold text-white">All Payments</h2>
            <div className="flex items-center gap-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder="Search..."
                  className="h-9 pl-9 pr-4 bg-[#1A1A1A] border border-[#333] rounded-lg text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-violet-600"
                />
              </div>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#333] text-xs text-zinc-500 uppercase tracking-wider">
                  <th className="text-left py-3 px-4">Campaign</th>
                  <th className="text-left py-3 px-4">Influencer</th>
                  <th className="text-left py-3 px-4">Milestone</th>
                  <th className="text-right py-3 px-4">Amount</th>
                  <th className="text-left py-3 px-4">Status</th>
                  <th className="text-left py-3 px-4">Due Date</th>
                </tr>
              </thead>
              <tbody>
                {filteredPayments.map((pay, i) => {
                  const inf = getInfluencerById(pay.influencerId);
                  const camp = getCampaignById(pay.campaignId);
                  return (
                    <motion.tr
                      key={pay.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: i * 0.03 }}
                      className="border-b border-[#262626] hover:bg-violet-600/5 transition-colors"
                    >
                      <td className="py-3 px-4 text-sm text-zinc-300">{camp?.name || 'Unknown'}</td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          {inf && <img src={inf.avatar} alt="" className="w-7 h-7 rounded-full object-cover" />}
                          <span className="text-sm text-white">{inf?.name || 'Unknown'}</span>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-sm text-zinc-400">{pay.milestone}</td>
                      <td className="py-3 px-4 text-right text-sm font-medium text-white">{formatPrice(pay.amount)}</td>
                      <td className="py-3 px-4"><StatusBadge status={pay.status} /></td>
                      <td className="py-3 px-4 text-sm text-zinc-400">{pay.dueDate}</td>
                    </motion.tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {filteredPayments.length === 0 && (
            <div className="text-center py-12">
              <img src="/images/finance-empty.jpg" alt="" className="w-32 h-32 mx-auto mb-4 rounded-xl opacity-50" />
              <h3 className="text-base font-semibold text-white mb-1">No payment data yet</h3>
              <p className="text-sm text-zinc-500">Payments will appear once campaigns are funded</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
