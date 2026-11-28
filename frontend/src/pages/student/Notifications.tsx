import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../lib/api";
import { Bell, CheckCheck } from "lucide-react";

// --- SKELETON COMPONENT ---
const SkeletonNotificationItem = () => (
  <li className="p-4 flex gap-3 animate-pulse">
    <div className="w-9 h-9 rounded-full bg-gray-200 flex-shrink-0"></div>
    <div className="flex-1">
      <div className="h-4 bg-gray-200 rounded w-1/2 mb-2"></div>
      <div className="h-3 bg-gray-200 rounded w-5/6 mb-3"></div>
      <div className="h-2 bg-gray-200 rounded w-1/4"></div>
    </div>
  </li>
);

export default function Notifications() {
  const [notifs, setNotifs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    api.get('/auth/notifications/?limit=50').then(res => {
      setNotifs(res.data.notifications);
      setLoading(false);
    });
  }, []);

  const markAllRead = async () => {
    await api.post('/auth/notifications/mark-all-read/');
    setNotifs(notifs.map(n => ({...n, is_read: true})));
  };

  const handleNotificationClick = async (notif: any) => {
    // 1. Mark as read if it isn't already
    if (!notif.is_read) {
      try {
        await api.patch(`/auth/notifications/${notif.id}/read/`);
        setNotifs(notifs.map(n => n.id === notif.id ? {...n, is_read: true} : n));
      } catch (err) {
        console.error("Failed to mark read", err);
      }
    }

    // 2. Navigate to the target URL if it exists
    if (notif.target_url) {
      navigate(notif.target_url);
    }
  };

  // --- SKELETON LOADING STATE ---
  if (loading) {
    return (
      <div className="max-w-3xl mx-auto pb-12">
        <div className="flex justify-between items-center mb-6 animate-pulse">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-gray-200 rounded-full"></div>
            <div className="h-8 bg-gray-200 rounded w-48"></div>
          </div>
          <div className="h-4 bg-gray-200 rounded w-24"></div>
        </div>
        
        <div className="card p-0 overflow-hidden border border-gray-200">
          <ul className="divide-y divide-gray-100">
            {[...Array(5)].map((_, i) => (
              <SkeletonNotificationItem key={i} />
            ))}
          </ul>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto pb-12">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-brand-navy flex items-center gap-2">
          <Bell size={24}/> Notifications
        </h2>
        <button onClick={markAllRead} className="text-xs font-bold text-brand-blue hover:underline flex items-center gap-1">
          <CheckCheck size={14}/> Mark all read
        </button>
      </div>
      <div className="card p-0 overflow-hidden">
        <ul className="divide-y divide-brand-border">
          {notifs.length === 0 ? (
            <li className="p-8 text-center text-sm text-brand-muted">You have no notifications yet.</li>
          ) : (
            notifs.map((n: any) => (
              <li 
                key={n.id} 
                onClick={() => handleNotificationClick(n)}
                className={`p-4 flex gap-3 hover:bg-gray-50 cursor-pointer transition-colors ${!n.is_read ? 'bg-blue-50/30' : ''}`}
              >
                <div className={`w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 ${
                  !n.is_read ? 'bg-brand-blue/20 text-brand-blue' : 'bg-gray-100 text-gray-400'
                }`}>
                  <Bell size={16} />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-bold text-brand-navy">{n.title}</p>
                  <p className="text-xs text-brand-text mt-0.5">{n.message}</p>
                  <p className="text-[10px] text-brand-muted mt-1">{new Date(n.created_at).toLocaleString()}</p>
                </div>
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  );
}