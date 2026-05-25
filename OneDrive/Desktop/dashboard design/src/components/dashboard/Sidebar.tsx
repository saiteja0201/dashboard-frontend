import React from 'react';
import { Link } from 'react-router-dom';
import { 
  LayoutDashboard, 
  GitFork, 
  Users, 
  Bell, 
  ArrowLeftCircle, 
  Menu, 
  X
} from 'lucide-react';
import { useApp } from '../../store/AppContext';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ 
  activeTab, 
  setActiveTab, 
  isOpen, 
  setIsOpen 
}) => {
  const { notifications } = useApp();
  const unreadCount = notifications.filter(n => !n.read).length;

  const menuItems = [
    { id: 'overview', name: 'Overview', icon: LayoutDashboard },
    { id: 'pipeline', name: 'Loan Pipeline', icon: GitFork },
    { id: 'customers', name: 'Customer Base', icon: Users },
  ];

  return (
    <>
      {/* Mobile Toggle Button */}
      <div className="lg:hidden fixed top-4 left-4 z-50">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-2.5 rounded-2xl bg-slate-950 border border-slate-750 text-slate-100 shadow-xl focus:outline-none flex items-center justify-center hover:border-brand-blue-electric/40 transition-colors"
        >
          {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Sidebar Panel */}
      <aside 
        className={`fixed top-0 bottom-0 left-0 z-40 w-64 glass-panel border-r border-white/5 flex flex-col justify-between transition-transform duration-300 lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } bg-slate-950/85`}
      >
        <div className="flex-1 flex flex-col pt-6 overflow-y-auto">
          
          {/* Header/Logo */}
          <div className="px-6 mb-8">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-blue to-brand-blue-electric flex items-center justify-center shadow-[0_0_15px_rgba(0,240,255,0.3)]">
                <GitFork className="w-5 h-5 text-white stroke-[3]" />
              </div>
              <div>
                <span className="text-base font-black tracking-tight text-slate-100 block">FINKUBY CRM</span>
                <span className="block text-[8px] text-brand-blue font-black tracking-widest uppercase">BACKOFFICE</span>
              </div>
            </Link>
          </div>

          {/* User profile section with active indicator pulse */}
          <div className="px-4 mb-6">
            <div className="bg-slate-900/40 border border-white/5 rounded-2xl p-4 flex items-center gap-3.5 relative overflow-hidden">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-blue-indigo to-brand-blue flex items-center justify-center font-black text-white shadow">
                JD
              </div>
              <div className="overflow-hidden">
                <h4 className="text-xs font-black text-slate-100 truncate">John Doe</h4>
                <p className="text-[9px] text-slate-500 font-bold uppercase tracking-wider mt-1 flex items-center gap-1.5">
                  <span className="relative flex h-2 w-2 shrink-0">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-accent-emerald opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-accent-emerald"></span>
                  </span>
                  Loan Manager
                </p>
              </div>
            </div>
          </div>

          {/* Navigation Menu */}
          <nav className="flex-1 px-3 space-y-2">
            <div className="text-[9px] text-slate-600 font-black uppercase tracking-widest px-3.5 mb-2">Systems Console</div>
            
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setIsOpen(false); // Close mobile drawer
                  }}
                  className={`w-full flex items-center justify-between px-3.5 py-3 rounded-2xl text-xs font-bold tracking-wide transition-all border relative overflow-hidden group ${
                    isActive 
                      ? 'bg-brand-blue/10 text-brand-blue border-brand-blue/30' 
                      : 'text-slate-400 hover:text-brand-blue hover:bg-slate-800 border-transparent'
                  }`}
                >
                  {/* Glowing left line on active */}
                  {isActive && (
                    <div className="absolute left-0 top-2 bottom-2 w-[3px] rounded-r bg-brand-blue shadow-[0_0_8px_rgba(37,99,235,0.6)]" />
                  )}
                  <div className="flex items-center gap-3">
                    <Icon className={`w-4.5 h-4.5 transition-colors ${isActive ? 'text-brand-blue' : 'text-slate-400 group-hover:text-brand-blue'}`} />
                    <span>{item.name}</span>
                  </div>
                </button>
              );
            })}

            {/* Notifications Section */}
            <button
              onClick={() => {
                setActiveTab('notifications');
                setIsOpen(false);
              }}
              className={`w-full flex items-center justify-between px-3.5 py-3 rounded-2xl text-xs font-bold tracking-wide transition-all border relative overflow-hidden group ${
                activeTab === 'notifications'
                  ? 'bg-brand-blue/10 text-brand-blue border-brand-blue/30'
                  : 'text-slate-400 hover:text-brand-blue hover:bg-slate-800 border-transparent'
              }`}
            >
              {activeTab === 'notifications' && (
                <div className="absolute left-0 top-2 bottom-2 w-[3px] rounded-r bg-brand-blue shadow-[0_0_8px_rgba(37,99,235,0.6)]" />
              )}
              <div className="flex items-center gap-3">
                <Bell className={`w-4.5 h-4.5 transition-colors ${activeTab === 'notifications' ? 'text-brand-blue' : 'text-slate-400 group-hover:text-brand-blue'}`} />
                <span>Inbox Alerts</span>
              </div>
              {unreadCount > 0 && (
                <span className="px-2 py-0.5 rounded-lg text-[9px] font-black text-white bg-brand-accent-rose shadow-[0_0_10px_rgba(244,63,94,0.3)] animate-pulse shrink-0">
                  {unreadCount}
                </span>
              )}
            </button>
          </nav>
        </div>

        {/* Footer Actions */}
        <div className="p-4 border-t border-white/5 space-y-3 bg-slate-900/20">
          <Link
            to="/"
            className="w-full flex items-center justify-center gap-2 py-3 rounded-2xl border border-slate-800 hover:border-brand-blue/30 text-xs font-black text-slate-350 hover:text-brand-blue bg-slate-950/60 transition-all hover:shadow-[0_0_10px_rgba(59,130,246,0.05)]"
          >
            <ArrowLeftCircle className="w-4 h-4 text-brand-blue" />
            Storefront Landing
          </Link>
          <div className="text-center text-[8px] text-slate-600 font-bold uppercase tracking-widest">
            Finkuby Suite • 2026
          </div>
        </div>

      </aside>

      {/* Mobile Drawer Overlay */}
      {isOpen && (
        <div 
          onClick={() => setIsOpen(false)}
          className="lg:hidden fixed inset-0 z-30 bg-slate-950/70 backdrop-blur-sm transition-opacity"
        />
      )}
    </>
  );
};
