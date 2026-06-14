import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, ArrowRight } from 'lucide-react';
import TopBar from '@/components/layout/TopBar';
import StatusBadge from '@/components/ui/custom/StatusBadge';
import { campaigns, formatPrice, getInfluencerById } from '@/data/mockData';
import { useApp } from '@/context/AppContext';
import type { Campaign, CampaignStatus } from '@/types';

const statusFilters: CampaignStatus[] = ['Active', 'Draft', 'Completed', 'Paused'];

export default function Campaigns() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<CampaignStatus[]>([]);
  const [showCreateModal, setShowCreateModal] = useState(false);

  const toggleStatus = (s: CampaignStatus) => {
    setStatusFilter(prev => prev.includes(s) ? prev.filter(x => x !== s) : [...prev, s]);
  };

  const filtered = useMemo(() => {
    let result = [...campaigns];
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(c => c.name.toLowerCase().includes(q) || c.brand.toLowerCase().includes(q));
    }
    if (statusFilter.length > 0) result = result.filter(c => statusFilter.includes(c.status));
    return result;
  }, [searchQuery, statusFilter]);

  const stats = [
    { label: 'Active', value: campaigns.filter(c => c.status === 'Active').length, color: 'text-cyan-400', bg: 'from-cyan-600/20 to-cyan-800/10 border-cyan-600/30' },
    { label: 'Draft', value: campaigns.filter(c => c.status === 'Draft').length, color: 'text-zinc-400', bg: 'from-zinc-600/20 to-zinc-800/10 border-zinc-600/30' },
    { label: 'Completed', value: campaigns.filter(c => c.status === 'Completed').length, color: 'text-emerald-400', bg: 'from-emerald-600/20 to-emerald-800/10 border-emerald-600/30' },
    { label: 'Needs Attention', value: 2, color: 'text-yellow-400', bg: 'from-yellow-600/20 to-yellow-800/10 border-yellow-600/30' },
  ];

  return (
    <div className="min-h-screen">
      <TopBar
        title="Campaigns"
        subtitle="الحملات"
        action={{ label: 'New Campaign', onClick: () => setShowCreateModal(true) }}
      />

      <div className="px-8 py-6 space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className={`relative overflow-hidden rounded-xl border bg-gradient-to-br ${stat.bg} p-5`}
            >
              <div className={`text-3xl font-bold ${stat.color} mb-1`}>{stat.value}</div>
              <div className="text-xs text-zinc-500 uppercase tracking-wider">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Toolbar */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[240px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search campaigns..."
              className="w-full h-10 pl-10 pr-4 bg-[#1A1A1A] border border-[#333] rounded-lg text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-violet-600"
            />
          </div>
          <div className="flex items-center gap-1">
            {statusFilters.map(s => (
              <button
                key={s}
                onClick={() => toggleStatus(s)}
                className={`h-9 px-3 rounded-lg text-xs font-medium border transition-all ${statusFilter.includes(s) ? 'bg-violet-600/20 border-violet-600/40 text-violet-400' : 'border-[#333] text-zinc-500 hover:text-zinc-300'}`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Campaign List */}
        <div className="space-y-3">
          {filtered.map((campaign, i) => (
            <CampaignListCard
              key={campaign.id}
              campaign={campaign}
              index={i}
              onClick={() => navigate(`/campaigns/${campaign.id}`)}
            />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16">
            <img src="/images/campaign-empty.jpg" alt="" className="w-48 h-48 mx-auto mb-6 rounded-2xl opacity-70" />
            <h3 className="text-lg font-semibold text-white mb-2">No campaigns found</h3>
            <p className="text-sm text-zinc-500 mb-4">Create your first campaign to get started</p>
            <button onClick={() => setShowCreateModal(true)} className="h-10 px-5 bg-white text-black rounded-lg font-medium hover:bg-zinc-100 transition-colors">
              Create Campaign
            </button>
          </div>
        )}

        {/* Create Campaign Modal */}
        {showCreateModal && <CreateCampaignModal onClose={() => setShowCreateModal(false)} />}
      </div>
    </div>
  );
}

/* ─── Campaign List Card ─── */
function CampaignListCard({ campaign, index, onClick }: { campaign: Campaign; index: number; onClick: () => void }) {
  const influencerAvatars = campaign.influencerIds
    .map(id => getInfluencerById(id))
    .filter(Boolean)
    .slice(0, 4);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08 }}
      onClick={onClick}
      className="rounded-xl border border-[#333] bg-[#1A1A1A] p-5 hover:border-violet-600/30 transition-all cursor-pointer group"
    >
      <div className="flex items-start justify-between">
        {/* Left: Info */}
        <div className="flex-1 min-w-0 mr-4">
          <div className="flex items-center gap-2 mb-2">
            <StatusBadge status={campaign.status} />
            <StatusBadge status={campaign.managementMode} />
          </div>
          <h3 className="text-base font-semibold text-white group-hover:text-violet-400 transition-colors mb-1">
            {campaign.name}
          </h3>
          <p className="text-xs text-zinc-500 mb-3">For: {campaign.brand}</p>
          <div className="w-full max-w-md h-1.5 bg-[#262626] rounded-full overflow-hidden mb-2">
            <div className="h-full rounded-full gradient-brand" style={{ width: `${campaign.progress}%` }} />
          </div>
          <div className="flex items-center gap-4 text-xs text-zinc-500">
            <span>{campaign.influencerIds.length} influencers</span>
            <span>{formatPrice(campaign.budget)}</span>
            <span>{campaign.progress}% complete</span>
          </div>
        </div>

        {/* Right: Avatars + Arrow */}
        <div className="flex flex-col items-end gap-3">
          <div className="flex items-center -space-x-2">
            {influencerAvatars.map((inf, i) => (
              inf && <img key={inf.id} src={inf.avatar} alt="" className="w-8 h-8 rounded-full object-cover border-2 border-[#1A1A1A]" style={{ zIndex: 4 - i }} />
            ))}
            {campaign.influencerIds.length > 4 && (
              <span className="w-8 h-8 rounded-full bg-[#262626] border-2 border-[#1A1A1A] flex items-center justify-center text-[10px] text-zinc-400 font-medium">
                +{campaign.influencerIds.length - 4}
              </span>
            )}
          </div>
          <ArrowRight className="w-5 h-5 text-zinc-600 group-hover:text-violet-400 transition-colors" />
        </div>
      </div>
    </motion.div>
  );
}

/* ─── Create Campaign Modal ─── */
function CreateCampaignModal({ onClose }: { onClose: () => void }) {
  const { showToast } = useApp();
  const [name, setName] = useState('');
  const [brand, setBrand] = useState('');
  const [mode, setMode] = useState<'You Manage' | 'Boom Manages'>('You Manage');
  const [budget, setBudget] = useState('');

  const handleCreate = () => {
    if (!name.trim() || !brand.trim()) return;
    showToast(`Campaign "${name}" created successfully`, 'success');
    onClose();
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[100] flex items-center justify-center">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        transition={{ duration: 0.2, ease: [0.34, 1.56, 0.64, 1] }}
        className="relative w-full max-w-lg bg-[#1A1A1A] border border-[#333] rounded-xl shadow-lg overflow-hidden"
      >
        <div className="px-6 py-4 border-b border-[#333]">
          <h3 className="text-lg font-semibold text-white">Create New Campaign</h3>
          <p className="text-xs text-zinc-500 mt-1">Start a new influencer marketing campaign</p>
        </div>
        <div className="p-6 space-y-4">
          <div>
            <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-2">Campaign Name *</label>
            <input
              type="text"
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="e.g. Summer Fragrance Launch"
              className="w-full h-11 px-3 bg-[#0D0D0D] border border-[#333] rounded-lg text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-violet-600"
            />
          </div>
          <div>
            <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-2">Brand *</label>
            <input
              type="text"
              value={brand}
              onChange={e => setBrand(e.target.value)}
              placeholder="Brand name"
              className="w-full h-11 px-3 bg-[#0D0D0D] border border-[#333] rounded-lg text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-violet-600"
            />
          </div>
          <div>
            <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-2">Management Mode *</label>
            <div className="grid grid-cols-2 gap-3">
              {(['You Manage', 'Boom Manages'] as const).map(m => (
                <button
                  key={m}
                  onClick={() => setMode(m)}
                  className={`p-3 rounded-lg border text-left transition-all ${mode === m ? 'border-violet-600 bg-violet-600/10' : 'border-[#333] hover:border-[#444]'}`}
                >
                  <div className="text-sm font-medium text-white mb-1">{m}</div>
                  <div className="text-[10px] text-zinc-500">
                    {m === 'You Manage' ? 'You handle all influencer communication' : 'Boom manages everything for you'}
                  </div>
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-2">Budget (SAR)</label>
            <input
              type="number"
              value={budget}
              onChange={e => setBudget(e.target.value)}
              placeholder="500000"
              className="w-full h-11 px-3 bg-[#0D0D0D] border border-[#333] rounded-lg text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-violet-600"
            />
          </div>
        </div>
        <div className="px-6 py-4 border-t border-[#333] flex justify-end gap-3">
          <button onClick={onClose} className="h-10 px-4 text-sm text-zinc-400 hover:text-white">Cancel</button>
          <button
            onClick={handleCreate}
            disabled={!name.trim() || !brand.trim()}
            className="h-10 px-5 bg-white text-black text-sm font-medium rounded-lg hover:bg-zinc-100 transition-colors disabled:opacity-40"
          >
            Create Campaign
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
