import { NavLink, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  LayoutDashboard, Search, Bookmark, Megaphone, Wallet,
  Users, FileText, Settings, Sparkles, ChevronLeft, ChevronRight
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { currentUser } from '@/data/mockData';

const navGroups = [
  {
    label: 'MAIN',
    items: [
      { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
      { to: '/discover', icon: Search, label: 'Discover', badge: 3 },
      { to: '/saved-lists', icon: Bookmark, label: 'Saved Lists', badge: 5 },
      { to: '/campaigns', icon: Megaphone, label: 'Campaigns', badge: 3 },
      { to: '/finance', icon: Wallet, label: 'Finance' },
    ],
  },
  {
    label: 'MANAGE',
    items: [
      { to: '/team', icon: Users, label: 'Team' },
      { to: '/templates', icon: FileText, label: 'Templates' },
      { to: '/settings', icon: Settings, label: 'Settings' },
    ],
  },
];

export default function Sidebar() {
  const { sidebarCollapsed, toggleSidebar } = useApp();
  const location = useLocation();

  return (
    <motion.aside
      initial={false}
      animate={{ width: sidebarCollapsed ? 64 : 240 }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      className="fixed left-0 top-0 h-screen bg-[#0D0D0D] border-r border-[#333] flex flex-col z-50"
    >
      {/* Logo */}
      <div className={`px-3 pt-4 pb-6 border-b border-[#333] ${sidebarCollapsed ? 'flex justify-center' : ''}`}>
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-lg bg-violet-600 flex items-center justify-center flex-shrink-0">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          {!sidebarCollapsed && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="text-white font-bold text-lg leading-tight">BOOM</div>
              <div className="text-zinc-500 text-[10px] uppercase tracking-wider">Influencer OS</div>
            </motion.div>
          )}
        </div>
      </div>

      {/* Collapse Toggle */}
      <button
        onClick={toggleSidebar}
        className="absolute -right-3 top-20 w-6 h-6 bg-[#1A1A1A] border border-[#333] rounded-full flex items-center justify-center hover:bg-[#262626] transition-colors z-10"
      >
        {sidebarCollapsed ? <ChevronRight className="w-3 h-3 text-zinc-400" /> : <ChevronLeft className="w-3 h-3 text-zinc-400" />}
      </button>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4 px-2 space-y-6">
        {navGroups.map(group => (
          <div key={group.label}>
            {!sidebarCollapsed && (
              <div className="px-3 mb-2 text-[10px] font-semibold text-zinc-500 uppercase tracking-widest">
                {group.label}
              </div>
            )}
            <div className="space-y-1">
              {group.items.map(item => {
                const isActive = item.to === '/' ? location.pathname === '/' : location.pathname.startsWith(item.to);
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    className={() =>
                      `relative flex items-center h-10 rounded-lg transition-all duration-150 group ${
                        sidebarCollapsed ? 'justify-center px-0' : 'px-3'
                      } ${
                        isActive
                          ? 'bg-violet-600/15 text-violet-400 border-l-[3px] border-violet-500'
                          : 'text-zinc-400 hover:bg-[#262626] hover:text-zinc-200 border-l-[3px] border-transparent'
                      }`
                    }
                  >
                    <item.icon className={`w-5 h-5 flex-shrink-0 ${isActive ? 'text-violet-400' : 'text-zinc-400 group-hover:text-zinc-200'}`} />
                    {!sidebarCollapsed && (
                      <span className="ml-3 text-sm font-medium truncate flex-1">{item.label}</span>
                    )}
                    {!sidebarCollapsed && item.badge && (
                      <span className={`ml-auto text-[10px] font-semibold px-1.5 py-0.5 rounded-full ${
                        isActive ? 'bg-violet-600/30 text-violet-300' : 'bg-[#262626] text-zinc-500'
                      }`}>
                        {item.badge}
                      </span>
                    )}
                    {sidebarCollapsed && item.badge && (
                      <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-violet-500 rounded-full" />
                    )}
                    {/* Tooltip for collapsed */}
                    {sidebarCollapsed && (
                      <div className="absolute left-full ml-2 px-2 py-1 bg-[#1A1A1A] border border-[#333] rounded text-xs text-zinc-300 whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity z-50">
                        {item.label}
                      </div>
                    )}
                  </NavLink>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* User Profile */}
      <div className="p-3 border-t border-[#333]">
        <div className={`flex items-center gap-3 ${sidebarCollapsed ? 'justify-center' : ''}`}>
          <div className="relative flex-shrink-0">
            <img
              src={currentUser.avatar}
              alt={currentUser.name}
              className="w-9 h-9 rounded-full border-2 border-[#333] object-cover"
            />
            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 rounded-full border-2 border-[#0D0D0D]" />
          </div>
          {!sidebarCollapsed && (
            <div className="overflow-hidden min-w-0">
              <div className="text-sm font-medium text-white truncate">{currentUser.name}</div>
              <div className="text-xs text-zinc-500">{currentUser.role}</div>
            </div>
          )}
        </div>
      </div>
    </motion.aside>
  );
}
