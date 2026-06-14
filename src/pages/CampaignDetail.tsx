import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft, Edit3, TrendingUp, Users, DollarSign,
  Clock, FileCheck, CreditCard, BarChart3, Settings,
  ChevronRight, CheckCircle
} from 'lucide-react';
import StatusBadge from '@/components/ui/custom/StatusBadge';
import PlatformBadge from '@/components/ui/custom/PlatformBadge';
import {
  getCampaignById, getInfluencerById, formatPrice, formatFollowers,
  getEngagementColor, payments
} from '@/data/mockData';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const tabIcons: Record<string, typeof TrendingUp> = {
  Overview: TrendingUp,
  Influencers: Users,
  Content: FileCheck,
  Payments: CreditCard,
  Results: BarChart3,
  Settings: Settings,
};

const statusPipeline = ['Brief Sent', 'Price Submitted', 'Negotiating', 'Agreement Accepted', 'In Production', 'Content Submitted', 'Approved by Client', 'Payment Ready', 'Completed'];
const statusColors = ['bg-zinc-600', 'bg-cyan-600', 'bg-yellow-600', 'bg-violet-600', 'bg-blue-600', 'bg-orange-600', 'bg-emerald-600', 'bg-emerald-500', 'bg-emerald-400'];

const mockTimeline = [
  { date: 'Jun 1', label: 'Campaign Created', done: true },
  { date: 'Jun 3', label: 'Briefs Sent', done: true },
  { date: 'Jun 5', label: 'Price Negotiation', done: true },
  { date: 'Jun 8', label: 'Agreements Signed', done: true },
  { date: 'Jun 12', label: 'Content Production', done: true },
  { date: 'Jun 18', label: 'Content Review', done: false },
  { date: 'Jun 25', label: 'Client Approval', done: false },
  { date: 'Jun 30', label: 'Payments & Close', done: false },
];

const mockChartData = [
  { name: 'Week 1', reach: 120, engagement: 45 },
  { name: 'Week 2', reach: 280, engagement: 120 },
  { name: 'Week 3', reach: 450, engagement: 200 },
  { name: 'Week 4', reach: 680, engagement: 310 },
  { name: 'Week 5', reach: 920, engagement: 450 },
  { name: 'Week 6', reach: 1200, engagement: 580 },
];

const mockPieData = [
  { name: 'Instagram', value: 45, color: '#7C3AED' },
  { name: 'TikTok', value: 30, color: '#06B6D4' },
  { name: 'YouTube', value: 15, color: '#EAB308' },
  { name: 'Snapchat', value: 10, color: '#EC4899' },
];

export default function CampaignDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('Overview');

  const campaign = getCampaignById(id || '');
  if (!campaign) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-white mb-2">Campaign not found</h2>
          <button onClick={() => navigate('/campaigns')} className="text-violet-400 hover:text-violet-300">
            &larr; Back to Campaigns
          </button>
        </div>
      </div>
    );
  }

  const campaignInfluencers = campaign.influencerIds
    .map(id => getInfluencerById(id))
    .filter(Boolean);

  const campaignPayments = payments.filter(p => p.campaignId === campaign.id);
  const totalPaid = campaignPayments.filter(p => p.status === 'Paid').reduce((s, p) => s + p.amount, 0);

  const tabs = Object.keys(tabIcons);

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="px-8 py-4 border-b border-[#333]">
        <button
          onClick={() => navigate('/campaigns')}
          className="text-sm text-zinc-500 hover:text-white flex items-center gap-1 mb-4 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Campaigns
        </button>

        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <StatusBadge status={campaign.status} />
              <StatusBadge status={campaign.managementMode} />
            </div>
            <h1 className="text-2xl font-bold text-white mb-1">{campaign.name}</h1>
            <p className="text-sm text-zinc-400">For: {campaign.brand}</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="text-right mr-4">
              <div className="text-xl font-bold text-white">{formatPrice(campaign.budget)}</div>
              <div className="text-xs text-zinc-500">{campaign.startDate} — {campaign.endDate}</div>
            </div>
            <button className="w-10 h-10 rounded-lg border border-[#333] flex items-center justify-center text-zinc-400 hover:bg-[#262626] transition-colors">
              <Edit3 className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Progress */}
        <div className="mt-4">
          <div className="w-full h-2 bg-[#262626] rounded-full overflow-hidden">
            <div className="h-full rounded-full gradient-brand" style={{ width: `${campaign.progress}%` }} />
          </div>
          <div className="flex justify-between text-xs text-zinc-500 mt-1">
            <span>{campaign.progress}% complete</span>
            <span>{formatPrice(totalPaid)} paid of {formatPrice(campaign.budget)}</span>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="px-8 border-b border-[#333]">
        <div className="flex gap-0 -mb-px overflow-x-auto">
          {tabs.map(tab => {
            const Icon = tabIcons[tab];
            return (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex items-center gap-2 px-5 py-3 text-sm font-medium border-b-2 transition-all whitespace-nowrap ${
                  activeTab === tab
                    ? 'border-violet-500 text-white'
                    : 'border-transparent text-zinc-500 hover:text-zinc-300'
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab}
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab Content */}
      <div className="px-8 py-6">
        {activeTab === 'Overview' && (
          <div className="space-y-6">
            {/* Key Metrics */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: 'Influencers', value: campaign.influencerIds.length.toString(), icon: Users },
                { label: 'Response Rate', value: '75%', icon: TrendingUp },
                { label: 'Agreements Signed', value: `${Math.round(campaign.influencerIds.length * 0.5)}/${campaign.influencerIds.length}`, icon: FileCheck },
                { label: 'Budget Used', value: `${Math.round((totalPaid / campaign.budget) * 100)}%`, icon: DollarSign },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="p-4 bg-[#1A1A1A] border border-[#333] rounded-xl"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <stat.icon className="w-4 h-4 text-violet-400" />
                    <span className="text-[10px] text-zinc-500 uppercase tracking-wider">{stat.label}</span>
                  </div>
                  <div className="text-2xl font-bold text-white">{stat.value}</div>
                </motion.div>
              ))}
            </div>

            {/* Brief */}
            <div className="p-5 bg-[#1A1A1A] border border-[#333] rounded-xl">
              <h3 className="text-sm font-semibold text-white mb-2">Campaign Brief</h3>
              <p className="text-sm text-zinc-400 leading-relaxed">{campaign.brief}</p>
            </div>

            {/* Timeline */}
            <div className="p-5 bg-[#1A1A1A] border border-[#333] rounded-xl">
              <h3 className="text-sm font-semibold text-white mb-4">Campaign Timeline</h3>
              <div className="flex items-center gap-2 overflow-x-auto pb-2">
                {mockTimeline.map((item, i) => (
                  <div key={i} className="flex items-center flex-shrink-0">
                    <div className="flex flex-col items-center">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${item.done ? 'bg-violet-600' : 'bg-[#262626] border border-[#333]'}`}>
                        {item.done ? <CheckCircle className="w-4 h-4 text-white" /> : <Clock className="w-4 h-4 text-zinc-500" />}
                      </div>
                      <span className="text-[10px] text-zinc-500 mt-1 whitespace-nowrap">{item.date}</span>
                      <span className="text-[9px] text-zinc-600 whitespace-nowrap">{item.label}</span>
                    </div>
                    {i < mockTimeline.length - 1 && (
                      <div className={`w-8 h-0.5 mx-1 ${item.done ? 'bg-violet-600' : 'bg-[#333]'}`} />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'Influencers' && (
          <div className="space-y-4">
            {campaignInfluencers.map((inf, i) => {
              if (!inf) return null;
              const status = campaign.influencerStatuses[inf.id] || 'Brief Sent';
              const statusIndex = statusPipeline.indexOf(status);
              return (
                <motion.div
                  key={inf.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="flex items-center gap-4 p-4 bg-[#1A1A1A] border border-[#333] rounded-xl hover:border-violet-600/20 transition-all"
                >
                  <img src={inf.avatar} alt="" className="w-12 h-12 rounded-full object-cover border border-[#333]" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <h4 className="text-sm font-semibold text-white">{inf.name}</h4>
                      <PlatformBadge platform={inf.platform} />
                    </div>
                    <p className="text-xs text-zinc-500">{inf.username} &middot; {inf.country}</p>
                  </div>
                  {/* Status Pipeline */}
                  <div className="flex items-center gap-1">
                    {statusPipeline.slice(0, 5).map((s, si) => (
                      <div
                        key={s}
                        className={`w-2 h-2 rounded-full ${si <= statusIndex ? statusColors[statusIndex] : 'bg-[#333]'}`}
                        title={s}
                      />
                    ))}
                  </div>
                  <StatusBadge status={status} />
                  <div className="text-right">
                    <div className="text-sm font-medium text-white">{formatFollowers(inf.followers)}</div>
                    <div className={`text-xs ${getEngagementColor(inf.engagement)}`}>{inf.engagement}%</div>
                  </div>
                  <button className="w-8 h-8 rounded-lg flex items-center justify-center text-zinc-500 hover:bg-[#262626] hover:text-white transition-colors">
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </motion.div>
              );
            })}
          </div>
        )}

        {activeTab === 'Payments' && (
          <div className="space-y-4">
            {/* Payment Summary */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: 'Total Budget', value: formatPrice(campaign.budget) },
                { label: 'Allocated', value: formatPrice(campaignPayments.reduce((s, p) => s + p.amount, 0)) },
                { label: 'Paid', value: formatPrice(totalPaid) },
                { label: 'Remaining', value: formatPrice(campaign.budget - totalPaid) },
              ].map((s) => (
                <div key={s.label} className="p-4 bg-[#1A1A1A] border border-[#333] rounded-xl">
                  <div className="text-[10px] text-zinc-500 uppercase tracking-wider mb-1">{s.label}</div>
                  <div className="text-xl font-bold text-white">{s.value}</div>
                </div>
              ))}
            </div>

            {/* Payments Table */}
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-[#333] text-xs text-zinc-500 uppercase tracking-wider">
                    <th className="text-left py-3 px-4">Influencer</th>
                    <th className="text-left py-3 px-4">Milestone</th>
                    <th className="text-right py-3 px-4">Amount</th>
                    <th className="text-left py-3 px-4">Status</th>
                    <th className="text-left py-3 px-4">Due Date</th>
                  </tr>
                </thead>
                <tbody>
                  {campaignPayments.map(pay => {
                    const inf = getInfluencerById(pay.influencerId);
                    return (
                      <tr key={pay.id} className="border-b border-[#262626] hover:bg-violet-600/5 transition-colors">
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
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'Results' && (
          <div className="space-y-6">
            {/* Performance Metrics */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: 'Total Reach', value: '1.2M' },
                { label: 'Engagement', value: '4.8%' },
                { label: 'Impressions', value: '3.4M' },
                { label: 'CPM', value: 'SAR 147' },
              ].map((s) => (
                <div key={s.label} className="p-4 bg-[#1A1A1A] border border-[#333] rounded-xl">
                  <div className="text-[10px] text-zinc-500 uppercase tracking-wider mb-1">{s.label}</div>
                  <div className="text-2xl font-bold text-white">{s.value}</div>
                </div>
              ))}
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="p-5 bg-[#1A1A1A] border border-[#333] rounded-xl">
                <h3 className="text-sm font-semibold text-white mb-4">Reach & Engagement Over Time</h3>
                <ResponsiveContainer width="100%" height={250}>
                  <AreaChart data={mockChartData}>
                    <defs>
                      <linearGradient id="reach" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#7C3AED" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#7C3AED" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="eng" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#06B6D4" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#06B6D4" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                    <XAxis dataKey="name" stroke="#666" fontSize={11} />
                    <YAxis stroke="#666" fontSize={11} />
                    <Tooltip contentStyle={{ background: '#1A1A1A', border: '1px solid #333', borderRadius: 8 }} />
                    <Area type="monotone" dataKey="reach" stroke="#7C3AED" fill="url(#reach)" strokeWidth={2} />
                    <Area type="monotone" dataKey="engagement" stroke="#06B6D4" fill="url(#eng)" strokeWidth={2} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              <div className="p-5 bg-[#1A1A1A] border border-[#333] rounded-xl">
                <h3 className="text-sm font-semibold text-white mb-4">Platform Breakdown</h3>
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie data={mockPieData} cx="50%" cy="50%" innerRadius={60} outerRadius={90} paddingAngle={4} dataKey="value">
                      {mockPieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip contentStyle={{ background: '#1A1A1A', border: '1px solid #333', borderRadius: 8 }} />
                  </PieChart>
                </ResponsiveContainer>
                <div className="flex flex-wrap justify-center gap-3 mt-2">
                  {mockPieData.map(d => (
                    <div key={d.name} className="flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full" style={{ background: d.color }} />
                      <span className="text-xs text-zinc-400">{d.name} ({d.value}%)</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'Content' && (
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-white mb-2">Content Deliverables</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {[
                { src: '/images/content-1.jpg', inf: 'Lina Al-Rashid', status: 'Approved', platform: 'Instagram' },
                { src: '/images/content-2.jpg', inf: 'Omar Khalil', status: 'Submitted', platform: 'TikTok' },
                { src: '/images/content-3.jpg', inf: 'Amira Benali', status: 'Pending', platform: 'Instagram' },
              ].map((content, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="rounded-xl border border-[#333] bg-[#1A1A1A] overflow-hidden group hover:border-violet-600/30 transition-all"
                >
                  <div className="relative aspect-square">
                    <img src={content.src} alt="" className="w-full h-full object-cover" />
                    <div className="absolute top-2 right-2"><StatusBadge status={content.status} /></div>
                  </div>
                  <div className="p-3">
                    <p className="text-xs font-medium text-white">{content.inf}</p>
                    <div className="flex items-center justify-between mt-1">
                      <PlatformBadge platform={content.platform} showLabel={false} />
                      <button className="text-[10px] text-violet-400 hover:text-violet-300">View &rarr;</button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'Settings' && (
          <div className="max-w-2xl space-y-4">
            {[
              { label: 'Campaign Name', value: campaign.name },
              { label: 'Brand', value: campaign.brand },
              { label: 'Management Mode', value: campaign.managementMode },
              { label: 'Budget', value: formatPrice(campaign.budget) },
              { label: 'Start Date', value: campaign.startDate },
              { label: 'End Date', value: campaign.endDate },
            ].map(field => (
              <div key={field.label} className="flex items-center justify-between p-4 bg-[#1A1A1A] border border-[#333] rounded-xl">
                <span className="text-sm text-zinc-400">{field.label}</span>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-white font-medium">{field.value}</span>
                  <button className="text-zinc-600 hover:text-white"><Edit3 className="w-4 h-4" /></button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
