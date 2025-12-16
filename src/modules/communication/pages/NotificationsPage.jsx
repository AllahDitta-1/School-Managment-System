import React, { useState, useEffect } from 'react';
import { 
  Bell, 
  Check, 
  Trash2, 
  Info, 
  AlertTriangle, 
  CheckCircle2, 
  XCircle,
  Clock,
  Filter
} from 'lucide-react';
import PageHeader from '../../../components/common/PageHeader';
import { getNotifications } from '../../../api/communicationApi'; 
import { useAuth } from '../../../store/AuthContext'; 

// Optional: You would import httpClient here for real PHP calls
// import httpClient from '../../../api/httpClient';

const NotificationsListPage = () => {
  const { user } = useAuth();
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all'); // 'all' or 'unread'

  // --- FETCH DATA ---
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        /* 
          ---------------------------------------------------------
          PHP INTEGRATION: FETCH NOTIFICATIONS
          ---------------------------------------------------------
          1. Create a file: /api/get_notifications.php
          2. It should read the User ID from the JWT Token/Session.
          3. SQL: SELECT * FROM notifications WHERE user_id = ? ORDER BY created_at DESC
          4. React Code replacement:
             const response = await httpClient.get('/get_notifications.php');
             setNotifications(response.data);
        */

        // Using Mock API for now
        const data = await getNotifications(user?.role || 'admin');
        setNotifications(data);
      } catch (error) {
        console.error("Failed to fetch notifications");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [user]);

  // --- ACTIONS ---

  const handleMarkAsRead = async (id) => {
    // Optimistic UI Update (Update screen instantly)
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, isRead: true } : n));

    /* 
       ---------------------------------------------------------
       PHP INTEGRATION: MARK AS READ
       ---------------------------------------------------------
       await httpClient.post('/mark_notification_read.php', { id: id });
    */
  };

  const handleMarkAllRead = async () => {
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
    
    /* 
       ---------------------------------------------------------
       PHP INTEGRATION: MARK ALL READ
       ---------------------------------------------------------
       await httpClient.post('/mark_all_notifications_read.php');
    */
  };

  const handleDelete = async (id) => {
    if(!window.confirm("Delete this notification?")) return;
    setNotifications(prev => prev.filter(n => n.id !== id));

    /* 
       ---------------------------------------------------------
       PHP INTEGRATION: DELETE NOTIFICATION
       ---------------------------------------------------------
       await httpClient.post('/delete_notification.php', { id: id });
    */
  };

  // --- HELPERS ---

  const getIcon = (type) => {
    switch(type) {
      case 'success': return <CheckCircle2 className="text-emerald-500" size={24} />;
      case 'warning': return <AlertTriangle className="text-amber-500" size={24} />;
      case 'alert':   return <XCircle className="text-red-500" size={24} />;
      case 'info':    default: return <Info className="text-blue-500" size={24} />;
    }
  };

  const getBgColor = (type) => {
    switch(type) {
      case 'success': return 'bg-emerald-50 border-emerald-100';
      case 'warning': return 'bg-amber-50 border-amber-100';
      case 'alert':   return 'bg-red-50 border-red-100';
      default:        return 'bg-blue-50 border-blue-100';
    }
  };

  // --- FILTERING ---
  const filteredList = notifications.filter(n => {
    if (filter === 'unread') return !n.isRead;
    return true;
  });

  const unreadCount = notifications.filter(n => !n.isRead).length;

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      
      {/* HEADER SECTION */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <PageHeader title="Notifications" />
          <p className="text-slate-500 text-sm -mt-4">
            Stay updated with school alerts, deadlines, and announcements.
          </p>
        </div>
        
        <div className="flex items-center gap-3">
           {unreadCount > 0 && (
            <button 
              onClick={handleMarkAllRead}
              className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 text-slate-600 text-sm font-medium rounded-lg hover:bg-slate-50 transition shadow-sm"
            >
              <Check size={16} /> Mark all read
            </button>
           )}
        </div>
      </div>

      {/* FILTER TABS */}
      <div className="flex items-center gap-6 border-b border-slate-200">
        <button 
          onClick={() => setFilter('all')}
          className={`pb-3 text-sm font-medium transition-all border-b-2 ${filter === 'all' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
        >
          All Notifications
        </button>
        <button 
          onClick={() => setFilter('unread')}
          className={`pb-3 text-sm font-medium transition-all border-b-2 flex items-center gap-2 ${filter === 'unread' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
        >
          Unread
          {unreadCount > 0 && <span className="bg-indigo-100 text-indigo-600 text-xs px-2 py-0.5 rounded-full">{unreadCount}</span>}
        </button>
      </div>

      {/* LIST SECTION */}
      <div className="space-y-4">
        {loading ? (
          // Skeleton Loader
          [1, 2, 3].map((i) => (
            <div key={i} className="h-24 w-full bg-slate-100 rounded-xl animate-pulse"></div>
          ))
        ) : filteredList.length === 0 ? (
          // Empty State
          <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-slate-200">
            <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
              <Bell className="text-slate-300" size={32} />
            </div>
            <h3 className="text-lg font-semibold text-slate-900">No notifications</h3>
            <p className="text-slate-500">You're all caught up! No new alerts.</p>
          </div>
        ) : (
          // Notification Cards
          filteredList.map((item) => (
            <div 
              key={item.id} 
              className={`
                group relative flex gap-4 p-5 rounded-xl border transition-all duration-200
                ${item.isRead ? 'bg-white border-slate-200' : 'bg-white border-indigo-200 shadow-sm ring-1 ring-indigo-50'}
                hover:shadow-md
              `}
            >
              {/* Icon Box */}
              <div className={`shrink-0 w-12 h-12 rounded-full flex items-center justify-center ${getBgColor(item.type)}`}>
                {getIcon(item.type)}
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className={`text-base ${item.isRead ? 'font-semibold text-slate-800' : 'font-bold text-slate-900'}`}>
                      {item.title}
                      {!item.isRead && <span className="ml-2 inline-block w-2 h-2 bg-indigo-600 rounded-full"></span>}
                    </h4>
                    <p className="text-slate-600 mt-1 text-sm leading-relaxed">
                      {item.msg}
                    </p>
                  </div>
                  
                  {/* Time (Desktop) */}
                  <div className="hidden sm:flex items-center text-xs text-slate-400 gap-1 shrink-0 ml-4">
                    <Clock size={14} />
                    {item.date}
                  </div>
                </div>

                {/* Mobile Time */}
                <div className="sm:hidden mt-3 text-xs text-slate-400 flex items-center gap-1">
                   <Clock size={14} /> {item.date}
                </div>
              </div>

              {/* Actions (Hover) */}
              <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity bg-white pl-2">
                {!item.isRead && (
                  <button 
                    onClick={() => handleMarkAsRead(item.id)}
                    className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition"
                    title="Mark as read"
                  >
                    <Check size={18} />
                  </button>
                )}
                <button 
                  onClick={() => handleDelete(item.id)}
                  className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition"
                  title="Delete"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default NotificationsListPage;