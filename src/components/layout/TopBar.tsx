import { Bell, Plus, Search } from 'lucide-react';
import { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { notifications } from '@/data/mockData';

interface TopBarProps {
  title: string;
  subtitle?: string;
  action?: { label: string; onClick: () => void };
}

export default function TopBar({ title, subtitle, action }: TopBarProps) {
  const [showNotifs, setShowNotifs] = useState(false);
  const { markNotificationRead } = useApp();
  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <header className="h-16 flex items-center justify-between px-8 border-b border-[#333] bg-transparent">
      <div>
        <h1 className="text-xl font-bold text-white">{title}</h1>
        {subtitle && <p className="text-sm text-zinc-500 mt-0.5">{subtitle}</p>}
      </div>
      <div className="flex items-center gap-3">
        <button className="w-10 h-10 rounded-lg flex items-center justify-center text-zinc-400 hover:bg-[#1A1A1A] hover:text-white transition-colors">
          <Search className="w-5 h-5" />
        </button>
        <div className="relative">
          <button
            onClick={() => setShowNotifs(!showNotifs)}
            className="w-10 h-10 rounded-lg flex items-center justify-center text-zinc-400 hover:bg-[#1A1A1A] hover:text-white transition-colors relative"
          >
            <Bell className="w-5 h-5" />
            {unreadCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-red-500 rounded-full text-[10px] font-bold text-white flex items-center justify-center">
                {unreadCount}
              </span>
            )}
          </button>
          {showNotifs && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setShowNotifs(false)} />
              <div className="absolute right-0 top-12 w-80 bg-[#1A1A1A] border border-[#333] rounded-xl shadow-lg z-50 overflow-hidden">
                <div className="px-4 py-3 border-b border-[#333] flex items-center justify-between">
                  <span className="text-sm font-semibold text-white">Notifications</span>
                  <span className="text-xs text-zinc-500">{unreadCount} unread</span>
                </div>
                <div className="max-h-80 overflow-y-auto">
                  {notifications.map(n => (
                    <div
                      key={n.id}
                      onClick={() => markNotificationRead(n.id)}
                      className={`px-4 py-3 border-b border-[#262626] hover:bg-[#262626] cursor-pointer transition-colors ${!n.read ? 'bg-violet-600/5' : ''}`}
                    >
                      <div className="flex items-start gap-2">
                        {!n.read && <span className="w-2 h-2 bg-violet-500 rounded-full mt-1 flex-shrink-0" />}
                        <div className={n.read ? 'pl-4' : ''}>
                          <div className="text-sm font-medium text-white">{n.title}</div>
                          <div className="text-xs text-zinc-400 mt-0.5">{n.message}</div>
                          <div className="text-[10px] text-zinc-500 mt-1">{n.timestamp}</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
        {action && (
          <button
            onClick={action.onClick}
            className="h-10 px-4 bg-white text-black text-sm font-medium rounded-lg hover:bg-zinc-100 transition-colors flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            {action.label}
          </button>
        )}
      </div>
    </header>
  );
}
