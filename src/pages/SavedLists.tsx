import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search, MoreHorizontal, Trash2, Copy,
  Grid3X3, List as ListIcon, X, Users, MapPin
} from 'lucide-react';
import TopBar from '@/components/layout/TopBar';
import StatusBadge from '@/components/ui/custom/StatusBadge';
import PlatformBadge from '@/components/ui/custom/PlatformBadge';
import {
  savedLists, getInfluencersInList, campaigns
} from '@/data/mockData';
import { useApp } from '@/context/AppContext';
import type { SavedList, ViewMode, ListStatus } from '@/types';

const statusFilters: ListStatus[] = ['Draft', 'Ready', 'Used in Campaign', 'Needs Review'];

export default function SavedLists() {
  const navigate = useNavigate();
  const { showToast } = useApp();
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<ListStatus[]>([]);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showAddToCampaign, setShowAddToCampaign] = useState<string | null>(null);
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);

  const toggleStatusFilter = (s: ListStatus) => {
    setStatusFilter(prev => prev.includes(s) ? prev.filter(x => x !== s) : [...prev, s]);
  };

  const filteredLists = useMemo(() => {
    let result = [...savedLists];
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(l =>
        l.name.toLowerCase().includes(q) ||
        l.description.toLowerCase().includes(q) ||
        getInfluencersInList(l.id).some(i => i.name.toLowerCase().includes(q))
      );
    }
    if (statusFilter.length > 0) {
      result = result.filter(l => statusFilter.includes(l.status));
    }
    return result;
  }, [searchQuery, statusFilter]);

  const stats = [
    { label: 'Total Lists', value: savedLists.length, color: 'text-violet-400' },
    { label: 'Saved Influencers', value: new Set(savedLists.flatMap(l => l.influencerIds)).size, color: 'text-white' },
    { label: 'Ready for Campaign', value: savedLists.filter(l => l.status === 'Ready').length, color: 'text-cyan-400' },
    { label: 'Used in Campaigns', value: savedLists.filter(l => l.usedInCampaigns > 0).length, color: 'text-violet-400' },
  ];

  return (
    <div className="min-h-screen">
      <TopBar
        title="Saved Influencers & Lists"
        subtitle="القوائم والمؤثرون المحفوظون"
        action={{ label: 'Create New List', onClick: () => setShowCreateModal(true) }}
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
              className="p-5 bg-[#1A1A1A] border border-[#333] rounded-xl"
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
              placeholder="Search lists or influencers..."
              className="w-full h-10 pl-10 pr-4 bg-[#1A1A1A] border border-[#333] rounded-lg text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-violet-600"
            />
          </div>
          <div className="flex items-center gap-1">
            {statusFilters.map(s => (
              <button
                key={s}
                onClick={() => toggleStatusFilter(s)}
                className={`h-9 px-3 rounded-lg text-xs font-medium border transition-all ${statusFilter.includes(s) ? 'bg-violet-600/20 border-violet-600/40 text-violet-400' : 'border-[#333] text-zinc-500 hover:text-zinc-300'}`}
              >
                {s}
              </button>
            ))}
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

        {/* Lists */}
        <AnimatePresence mode="wait">
          {filteredLists.length === 0 ? (
            <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-16">
              <img src="/images/saved-lists-empty.jpg" alt="" className="w-48 h-48 mx-auto mb-6 rounded-2xl opacity-70" />
              <h3 className="text-lg font-semibold text-white mb-2">No lists found</h3>
              <p className="text-sm text-zinc-500 mb-4">Create your first list or adjust your filters</p>
              <button onClick={() => setShowCreateModal(true)} className="h-10 px-5 bg-white text-black rounded-lg font-medium hover:bg-zinc-100 transition-colors">
                Create New List
              </button>
            </motion.div>
          ) : viewMode === 'grid' ? (
            <motion.div key="grid" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {filteredLists.map((list, i) => (
                <ListCard
                  key={list.id}
                  list={list}
                  index={i}
                  onOpen={() => navigate(`/saved-lists/${list.id}`)}
                  onAddToCampaign={() => setShowAddToCampaign(list.id)}
                  onMenuOpen={() => setOpenMenuId(openMenuId === list.id ? null : list.id)}
                  menuOpen={openMenuId === list.id}
                  onDelete={() => showToast(`List "${list.name}" deleted`, 'warning')}
                  onDuplicate={() => showToast(`List "${list.name}" duplicated`, 'success')}
                />
              ))}
            </motion.div>
          ) : (
            <motion.div key="table" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-[#333] text-xs text-zinc-500 uppercase tracking-wider">
                    <th className="text-left py-3 px-4">List Name</th>
                    <th className="text-left py-3 px-4">Influencers</th>
                    <th className="text-left py-3 px-4">Niche</th>
                    <th className="text-left py-3 px-4">Countries</th>
                    <th className="text-left py-3 px-4">Platforms</th>
                    <th className="text-left py-3 px-4">Status</th>
                    <th className="text-left py-3 px-4">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredLists.map(list => {
                    return (
                      <tr key={list.id} className="border-b border-[#262626] hover:bg-violet-600/5 transition-colors">
                        <td className="py-3 px-4">
                          <div className="text-sm font-medium text-white">{list.name}</div>
                          <div className="text-xs text-zinc-500">{list.description.slice(0, 50)}...</div>
                        </td>
                        <td className="py-3 px-4 text-sm text-zinc-400">{list.influencerIds.length}</td>
                        <td className="py-3 px-4"><span className="text-xs px-2 py-0.5 bg-[#262626] rounded text-zinc-400">{list.niche || 'Mixed'}</span></td>
                        <td className="py-3 px-4 text-sm text-zinc-400">{list.countries.slice(0, 3).join(', ')}</td>
                        <td className="py-3 px-4">
                          <div className="flex gap-1">{list.platforms.map(p => <PlatformBadge key={p} platform={p} showLabel={false} />)}</div>
                        </td>
                        <td className="py-3 px-4"><StatusBadge status={list.status} /></td>
                        <td className="py-3 px-4">
                          <button onClick={() => setShowAddToCampaign(list.id)} className="text-xs text-violet-400 hover:text-violet-300 font-medium mr-3">
                            Add to Campaign
                          </button>
                          <button onClick={() => navigate(`/saved-lists/${list.id}`)} className="text-xs text-zinc-500 hover:text-white">
                            Open
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Create List Modal */}
        <AnimatePresence>
          {showCreateModal && <CreateListModal onClose={() => setShowCreateModal(false)} />}
        </AnimatePresence>

        {/* Add to Campaign Modal */}
        <AnimatePresence>
          {showAddToCampaign && (
            <AddToCampaignModal
              listId={showAddToCampaign}
              onClose={() => setShowAddToCampaign(null)}
            />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ─── List Card ─── */
function ListCard({ list, index, onOpen, onAddToCampaign, onMenuOpen, menuOpen, onDelete, onDuplicate }: {
  list: SavedList; index: number; onOpen: () => void; onAddToCampaign: () => void;
  onMenuOpen: () => void; menuOpen: boolean; onDelete: () => void; onDuplicate: () => void;
}) {
  const listInfluencers = getInfluencersInList(list.id);
  const avatars = listInfluencers.slice(0, 4);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08 }}
      className="rounded-xl border border-[#333] bg-[#1A1A1A] p-5 hover:border-violet-600/30 hover:-translate-y-0.5 hover:shadow-md transition-all group"
    >
      {/* Top Row: Avatars + Status + Menu */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center -space-x-2">
          {avatars.length > 0 ? avatars.map((inf, i) => (
            <img key={inf.id} src={inf.avatar} alt="" className="w-9 h-9 rounded-full object-cover border-2 border-[#1A1A1A]" style={{ zIndex: 4 - i }} />
          )) : (
            <div className="w-9 h-9 rounded-full border-2 border-dashed border-[#333] flex items-center justify-center">
              <Users className="w-4 h-4 text-zinc-600" />
            </div>
          )}
          {listInfluencers.length > 4 && (
            <span className="w-9 h-9 rounded-full bg-[#262626] border-2 border-[#1A1A1A] flex items-center justify-center text-[10px] text-zinc-400 font-medium">
              +{listInfluencers.length - 4}
            </span>
          )}
        </div>
        <div className="flex items-center gap-2">
          <StatusBadge status={list.status} />
          <div className="relative">
            <button onClick={onMenuOpen} className="w-8 h-8 rounded-lg flex items-center justify-center text-zinc-500 hover:bg-[#262626] hover:text-white transition-colors">
              <MoreHorizontal className="w-4 h-4" />
            </button>
            {menuOpen && (
              <>
                <div className="fixed inset-0 z-30" onClick={onMenuOpen} />
                <div className="absolute right-0 top-full mt-1 w-40 bg-[#1A1A1A] border border-[#333] rounded-lg shadow-lg z-40 py-1">
                  <button onClick={onDuplicate} className="w-full px-3 py-2 text-sm text-zinc-300 hover:bg-[#262626] flex items-center gap-2">
                    <Copy className="w-4 h-4" /> Duplicate
                  </button>
                  <button onClick={onDelete} className="w-full px-3 py-2 text-sm text-red-400 hover:bg-red-600/10 flex items-center gap-2">
                    <Trash2 className="w-4 h-4" /> Delete
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Name + Description */}
      <h3 className="text-base font-semibold text-white mb-1 truncate group-hover:text-violet-400 transition-colors cursor-pointer" onClick={onOpen}>
        {list.name}
      </h3>
      <p className="text-xs text-zinc-500 mb-3 line-clamp-2">{list.description}</p>

      {/* Meta */}
      <div className="flex items-center gap-3 text-xs text-zinc-500 mb-3">
        <span className="flex items-center gap-1"><Users className="w-3 h-3" /> {list.influencerIds.length} influencers</span>
        <span>Updated {list.lastUpdated}</span>
      </div>

      {/* Stats Row */}
      <div className="flex flex-wrap items-center gap-2 mb-4">
        {list.niche && <span className="text-[10px] px-2 py-0.5 bg-[#262626] rounded text-zinc-400">{list.niche}</span>}
        {list.countries.slice(0, 3).map(c => (
          <span key={c} className="flex items-center gap-1 text-[10px] text-zinc-500"><MapPin className="w-2.5 h-2.5" />{c}</span>
        ))}
        <div className="flex gap-1 ml-auto">
          {list.platforms.map(p => <PlatformBadge key={p} platform={p} showLabel={false} />)}
        </div>
      </div>

      {/* Used in campaigns */}
      {list.usedInCampaigns > 0 && (
        <div className="text-xs text-violet-400 mb-3 flex items-center gap-1">
          <span className="w-1.5 h-1.5 bg-violet-500 rounded-full" />
          Used in {list.usedInCampaigns} campaign(s)
        </div>
      )}

      {/* Actions */}
      <div className="flex gap-2">
        <button
          onClick={onAddToCampaign}
          className="flex-1 h-9 bg-violet-600 text-white text-xs font-medium rounded-lg hover:bg-violet-700 transition-colors flex items-center justify-center gap-1"
        >
          Add to Campaign
        </button>
        <button
          onClick={onOpen}
          className="h-9 px-3 border border-[#333] text-zinc-400 text-xs rounded-lg hover:bg-[#262626] transition-colors"
        >
          Open
        </button>
      </div>
    </motion.div>
  );
}

/* ─── Create List Modal ─── */
function CreateListModal({ onClose }: { onClose: () => void }) {
  const { showToast } = useApp();
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  const handleCreate = () => {
    if (!name.trim()) return;
    showToast(`List "${name}" created successfully`, 'success');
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
        <div className="px-6 py-4 border-b border-[#333] flex items-center justify-between">
          <h3 className="text-lg font-semibold text-white">Create New List</h3>
          <button onClick={onClose} className="text-zinc-500 hover:text-white"><X className="w-5 h-5" /></button>
        </div>
        <div className="p-6 space-y-4">
          <div>
            <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-2">List Name *</label>
            <input
              type="text"
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="e.g. Perfume Campaign Shortlist"
              className="w-full h-11 px-3 bg-[#0D0D0D] border border-[#333] rounded-lg text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-violet-600"
            />
            <div className="text-right text-[10px] text-zinc-600 mt-1">{name.length}/100</div>
          </div>
          <div>
            <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-2">Description</label>
            <textarea
              value={description}
              onChange={e => setDescription(e.target.value)}
              placeholder="Describe the purpose of this list..."
              rows={3}
              className="w-full px-3 py-2 bg-[#0D0D0D] border border-[#333] rounded-lg text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-violet-600 resize-none"
            />
            <div className="text-right text-[10px] text-zinc-600 mt-1">{description.length}/500</div>
          </div>
        </div>
        <div className="px-6 py-4 border-t border-[#333] flex items-center justify-end gap-3">
          <button onClick={onClose} className="h-10 px-4 text-sm text-zinc-400 hover:text-white transition-colors">Cancel</button>
          <button
            onClick={handleCreate}
            disabled={!name.trim()}
            className="h-10 px-5 bg-white text-black text-sm font-medium rounded-lg hover:bg-zinc-100 transition-colors disabled:opacity-40"
          >
            Create List
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ─── Add to Campaign Modal ─── */
function AddToCampaignModal({ listId, onClose }: { listId: string; onClose: () => void }) {
  const list = savedLists.find(l => l.id === listId);
  const { showToast } = useApp();
  const [step, setStep] = useState(1);
  const [selectedCampaign, setSelectedCampaign] = useState('');
  const [newCampaignName, setNewCampaignName] = useState('');
  const [addStatus, setAddStatus] = useState<'Draft' | 'Shortlisted' | 'Ready to Invite'>('Draft');
  const [excludeDuplicates, setExcludeDuplicates] = useState(true);

  if (!list) return null;
  const listInfluencers = getInfluencersInList(listId);

  const handleSubmit = () => {
    showToast(`${listInfluencers.length} influencers added to ${selectedCampaign === 'new' ? newCampaignName : campaigns.find(c => c.id === selectedCampaign)?.name || 'campaign'}`, 'success');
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
        className="relative w-full max-w-xl bg-[#1A1A1A] border border-[#333] rounded-xl shadow-lg overflow-hidden"
      >
        <div className="px-6 py-4 border-b border-[#333] flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-white">Add to Campaign</h3>
            <p className="text-xs text-zinc-500">Adding {listInfluencers.length} influencers from &quot;{list.name}&quot;</p>
          </div>
          <button onClick={onClose} className="text-zinc-500 hover:text-white"><X className="w-5 h-5" /></button>
        </div>

        {step === 1 ? (
          <div className="p-6 space-y-4">
            <div>
              <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-2">Select Campaign *</label>
              <select
                value={selectedCampaign}
                onChange={e => setSelectedCampaign(e.target.value)}
                className="w-full h-11 px-3 bg-[#0D0D0D] border border-[#333] rounded-lg text-sm text-white focus:outline-none focus:border-violet-600"
              >
                <option value="">Choose a campaign...</option>
                {campaigns.filter(c => c.status === 'Active' || c.status === 'Draft').map(c => (
                  <option key={c.id} value={c.id}>{c.name} ({c.brand})</option>
                ))}
                <option value="new">+ Create new campaign</option>
              </select>
            </div>

            {selectedCampaign === 'new' && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} className="space-y-3">
                <input
                  type="text"
                  value={newCampaignName}
                  onChange={e => setNewCampaignName(e.target.value)}
                  placeholder="Campaign name"
                  className="w-full h-11 px-3 bg-[#0D0D0D] border border-[#333] rounded-lg text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-violet-600"
                />
              </motion.div>
            )}

            <div className="flex items-center gap-3 pt-2">
              {listInfluencers.slice(0, 5).map(inf => (
                <img key={inf.id} src={inf.avatar} alt="" className="w-10 h-10 rounded-full object-cover border border-[#333]" />
              ))}
              {listInfluencers.length > 5 && (
                <span className="text-xs text-zinc-500">+{listInfluencers.length - 5} more</span>
              )}
            </div>

            <div className="flex justify-end gap-3 pt-4">
              <button onClick={onClose} className="h-10 px-4 text-sm text-zinc-400 hover:text-white">Cancel</button>
              <button
                onClick={() => setStep(2)}
                disabled={!selectedCampaign || (selectedCampaign === 'new' && !newCampaignName)}
                className="h-10 px-5 bg-white text-black text-sm font-medium rounded-lg hover:bg-zinc-100 transition-colors disabled:opacity-40"
              >
                Next &rarr;
              </button>
            </div>
          </div>
        ) : (
          <div className="p-6 space-y-4">
            <div>
              <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-2">Add As Status *</label>
              <div className="space-y-2">
                {(['Draft', 'Shortlisted', 'Ready to Invite'] as const).map(status => (
                  <button
                    key={status}
                    onClick={() => setAddStatus(status)}
                    className={`w-full p-3 rounded-lg border text-left transition-all ${addStatus === status ? 'border-violet-600 bg-violet-600/10' : 'border-[#333] hover:border-[#444]'}`}
                  >
                    <div className="flex items-center gap-2">
                      <span className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${addStatus === status ? 'border-violet-500' : 'border-[#444]'}`}>
                        {addStatus === status && <span className="w-2 h-2 bg-violet-500 rounded-full" />}
                      </span>
                      <span className="text-sm font-medium text-white">{status}</span>
                    </div>
                    <p className="text-xs text-zinc-500 mt-1 ml-6">
                      {status === 'Draft' ? 'Just added, no action yet' : status === 'Shortlisted' ? 'Considered, not confirmed' : 'Send brief soon'}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-3 py-2">
              <input
                type="checkbox"
                checked={excludeDuplicates}
                onChange={e => setExcludeDuplicates(e.target.checked)}
                className="rounded border-[#444]"
              />
              <span className="text-sm text-zinc-300">Skip influencers already in this campaign</span>
            </div>

            <div className="flex justify-end gap-3 pt-4">
              <button onClick={() => setStep(1)} className="h-10 px-4 text-sm text-zinc-400 hover:text-white">&larr; Back</button>
              <button
                onClick={handleSubmit}
                className="h-10 px-5 bg-white text-black text-sm font-medium rounded-lg hover:bg-zinc-100 transition-colors"
              >
                Add {listInfluencers.length} Influencers
              </button>
            </div>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}
