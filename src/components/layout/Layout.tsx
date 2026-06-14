import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Toast from './Toast';
import { useApp } from '@/context/AppContext';

export default function Layout() {
  const { sidebarCollapsed } = useApp();

  return (
    <div className="min-h-screen bg-[#0D0D0D]">
      <Sidebar />
      <main
        className="transition-all duration-250"
        style={{ marginLeft: sidebarCollapsed ? 64 : 240 }}
      >
        <Outlet />
      </main>
      <Toast />
    </div>
  );
}
