import React, { useState } from 'react';
import { 
  Bell, CheckCircle2, AlertTriangle, Info, X 
} from 'lucide-react';
import Badge from '../../../components/ui/Badge'; 

const MOCK_NOTIFICATIONS = [
  { id: 1, type: 'alert', title: 'School Closed', desc: 'Heavy rain warning issued for tomorrow.', time: '2 hours ago', read: false },
  { id: 2, type: 'success', title: 'Fee Received', desc: 'Payment of $500 for Tuition Fee confirmed.', time: '5 hours ago', read: false },
  { id: 3, type: 'info', title: 'New Timetable', desc: 'Class 10 schedule has been updated.', time: 'Yesterday', read: true },
];

const NotificationList = () => {
  const [notifications, setNotifications] = useState(MOCK_NOTIFICATIONS);

  const markRead = (id) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const removeNotification = (id) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const getIcon = (type) => {
    switch(type) {
      case 'alert': return <AlertTriangle size={18} className="text-rose-500" />;
      case 'success': return <CheckCircle2 size={18} className="text-emerald-500" />;
      default: return <Info size={18} className="text-blue-500" />;
    }
  };

  const getBg = (type) => {
    switch(type) {
      case 'alert': return 'bg-rose-50';
      case 'success': return 'bg-emerald-50';
      default: return 'bg-blue-50';
    }
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden font-sans w-full max-w-sm">
      
      {/* Header */}
      <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
        <h3 className="font-bold text-slate-900 flex items-center gap-2">
          <Bell size={16} /> Notifications
        </h3>
        {/* 👇 REPLACED SPAN WITH BADGE */}
        {unreadCount > 0 && (
          <Badge variant="primary" size="sm">
            {unreadCount} New
          </Badge>
        )}
      </div>

      {/* List */}
      <div className="max-h-[400px] overflow-y-auto">
        {notifications.length === 0 ? (
          <div className="p-8 text-center text-slate-400 text-sm">No new notifications.</div>
        ) : (
          <div className="divide-y divide-slate-50">
            {notifications.map((notif) => (
              <div 
                key={notif.id}
                onClick={() => markRead(notif.id)}
                className={`p-4 hover:bg-slate-50 transition-colors relative group cursor-pointer ${!notif.read ? 'bg-indigo-50/30' : ''}`}
              >
                {/* Content */}
                <div className="flex gap-3">
                  <div className={`p-2 rounded-xl shrink-0 h-fit ${getBg(notif.type)}`}>
                    {getIcon(notif.type)}
                  </div>
                  <div>
                    <h4 className={`text-sm font-bold ${!notif.read ? 'text-slate-900' : 'text-slate-600'}`}>
                      {notif.title}
                    </h4>
                    <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">{notif.desc}</p>
                    <p className="text-[10px] text-slate-400 mt-2 font-medium">{notif.time}</p>
                  </div>
                </div>

                {/* Unread Dot */}
                {!notif.read && (
                  <div className="absolute top-4 right-4 w-2 h-2 bg-indigo-500 rounded-full shadow-sm"></div>
                )}

                {/* Close Button (Hover) */}
                <button 
                  onClick={(e) => { e.stopPropagation(); removeNotification(notif.id); }}
                  className="absolute top-2 right-2 p-1 text-slate-300 hover:text-rose-500 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <X size={14} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="p-3 border-t border-slate-100 text-center">
        <button className="text-xs font-bold text-indigo-600 hover:text-indigo-800 transition-colors">
          Mark all as read
        </button>
      </div>

    </div>
  );
};

export default NotificationList;