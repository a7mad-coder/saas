import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft, BookmarkCheck, Plus, Trash2, Search,
  Users, TrendingUp, DollarSign, Grid3X3, List as ListIcon
} from 'lucide-react';
import StatusBadge from '@/components/ui/custom/StatusBadge';
import PlatformBadge from '@/components/ui/custom/PlatformBadge';
import {
  getListById, getInfluencersInList,
  getEngagementColor
} from '@/data/mockData';
import { useApp } from '@/context/AppContext';
import { formatFollowers, formatPrice } from '@/data/mockData';

export default function ListDetails() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { showToast } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');
  const [, setShowAddToCampaign] = useState(false);

  const list = getListById(id || '');
  if (!list) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-white mb-2">List not found</h2>
          <button onClick={() => navigate('/saved-lists')} className="text-violet-400 hover:text-violet-300">
            &larr; Back to Saved Lists
          </button>
        </div>
      </div>
    );
  }

  const listInfluencers = getInfluencersInList(list.id);
  const filteredInfluencers = listInfluencers.filter(i =>
    !searchQuery || i.name.toLowerCase().includes(searchQuery.toLowerCase()) || i.username.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const avgFollowers = listInfluencers.length > 0
    ? Math.round(listInfluencers.reduce((s, i) => s + i.followers, 0) / listInfluencers.length)
    : 0;
  const avgEngagement = listInfluencers.length > 0
    ? (listInfluencers.reduce((s, i) => s + i.engagement, 0) / listInfluencers.length).toFixed(1)
    : '0';
  const totalBudgetLow = listInfluencers.reduce((s, i) => s + i.estPriceLow, 0);
  const totalBudgetHigh = listInfluencers.reduce((s, i) => s + i.estPriceHigh, 0);

  const platformBreakdown = listInfluencers.reduce((acc, i) => {
    acc[i.platform] = (acc[i.platform] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="px-8 py-4 border-b border-[#333]">
        <button
          onClick={() => navigate('/saved-lists')}
          className="text-sm text-zinc-500 hover:text-white flex items-center gap-1 mb-4 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Saved Lists
        </button>

        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white mb-1">{list.name}</h1>
            <p className="text-sm text-zinc-400 mb-3">{list.description}</p>
            <div className="flex flex-wrap items-center gap-2">
              <StatusBadge status={list.status} />
              <span className="text-xs text-zinc-500">by {list.createdBy}</span>
              <span className="text-xs text-zinc-600">&middot;</span>
              <span className="text-xs text-zinc-500">Created {list.createdDate}</span>
              <span className="text-xs text-zinc-600">&middot;</span>
              <span className="text-xs text-zinc-500">Updated {list.lastUpdated}</span>
              <span className="text-xs px-2 py-0.5 bg-[#262626] rounded text-zinc-400">{list.visibility}</span>
              {list.tags.map(t => (
                <span key={t} className="text-xs px-2 py-0.5 bg-violet-600/10 text-violet-400 rounded">{t}</span>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowAddToCampaign(true)}
              className="h-10 px-4 bg-violet-600 text-white text-sm font-medium rounded-lg hover:bg-violet-700 transition-colors"
            >
              Add to Campaign
            </button>
            <button className="h-10 px-4 border border-[#333] text-zinc-300 text-sm rounded-lg hover:bg-[#262626] transition-colors flex items-center gap-2">
              <Plus className="w-4 h-4" /> Add Influencers
            </button>
          </div>
        </div>
      </div>

      <div className="px-8 py-6 space-y-6">
        {/* Summary Stats */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          {[
            { label: 'Total Influencers', value: listInfluencers.length.toString(), icon: Users, color: 'text-violet-400' },
            { label: 'Avg. Followers', value: formatFollowers(avgFollowers), icon: Users, color: 'text-zinc-300' },
            { label: 'Avg. Engagement', value: `${avgEngagement}%`, icon: TrendingUp, color: Number(avgEngagement) >= 4 ? 'text-emerald-400' : 'text-yellow-400' },
            { label: 'Est. Budget', value: `${formatPrice(totalBudgetLow)}-${formatPrice(totalBudgetHigh)}`, icon: DollarSign, color: 'text-yellow-400' },
            { label: 'Platforms', value: Object.entries(platformBreakdown).map(([p, c]) => `${p.slice(0, 2)}:${c}`).join(' '), icon: Users, color: 'text-zinc-400' },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="p-4 bg-[#1A1A1A] border border-[#333] rounded-xl"
            >
              <div className="flex items-center gap-2 mb-1">
                <stat.icon className={`w-3.5 h-3.5 ${stat.color}`} />
                <span className="text-[10px] text-zinc-500 uppercase tracking-wider">{stat.label}</span>
              </div>
              <div className={`text-lg font-bold ${stat.color}`}>{stat.value}</div>
            </motion.div>
          ))}
        </div>

        {/* Toolbar */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[200px] max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search influencers in this list..."
              className="w-full h-10 pl-9 pr-4 bg-[#1A1A1A] border border-[#333] rounded-lg text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-violet-600"
            />
          </div>
          <div className="flex items-center border border-[#333] rounded-lg overflow-hidden ml-auto">
            <button onClick={() => setViewMode('grid')} className={`h-9 px-3 ${viewMode === 'grid' ? 'bg-violet-600 text-white' : 'text-zinc-500 hover:text-zinc-300'}`}>
              <Grid3X3 className="w-4 h-4" />
            </button>
            <button onClick={() => setViewMode('table')} className={`h-9 px-3 ${viewMode === 'table' ? 'bg-violet-600 text-white' : 'text-zinc-500 hover:text-zinc-300'}`}>
              <ListIcon className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Influencers */}
        {viewMode === 'grid' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredInfluencers.map((inf, i) => (
              <motion.div
                key={inf.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="rounded-xl border border-[#333] bg-[#1A1A1A] p-4 hover:border-violet-600/30 transition-all group"
              >
                <div className="flex items-start gap-3 mb-3">
                  <img src={inf.avatar} alt="" className="w-12 h-12 rounded-full object-cover border border-[#333]" />
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-semibold text-white truncate">{inf.name}</h4>
                    <p className="text-xs text-zinc-500">{inf.username}</p>
                    <PlatformBadge platform={inf.platform} />
                  </div>
                  <button
                    onClick={() => {
                      showToast(`${inf.name} removed from list`, 'warning');
                    }}
                    className="text-zinc-600 hover:text-red-400 transition-colors opacity-0 group-hover:opacity-100"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <div className="flex items-center gap-3 text-xs text-zinc-500 mb-2">
                  <span>{formatFollowers(inf.followers)} followers</span>
                  <span className={getEngagementColor(inf.engagement)}>{inf.engagement}% eng.</span>
                </div>
                <div className="text-xs text-zinc-600 mb-3">Added to this list 3 days ago</div>
                <button
                  onClick={() => setShowAddToCampaign(true)}
                  className="w-full h-8 bg-violet-600/20 text-violet-400 text-xs font-medium rounded-lg hover:bg-violet-600/30 transition-colors flex items-center justify-center gap-1"
                >
                  <BookmarkCheck className="w-3 h-3" /> Add to Campaign
                </button>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#333] text-xs text-zinc-500 uppercase tracking-wider">
                  <th className="text-left py-3 px-4">Influencer</th>
                  <th className="text-left py-3 px-4">Platform</th>
                  <th className="text-left py-3 px-4">Country</th>
                  <th className="text-right py-3 px-4">Followers</th>
                  <th className="text-right py-3 px-4">Engagement</th>
                  <th className="text-right py-3 px-4">Est. Price</th>
                  <th className="text-left py-3 px-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredInfluencers.map(inf => (
                  <tr key={inf.id} className="border-b border-[#262626] hover:bg-violet-600/5 transition-colors">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <img src={inf.avatar} alt="" className="w-8 h-8 rounded-full object-cover" />
                        <div>
                          <div className="text-sm font-medium text-white">{inf.name}</div>
                          <div className="text-xs text-zinc-500">{inf.username}</div>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4"><PlatformBadge platform={inf.platform} /></td>
                    <td className="py-3 px-4 text-sm text-zinc-400">{inf.country}</td>
                    <td className="py-3 px-4 text-right text-sm text-white">{formatFollowers(inf.followers)}</td>
                    <td className={`py-3 px-4 text-right text-sm font-medium ${getEngagementColor(inf.engagement)}`}>{inf.engagement}%</td>
                    <td className="py-3 px-4 text-right text-sm text-zinc-300">
                      <span className="text-yellow-500 text-[10px]">~</span>{formatPrice(inf.estPriceLow)}
                    </td>
                    <td className="py-3 px-4">
                      <button
                        onClick={() => showToast(`${inf.name} removed from list`, 'warning')}
                        className="text-zinc-500 hover:text-red-400 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {filteredInfluencers.length === 0 && (
          <div className="text-center py-12">
            <img src="/images/discover-empty.jpg" alt="" className="w-32 h-32 mx-auto mb-4 rounded-xl opacity-50" />
            <h3 className="text-base font-semibold text-white mb-1">No influencers match your search</h3>
            <p className="text-sm text-zinc-500">Try adjusting your search criteria</p>
          </div>
        )}
      </div>
    </div>
  );
}
