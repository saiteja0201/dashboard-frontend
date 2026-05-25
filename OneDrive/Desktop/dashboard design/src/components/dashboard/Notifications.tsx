import React from 'react';
import { Bell, Check, AlertTriangle, ShieldCheck } from 'lucide-react';
import { useApp } from '../../store/AppContext';
import type { SystemNotification } from '../../types';

export const Notifications: React.FC = () => {
  const { notifications, markAllNotificationsRead } = useApp();

  const getIcon = (type: SystemNotification['type']) => {
    switch (type) {
      case 'success': return <ShieldCheck className="w-5 h-5 text-brand-accent-emerald" />;
      case 'warning': return <AlertTriangle className="w-5 h-5 text-brand-accent-amber" />;
      case 'alert': return <AlertTriangle className="w-5 h-5 text-brand-accent-rose" />;
      default: return <Bell className="w-5 h-5 text-brand-blue" />;
    }
  };

  const getBorder = (read: boolean) => {
    return read ? 'border-slate-750 opacity-60' : 'border-brand-blue/20 bg-brand-blue/5';
  };

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-100">Inbox Alerts</h2>
          <p className="text-slate-500 text-xs mt-1">Audit log triggers, customer queries, and system events.</p>
        </div>
        
        {notifications.some(n => !n.read) && (
          <button
            onClick={markAllNotificationsRead}
            className="px-4 py-2 bg-slate-900 border border-slate-750 hover:border-slate-500 rounded-xl text-xs font-bold text-slate-300 hover:text-brand-blue transition-all flex items-center gap-1.5"
          >
            <Check className="w-3.5 h-3.5" />
            Mark All as Read
          </button>
        )}
      </div>

      {/* Notifications Queue */}
      <div className="space-y-4 max-w-3xl">
        {notifications.map((not) => (
          <div
            key={not.id}
            className={`bg-white p-5 rounded-2xl border flex items-start gap-4 transition-all ${getBorder(not.read)}`}
          >
            <div className="w-10 h-10 rounded-xl bg-slate-900 flex items-center justify-center border border-slate-750 flex-shrink-0">
              {getIcon(not.type)}
            </div>

            <div className="flex-1 space-y-1">
              <div className="flex justify-between items-start gap-2">
                <h4 className="text-xs font-extrabold text-slate-100">{not.title}</h4>
                <span className="text-[10px] text-slate-500 font-semibold">{not.timestamp}</span>
              </div>
              <p className="text-slate-400 text-xs leading-relaxed">{not.message}</p>
            </div>
          </div>
        ))}

        {notifications.length === 0 && (
          <div className="text-center py-12 text-slate-600 font-bold uppercase tracking-wider text-xs">
            <Bell className="w-6 h-6 mx-auto mb-2 text-slate-600" />
            Notification Inbox is Empty
          </div>
        )}
      </div>

    </div>
  );
};
