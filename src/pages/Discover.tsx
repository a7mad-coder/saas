import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search, Sparkles, SlidersHorizontal, Grid3X3, Table2, Bookmark,
  BookmarkCheck, Plus, ChevronDown, X, Check, Loader2, Filter
} from 'lucide-react';
import TopBar from '@/components/layout/TopBar';
import PlatformBadge from '@/components/ui/custom/PlatformBadge';
import FilterChip from '@/components/ui/custom/FilterChip';
import {
  influencers, formatFollowers, formatPrice, getEngagementColor,
  getPlatformColor, savedLists
} from '@/data/mockData';
import { useApp } from '@/context/AppContext';
import type { Influencer, SortOption, Niche, Country, Platform } from '@/types';

const niches: Niche[] = ['Beauty', 'Fashion', 'Fragrance', 'Food', 'Lifestyle', 'Travel', 'Tech', 'Fitness', 'Gaming', 'Parenting', 'Other'];
const countries: Country[] = ['Saudi Arabia', 'UAE', 'Kuwait', 'Bahrain', 'Qatar', 'Oman', 'Egypt', 'Jordan', 'Lebanon', 'Morocco', 'Other GCC'];
const platforms: Platform[] = ['Instagram', 'TikTok', 'Snapchat', 'YouTube', 'Twitter'];

export default function Discover() {
  const navigate = useNavigate();
  const { viewMode, setViewMode, sortBy, setSortBy, showToast } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [aiQuery, setAiQuery] = useState('');
  const [isAiSearching, setIsAiSearching] = useState(false);
  const [selectedNiches, setSelectedNiches] = useState<Niche[]>([]);
  const [selectedCountries, setSelectedCountries] = useState<Country[]>([]);
  const [selectedPlatforms, setSelectedPlatforms] = useState<Platform[]>([]);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [selectedInfluencers, setSelectedInfluencers] = useState<Set<string>>(new Set());
  const [showAddToList, setShowAddToList] = useState(false);
  const [addToListTarget, setAddToListTarget] = useState<string[]>([]);
  const [showQuickView, setShowQuickView] = useState<Influencer | null>(null);
  const [savedIds, setSavedIds] = useState<Set<string>>(new Set(influencers.filter(i => i.isSaved).map(i => i.id)));

  const toggleNiche = (n: any) => setSelectedNiches(prev => prev.includes(n) ? prev.filter(x => x !== n) : [...prev, n]);
  const toggleCountry = (c: any) => setSelectedCountries(prev => prev.includes(c) ? prev.filter(x => x !== c) : [...prev, c]);
  const togglePlatform = (p: any) => setSelectedPlatforms(prev => prev.includes(p) ? prev.filter(x => x !== p) : [...prev, p]);
  const toggleSize = (s: string) => setSelectedSizes(prev => prev.includes(s) ? prev.filter(x => x !== s) : [...prev, s]);

  const clearAllFilters = () => {
    setSearchQuery('');
    setSelectedNiches([]);
    setSelectedCountries([]);
    setSelectedPlatforms([]);
    setSelectedSizes([]);
  };

  const hasFilters = selectedNiches.length > 0 || selectedCountries.length > 0 || selectedPlatforms.length > 0 || selectedSizes.length > 0 || searchQuery.length > 0;

  const filteredInfluencers = useMemo(() => {
    let result = [...influencers];
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(i => i.name.toLowerCase().includes(q) || i.username.toLowerCase().includes(q) || i.niche.toLowerCase().includes(q));
    }
    if (selectedNiches.length > 0) result = result.filter(i => selectedNiches.includes(i.niche));
    if (selectedCountries.length > 0) result = result.filter(i => selectedCountries.includes(i.country));
    if (selectedPlatforms.length > 0) result = result.filter(i => selectedPlatforms.includes(i.platform));
    if (selectedSizes.length > 0) {
      result = result.filter(i => {
        const f = i.followers;
        return selectedSizes.some(s => {
          if (s === 'Nano') return f < 10000;
          if (s === 'Micro') return f >= 10000 && f < 100000;
          if (s === 'Mid') return f >= 100000 && f < 500000;
          if (s === 'Macro') return f >= 500000 && f < 1000000;
          if (s === 'Mega') return f >= 1000000;
          return false;
        });
      });
    }
    // Sort
    if (sortBy === 'Followers High') result.sort((a, b) => b.followers - a.followers);
    if (sortBy === 'Followers Low') result.sort((a, b) => a.followers - b.followers);
    if (sortBy === 'Engagement High') result.sort((a, b) => b.engagement - a.engagement);
    if (sortBy === 'Price Low') result.sort((a, b) => a.estPriceLow - b.estPriceLow);
    return result;
  }, [searchQuery, selectedNiches, selectedCountries, selectedPlatforms, selectedSizes, sortBy]);

  const toggleSelect = (id: string) => {
    setSelectedInfluencers(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id); else next.add(id);
      return next;
    });
  };

  const toggleSave = (id: string) => {
    setSavedIds(prev => {
      const next = new Set(prev);
      if (next.has(id)) { next.delete(id); showToast('Influencer removed from saved', 'info'); }
      else { next.add(id); showToast('Influencer saved', 'success'); }
      return next;
    });
  };

  const handleAddToList = (ids: string[]) => {
    setAddToListTarget(ids);
    setShowAddToList(true);
  };

  const handleAiSearch = () => {
    if (!aiQuery.trim()) return;
    setIsAiSearching(true);
    setTimeout(() => {
      setIsAiSearching(false);
      showToast(`AI found ${filteredInfluencers.length} matching influencers`, 'success');
    }, 1500);
  };

  const activeFilterChips = useMemo(() => {
    const chips: { label: string; onRemove: () => void }[] = [];
    selectedNiches.forEach(n => chips.push({ label: n, onRemove: () => toggleNiche(n) }));
    selectedCountries.forEach(c => chips.push({ label: c, onRemove: () => toggleCountry(c) }));
    selectedPlatforms.forEach(p => chips.push({ label: p, onRemove: () => togglePlatform(p) }));
    selectedSizes.forEach(s => chips.push({ label: s, onRemove: () => toggleSize(s) }));
    return chips;
  }, [selectedNiches, selectedCountries, selectedPlatforms, selectedSizes]);

  return (
    <div className="min-h-screen">
      <TopBar
        title="Discover Influencers"
        subtitle="اكتشاف المؤثرين"
        action={{ label: 'Saved Lists', onClick: () => navigate('/saved-lists') }}
      />

      <div className="px-8 py-6 space-y-6">
        {/* AI Search */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-xl border border-violet-600/30 bg-[#1A1A1A] p-4"
        >
          <div className="flex items-center gap-3">
            <div className="relative flex-1">
              <Sparkles className={`absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 ${isAiSearching ? 'text-violet-400 animation-pulse-glow' : 'text-violet-500'}`} />
              <input
                type="text"
                value={aiQuery}
                onChange={e => setAiQuery(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleAiSearch()}
                placeholder="Describe the influencer you're looking for... (e.g., 'Beauty influencer in Saudi Arabia with 100K+ followers')"
                className="w-full h-12 pl-11 pr-4 bg-transparent text-white placeholder-zinc-600 text-base focus:outline-none"
              />
            </div>
            <button
              onClick={handleAiSearch}
              disabled={isAiSearching || !aiQuery.trim()}
              className="h-12 px-5 bg-violet-600 text-white rounded-lg font-medium hover:bg-violet-700 transition-all disabled:opacity-40 flex items-center gap-2 flex-shrink-0 shadow-glow-purple"
            >
              {isAiSearching ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
              Search with AI
            </button>
          </div>
          <div className="flex flex-wrap gap-2 mt-3 pl-11">
            {['Fitness influencers in UAE', 'Micro beauty creators with 5%+ engagement', 'Gaming TikTokers in Kuwait'].map(s => (
              <button key={s} onClick={() => { setAiQuery(s); }} className="text-xs text-zinc-500 bg-[#262626] hover:bg-[#333] px-2.5 py-1 rounded-md transition-colors">
                Try: "{s}"
              </button>
            ))}
          </div>
        </motion.div>

        {/* Basic Filters */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[240px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search by name, username, or keyword..."
              className="w-full h-11 pl-10 pr-10 bg-[#1A1A1A] border border-[#333] rounded-lg text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-violet-600 focus:ring-1 focus:ring-violet-600/20 transition-all"
            />
            {searchQuery && (
              <button onClick={() => setSearchQuery('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
          <MultiSelectDropdown label="Niche" values={selectedNiches} options={niches} onToggle={toggleNiche} />
          <MultiSelectDropdown label="Country" values={selectedCountries} options={countries} onToggle={toggleCountry} />
          <MultiSelectDropdown label="Platform" values={selectedPlatforms.map(String)} options={platforms.map(String)} onToggle={(v: string) => togglePlatform(v as Platform)} />
          <button
            onClick={() => setShowAdvanced(!showAdvanced)}
            className={`h-11 px-3 border rounded-lg text-sm font-medium flex items-center gap-2 transition-all ${showAdvanced ? 'border-violet-600 text-violet-400 bg-violet-600/10' : 'border-[#333] text-zinc-400 hover:text-white hover:border-[#444]'}`}
          >
            <SlidersHorizontal className="w-4 h-4" />
            Advanced
            {showAdvanced && <span className="w-1.5 h-1.5 bg-violet-500 rounded-full" />}
          </button>
          {hasFilters && (
            <button onClick={clearAllFilters} className="h-11 px-3 text-sm text-red-400 hover:text-red-300 transition-colors">
              Clear All
            </button>
          )}
        </div>

        {/* Active Filter Chips */}
        <AnimatePresence>
          {activeFilterChips.length > 0 && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="flex flex-wrap gap-2"
            >
              {activeFilterChips.map((chip, i) => (
                <FilterChip key={`${chip.label}-${i}`} label={chip.label} onRemove={chip.onRemove} />
              ))}
              <button onClick={clearAllFilters} className="inline-flex items-center gap-1 px-2.5 py-1 bg-red-600/10 border border-red-600/30 rounded-md text-xs font-medium text-red-400 hover:bg-red-600/20 transition-colors">
                Clear All <X className="w-3 h-3" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Results Toolbar */}
        <div className="flex items-center justify-between">
          <div className="text-sm text-zinc-400">
            <span className="text-white font-semibold">{filteredInfluencers.length}</span> influencers found
          </div>
          <div className="flex items-center gap-3">
            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value as SortOption)}
              className="h-9 px-3 bg-[#1A1A1A] border border-[#333] rounded-lg text-sm text-zinc-300 focus:outline-none focus:border-violet-600"
            >
              <option value="Best Match">Best Match</option>
              <option value="Followers High">Followers &darr;</option>
              <option value="Followers Low">Followers &uarr;</option>
              <option value="Engagement High">Engagement &darr;</option>
              <option value="Price Low">Price &uarr;</option>
            </select>
            <div className="flex items-center border border-[#333] rounded-lg overflow-hidden">
              <button onClick={() => setViewMode('grid')} className={`h-9 px-3 ${viewMode === 'grid' ? 'bg-violet-600 text-white' : 'text-zinc-500 hover:text-zinc-300'}`}>
                <Grid3X3 className="w-4 h-4" />
              </button>
              <button onClick={() => setViewMode('table')} className={`h-9 px-3 ${viewMode === 'table' ? 'bg-violet-600 text-white' : 'text-zinc-500 hover:text-zinc-300'}`}>
                <Table2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Results */}
        <AnimatePresence mode="wait">
          {filteredInfluencers.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16"
            >
              <img src="/images/discover-empty.jpg" alt="" className="w-48 h-48 mx-auto mb-6 rounded-2xl opacity-70" />
              <h3 className="text-lg font-semibold text-white mb-2">No influencers match your filters</h3>
              <p className="text-sm text-zinc-500 mb-4">Try adjusting your search criteria or clearing some filters</p>
              <button onClick={clearAllFilters} className="h-10 px-5 bg-violet-600 text-white rounded-lg font-medium hover:bg-violet-700 transition-colors">
                Clear All Filters
              </button>
            </motion.div>
          ) : viewMode === 'grid' ? (
            <motion.div
              key="grid"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
            >
              {filteredInfluencers.map((inf, i) => (
                <InfluencerCard
                  key={inf.id}
                  influencer={inf}
                  index={i}
                  isSelected={selectedInfluencers.has(inf.id)}
                  isSaved={savedIds.has(inf.id)}
                  onSelect={() => toggleSelect(inf.id)}
                  onSave={() => toggleSave(inf.id)}
                  onAddToList={() => handleAddToList([inf.id])}
                  onQuickView={() => setShowQuickView(inf)}
                />
              ))}
            </motion.div>
          ) : (
            <motion.div key="table" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-[#333] text-xs text-zinc-500 uppercase tracking-wider">
                    <th className="text-left py-3 px-4 w-10"><input type="checkbox" className="rounded border-[#444]" /></th>
                    <th className="text-left py-3 px-4">Influencer</th>
                    <th className="text-left py-3 px-4">Platform</th>
                    <th className="text-left py-3 px-4">Country</th>
                    <th className="text-left py-3 px-4">Niche</th>
                    <th className="text-right py-3 px-4">Followers</th>
                    <th className="text-right py-3 px-4">Engagement</th>
                    <th className="text-right py-3 px-4">Est. Price</th>
                    <th className="text-left py-3 px-4">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredInfluencers.map((inf, i) => (
                    <motion.tr
                      key={inf.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: i * 0.03 }}
                      className="border-b border-[#262626] hover:bg-violet-600/5 transition-colors"
                    >
                      <td className="py-3 px-4">
                        <input
                          type="checkbox"
                          checked={selectedInfluencers.has(inf.id)}
                          onChange={() => toggleSelect(inf.id)}
                          className="rounded border-[#444]"
                        />
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-3">
                          <img src={inf.avatar} alt="" className="w-9 h-9 rounded-full object-cover border border-[#333]" />
                          <div>
                            <div className="text-sm font-medium text-white">{inf.name}</div>
                            <div className="text-xs text-zinc-500">{inf.username}</div>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-4"><PlatformBadge platform={inf.platform} /></td>
                      <td className="py-3 px-4 text-sm text-zinc-400">{inf.country}</td>
                      <td className="py-3 px-4"><span className="text-xs px-2 py-0.5 bg-[#262626] rounded text-zinc-400">{inf.niche}</span></td>
                      <td className="py-3 px-4 text-right text-sm font-medium text-white">{formatFollowers(inf.followers)}</td>
                      <td className={`py-3 px-4 text-right text-sm font-medium ${getEngagementColor(inf.engagement)}`}>{inf.engagement}%</td>
                      <td className="py-3 px-4 text-right text-sm text-zinc-300">
                        <span className="text-yellow-500 text-[10px] mr-1">~</span>
                        {formatPrice(inf.estPriceLow)}
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <button onClick={() => toggleSave(inf.id)} className="text-zinc-500 hover:text-violet-400 transition-colors">
                            {savedIds.has(inf.id) ? <BookmarkCheck className="w-4 h-4 text-violet-400" /> : <Bookmark className="w-4 h-4" />}
                          </button>
                          <button onClick={() => handleAddToList([inf.id])} className="text-xs text-violet-400 hover:text-violet-300 font-medium">
                            + List
                          </button>
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bulk Actions Bar */}
        <AnimatePresence>
          {selectedInfluencers.size > 0 && (
            <motion.div
              initial={{ y: 100 }}
              animate={{ y: 0 }}
              exit={{ y: 100 }}
              transition={{ duration: 0.3, ease: [0.34, 1.56, 0.64, 1] }}
              className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-[#1A1A1A] border border-[#333] rounded-xl shadow-lg px-6 py-4 flex items-center gap-4 z-50"
              style={{ marginLeft: 120 }}
            >
              <span className="text-sm font-bold text-white whitespace-nowrap">
                {selectedInfluencers.size} selected
              </span>
              <button onClick={() => setSelectedInfluencers(new Set())} className="text-xs text-zinc-500 hover:text-white whitespace-nowrap">
                Clear
              </button>
              <div className="w-px h-6 bg-[#333]" />
              <button
                onClick={() => handleAddToList(Array.from(selectedInfluencers))}
                className="h-9 px-4 bg-white text-black text-sm font-medium rounded-lg hover:bg-zinc-100 transition-colors whitespace-nowrap"
              >
                Add to List &rarr;
              </button>
              <button
                onClick={() => {
                  selectedInfluencers.forEach(id => toggleSave(id));
                }}
                className="h-9 px-4 border border-[#333] text-white text-sm font-medium rounded-lg hover:bg-[#262626] transition-colors whitespace-nowrap"
              >
                Save All
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Add to List Modal */}
        <AnimatePresence>
          {showAddToList && (
            <AddToListModal
              influencerIds={addToListTarget}
              onClose={() => setShowAddToList(false)}
            />
          )}
        </AnimatePresence>

        {/* Quick View Drawer */}
        <AnimatePresence>
          {showQuickView && (
            <QuickViewDrawer
              influencer={showQuickView}
              isSaved={savedIds.has(showQuickView.id)}
              onSave={() => toggleSave(showQuickView.id)}
              onAddToList={() => handleAddToList([showQuickView.id])}
              onClose={() => setShowQuickView(null)}
            />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ─── Influencer Card ─── */
function InfluencerCard({ influencer: inf, index, isSelected, isSaved, onSelect, onSave, onAddToList, onQuickView }: {
  influencer: Influencer; index: number; isSelected: boolean; isSaved: boolean;
  onSelect: () => void; onSave: () => void; onAddToList: () => void; onQuickView: () => void;
}) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      onClick={onSelect}
      className={`relative rounded-xl border bg-[#1A1A1A] overflow-hidden cursor-pointer transition-all duration-150 hover:-translate-y-0.5 hover:shadow-lg group ${
        isSelected ? 'border-violet-500 ring-1 ring-violet-500/30' : 'border-[#333] hover:border-violet-600/30'
      }`}
    >
      {/* Platform Strip */}
      <div className={`h-2 ${getPlatformColor(inf.platform)}`} />

      <div className="p-4">
        {/* Profile */}
        <div className="flex items-start gap-3 mb-3">
          <img src={inf.avatar} alt="" className="w-14 h-14 rounded-full object-cover border-2 border-[#333] flex-shrink-0" />
          <div className="flex-1 min-w-0">
            <h3 className="text-sm font-semibold text-white truncate">{inf.name}</h3>
            <p className="text-xs text-zinc-500">{inf.username}</p>
            <PlatformBadge platform={inf.platform} />
          </div>
          <div className="flex items-center gap-1">
            <button
              onClick={e => { e.stopPropagation(); onSave(); }}
              className="text-zinc-500 hover:text-violet-400 transition-colors"
            >
              {isSaved ? <BookmarkCheck className="w-5 h-5 text-violet-400" /> : <Bookmark className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Location + Niche */}
        <div className="flex items-center gap-2 mb-3 text-xs">
          <span className="text-zinc-400">{inf.country}</span>
          <span className="text-zinc-700">&middot;</span>
          <span className="px-2 py-0.5 bg-[#262626] rounded text-zinc-400">{inf.niche}</span>
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-3 gap-2 mb-3">
          <div className="text-center">
            <div className="text-base font-bold text-white">{formatFollowers(inf.followers)}</div>
            <div className="text-[10px] text-zinc-500 uppercase">Followers</div>
          </div>
          <div className="text-center">
            <div className={`text-base font-bold ${getEngagementColor(inf.engagement)}`}>{inf.engagement}%</div>
            <div className="text-[10px] text-zinc-500 uppercase">Engagement</div>
          </div>
          <div className="text-center">
            <div className="text-base font-bold text-white">
              <span className="text-yellow-500 text-xs">~</span>
              {formatPrice(inf.estPriceLow)}
            </div>
            <div className="text-[10px] text-zinc-500 uppercase">Est. Price</div>
          </div>
        </div>

        {/* Audience Tag */}
        {inf.audienceTopCountry && (
          <div className="mb-3 px-2 py-1 bg-cyan-950/50 border border-cyan-800/30 rounded text-[10px] text-cyan-400">
            Top audience: {inf.audienceTopCountry} {inf.audienceTopPercentage}%
          </div>
        )}

        {/* Tags */}
        <div className="flex flex-wrap gap-1 mb-3">
          {inf.tags.slice(0, 3).map(t => (
            <span key={t} className="text-[10px] px-1.5 py-0.5 bg-[#262626] rounded text-zinc-500">{t}</span>
          ))}
          {inf.tags.length > 3 && <span className="text-[10px] text-zinc-600">+{inf.tags.length - 3}</span>}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={e => { e.stopPropagation(); onAddToList(); }}
            className="flex-1 h-8 bg-violet-600 text-white text-xs font-medium rounded-lg hover:bg-violet-700 transition-colors flex items-center justify-center gap-1"
          >
            <Plus className="w-3 h-3" /> Add to List
          </button>
          <button
            onClick={e => { e.stopPropagation(); onQuickView(); }}
            className="h-8 px-3 border border-[#333] text-zinc-400 text-xs rounded-lg hover:bg-[#262626] transition-colors"
          >
            View
          </button>
        </div>
      </div>
    </motion.div>
  );
}

/* ─── MultiSelect Dropdown ─── */
function MultiSelectDropdown({ label, values, options, onToggle }: {
  label: string; values: string[]; options: string[]; onToggle: (v: any) => void;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="h-11 px-3 border border-[#333] rounded-lg text-sm text-zinc-400 hover:text-white hover:border-[#444] transition-all flex items-center gap-2 min-w-[120px]"
      >
        <Filter className="w-4 h-4" />
        {values.length > 0 ? `${label} (${values.length})` : label}
        <ChevronDown className="w-3 h-3 ml-auto" />
      </button>
      {open && (
        <>
          <div className="fixed inset-0 z-30" onClick={() => setOpen(false)} />
          <div className="absolute top-full mt-1 left-0 w-48 bg-[#1A1A1A] border border-[#333] rounded-lg shadow-lg z-40 py-1 max-h-64 overflow-y-auto">
            {options.map(opt => (
              <button
                key={opt}
                onClick={() => onToggle(opt)}
                className="w-full px-3 py-2 text-sm text-zinc-300 hover:bg-[#262626] flex items-center gap-2 transition-colors"
              >
                <span className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${values.includes(opt) ? 'bg-violet-600 border-violet-600' : 'border-[#444]'}`}>
                  {values.includes(opt) && <Check className="w-3 h-3 text-white" />}
                </span>
                {opt}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

/* ─── Add to List Modal ─── */
function AddToListModal({ influencerIds, onClose }: { influencerIds: string[]; onClose: () => void }) {
  const { showToast } = useApp();
  const [selectedList, setSelectedList] = useState('');
  const [newListName, setNewListName] = useState('');
  const [showNewList, setShowNewList] = useState(false);
  const [notes, setNotes] = useState('');

  const handleSubmit = () => {
    showToast(`${influencerIds.length} influencer(s) added to ${showNewList ? newListName : savedLists.find(l => l.id === selectedList)?.name || 'list'}`, 'success');
    onClose();
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center"
    >
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        transition={{ duration: 0.2, ease: [0.34, 1.56, 0.64, 1] }}
        className="relative w-full max-w-md bg-[#1A1A1A] border border-[#333] rounded-xl shadow-lg overflow-hidden"
      >
        <div className="px-6 py-4 border-b border-[#333] flex items-center justify-between">
          <h3 className="text-lg font-semibold text-white">Add to List</h3>
          <button onClick={onClose} className="text-zinc-500 hover:text-white"><X className="w-5 h-5" /></button>
        </div>
        <div className="p-6 space-y-4">
          <div className="text-sm text-zinc-400">
            Adding <span className="text-white font-semibold">{influencerIds.length}</span> influencer(s)
          </div>

          <div>
            <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-2">Select List</label>
            <select
              value={selectedList}
              onChange={e => { setSelectedList(e.target.value); setShowNewList(false); }}
              className="w-full h-11 px-3 bg-[#0D0D0D] border border-[#333] rounded-lg text-sm text-white focus:outline-none focus:border-violet-600"
            >
              <option value="">Choose a list...</option>
              {savedLists.map(l => (
                <option key={l.id} value={l.id}>{l.name} ({l.influencerIds.length})</option>
              ))}
            </select>
          </div>

          <button
            onClick={() => setShowNewList(!showNewList)}
            className="text-sm text-violet-400 hover:text-violet-300 font-medium flex items-center gap-1"
          >
            <Plus className="w-4 h-4" /> Create new list
          </button>

          {showNewList && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}>
              <input
                type="text"
                value={newListName}
                onChange={e => setNewListName(e.target.value)}
                placeholder="List name..."
                className="w-full h-11 px-3 bg-[#0D0D0D] border border-[#333] rounded-lg text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-violet-600"
              />
            </motion.div>
          )}

          <div>
            <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-2">Notes (optional)</label>
            <textarea
              value={notes}
              onChange={e => setNotes(e.target.value)}
              placeholder="Add a note..."
              rows={2}
              className="w-full px-3 py-2 bg-[#0D0D0D] border border-[#333] rounded-lg text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-violet-600 resize-none"
            />
            <div className="text-right text-[10px] text-zinc-600 mt-1">{notes.length}/500</div>
          </div>
        </div>
        <div className="px-6 py-4 border-t border-[#333] flex items-center justify-end gap-3">
          <button onClick={onClose} className="h-10 px-4 text-sm text-zinc-400 hover:text-white transition-colors">Cancel</button>
          <button
            onClick={handleSubmit}
            disabled={!selectedList && !newListName}
            className="h-10 px-5 bg-white text-black text-sm font-medium rounded-lg hover:bg-zinc-100 transition-colors disabled:opacity-40"
          >
            Add to List
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ─── Quick View Drawer ─── */
function QuickViewDrawer({ influencer: inf, isSaved, onSave, onAddToList, onClose }: {
  influencer: Influencer; isSaved: boolean; onSave: () => void; onAddToList: () => void; onClose: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100]"
    >
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="absolute right-0 top-0 h-full w-full max-w-lg bg-[#1A1A1A] border-l border-[#333] overflow-y-auto"
      >
        {/* Header */}
        <div className="sticky top-0 bg-[#1A1A1A]/95 backdrop-blur-sm border-b border-[#333] px-6 py-4 flex items-center justify-between z-10">
          <h3 className="text-lg font-semibold text-white">Influencer Details</h3>
          <button onClick={onClose} className="text-zinc-500 hover:text-white"><X className="w-5 h-5" /></button>
        </div>

        <div className="p-6 space-y-6">
          {/* Profile */}
          <div className="flex items-start gap-4">
            <img src={inf.avatar} alt="" className="w-20 h-20 rounded-2xl object-cover border-2 border-[#333]" />
            <div>
              <h2 className="text-xl font-bold text-white">{inf.name}</h2>
              <p className="text-sm text-zinc-500">{inf.username}</p>
              <div className="flex items-center gap-2 mt-2">
                <PlatformBadge platform={inf.platform} />
                <span className="text-xs text-zinc-400">{inf.country}{inf.city ? `, ${inf.city}` : ''}</span>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <button onClick={onSave} className={`flex-1 h-10 rounded-lg text-sm font-medium flex items-center justify-center gap-2 transition-colors ${isSaved ? 'bg-violet-600/20 text-violet-400 border border-violet-600/30' : 'bg-[#262626] text-white hover:bg-[#333]'}`}>
              {isSaved ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
              {isSaved ? 'Saved' : 'Save'}
            </button>
            <button onClick={onAddToList} className="flex-1 h-10 bg-violet-600 text-white rounded-lg text-sm font-medium hover:bg-violet-700 transition-colors flex items-center justify-center gap-2">
              <Plus className="w-4 h-4" /> Add to List
            </button>
          </div>

          {/* Metrics Grid */}
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: 'Followers', value: formatFollowers(inf.followers) },
              { label: 'Engagement', value: `${inf.engagement}%`, color: getEngagementColor(inf.engagement) },
              { label: 'Est. Price Range', value: `${formatPrice(inf.estPriceLow)} - ${formatPrice(inf.estPriceHigh)}` },
              { label: 'Data Quality', value: inf.dataQuality, color: inf.dataQuality === 'Complete' ? 'text-emerald-400' : inf.dataQuality === 'Partial' ? 'text-yellow-400' : 'text-zinc-400' },
            ].map(m => (
              <div key={m.label} className="p-4 bg-[#0D0D0D] rounded-xl border border-[#333]">
                <div className="text-[10px] text-zinc-500 uppercase tracking-wider mb-1">{m.label}</div>
                <div className={`text-lg font-bold ${m.color || 'text-white'}`}>{m.value}</div>
              </div>
            ))}
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-2">Categories</h4>
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 bg-violet-600/20 text-violet-400 rounded-lg text-xs font-medium">{inf.niche}</span>
              {inf.tags.map(t => (
                <span key={t} className="px-3 py-1 bg-[#262626] text-zinc-400 rounded-lg text-xs">{t}</span>
              ))}
            </div>
          </div>

          {/* Audience */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-2">Audience Snapshot</h4>
            {inf.audienceTopCountry ? (
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-[#0D0D0D] rounded-lg border border-[#333]">
                  <span className="text-sm text-zinc-400">Top Country</span>
                  <span className="text-sm font-semibold text-white">{inf.audienceTopCountry} ({inf.audienceTopPercentage}%)</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-[#0D0D0D] rounded-lg border border-[#333]">
                  <span className="text-sm text-zinc-400">Primary Gender</span>
                  <span className="text-sm font-semibold text-white">{inf.gender || 'Unknown'}</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-[#0D0D0D] rounded-lg border border-[#333]">
                  <span className="text-sm text-zinc-400">Language</span>
                  <span className="text-sm font-semibold text-white">{inf.language?.join(', ') || 'Unknown'}</span>
                </div>
              </div>
            ) : (
              <p className="text-sm text-zinc-500 italic">No audience data available</p>
            )}
          </div>

          {/* Bio */}
          {inf.bio && (
            <div>
              <h4 className="text-sm font-semibold text-white mb-2">Bio</h4>
              <p className="text-sm text-zinc-400 leading-relaxed">{inf.bio}</p>
            </div>
          )}

          {/* Data Quality */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-2">Data Quality</h4>
            <div className="w-full h-2 bg-[#262626] rounded-full overflow-hidden">
              <div className={`h-full rounded-full ${inf.dataQuality === 'Complete' ? 'bg-emerald-500 w-full' : inf.dataQuality === 'Partial' ? 'bg-yellow-500 w-[60%]' : inf.dataQuality === 'Estimated' ? 'bg-orange-500 w-[40%]' : 'bg-red-500 w-[20%]'}`} />
            </div>
            <p className="text-xs text-zinc-500 mt-2">
              {inf.dataQuality === 'Complete' ? 'All data fields are complete' : inf.dataQuality === 'Partial' ? 'Some data fields are missing' : inf.dataQuality === 'Estimated' ? 'Data is estimated' : 'Limited data available'}
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
