import { useEffect, useState } from "react";
import { Outlet, Link, useLocation, useNavigate } from "react-router-dom";
import { 
  Home, BookOpen, Settings, LogOut, Shield, MessageSquare, 
  Layers, Users, PlayCircle, Trophy, Bell, Library, 
  BarChart, FileText, Award, LayoutDashboard, Menu, X, FolderOpen,
  CheckCheck, FileUp, CreditCard, Calendar 
} from "lucide-react";
import api from "../lib/api";
import InstallPWA from "../components/InstallPWA"; 

export default function AppLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const [user, setUser] = useState<any>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [notifications, setNotifications] = useState<any[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [showNotifDropdown, setShowNotifDropdown] = useState(false);

  useEffect(() => {
    // Try cached profile first
    const cached = sessionStorage.getItem('me_cache');
    if (cached) {
      try {
        const { data, expires } = JSON.parse(cached);
        if (Date.now() < expires) {
          setUser(data);
          return;
        }
      } catch {}
    }
    api.get('/auth/me/')
      .then(res => {
        setUser(res.data);
        sessionStorage.setItem('me_cache', JSON.stringify({
          data: res.data,
          expires: Date.now() + 10 * 60 * 1000, // 10 minutes
        }));
      })
      .catch(() => navigate('/login'));
  }, [navigate]);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    const scroller = document.querySelector("main > div.flex-1.overflow-y-auto");
    if (scroller) (scroller as HTMLElement).scrollTop = 0;
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [location.pathname]);

  useEffect(() => {
    if (!user) return;
  
    const fetchNotifs = () => {
      api.get('/auth/notifications/?limit=10')
        .then(res => {
          setNotifications(res.data.notifications);
          setUnreadCount(res.data.unread_count);
        })
        .catch(() => {});
    };
  
    fetchNotifs();
  
    // Refresh every 5 minutes instead of 30 seconds
    const interval = setInterval(fetchNotifs, 300000);
  
    // Also refresh when the user returns to the tab
    const onFocus = () => fetchNotifs();
    window.addEventListener('focus', onFocus);
  
    return () => {
      clearInterval(interval);
      window.removeEventListener('focus', onFocus);
    };
  }, [user]);

  const handleLogout = () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    sessionStorage.removeItem('me_cache');
    navigate('/login');
  };

  const isStudent = user?.role === 'student';
  const isAdmin = user?.role === 'owner' || user?.role === 'instructor' || user?.is_staff;
  
  const isOwner = user?.role === 'owner';
  const userPermissions = user?.permissions || [];
  const hasPerm = (perm: string) => isOwner || userPermissions.includes(perm);

  const navGroups = [
    {
      title: "Learning",
      items: [
        { name: "Dashboard", path: "/app/dashboard", icon: <Home size={20} /> },
        { name: "My Learning", path: "/app/courses", icon: <BookOpen size={20} /> },
        { name: "Classroom", path: "/app/classroom", icon: <PlayCircle size={20} /> },
        { name: "Learning Sessions", path: "/app/learning-sessions", icon: <Calendar size={20} /> },
        { name: "Resource Library", path: "/app/library", icon: <FolderOpen size={20} /> },
        { name: "Assessments", path: "/app/assessments", icon: <Library size={20} /> },
        { name: "Capstones", path: "/app/capstones", icon: <Award size={20} /> },
      ]
    },
    {
      title: "Performance",
      items: [
        { name: "My Progress", path: "/app/progress", icon: <BarChart size={20} /> },
        { name: "Certificates", path: "/app/certificates", icon: <Trophy size={20} /> },
      ]
    },
    {
      title: "General",
      items: [
        { name: "Notifications", path: "/app/notifications", icon: <Bell size={20} /> },
        { name: "Payment History", path: "/app/payments", icon: <CreditCard size={20} /> },
        ...(isStudent ? [{ name: "Messages", path: "/app/messages", icon: <MessageSquare size={20} /> }] : []),
        { name: "Settings", path: "/app/settings", icon: <Settings size={20} /> },
      ]
    }
  ];

  if (isAdmin) {
    const adminItems = [];
    if (isOwner) {
      adminItems.push({ name: "Administrators", path: "/app/faraday-secure-domain/administrators", icon: <Shield size={20} /> });
    }
    adminItems.push({ name: "Admin Panel", path: "/app/faraday-secure-domain", icon: <LayoutDashboard size={20} /> });
    if (hasPerm('messages.manage')) adminItems.push({ name: "Inbox", path: "/app/faraday-secure-domain/messages", icon: <MessageSquare size={20} /> });
    if (hasPerm('sessions.manage')) adminItems.push({ name: "Sessions", path: "/app/faraday-secure-domain/sessions", icon: <Calendar size={20} /> });
    if (hasPerm('students.view')) adminItems.push({ name: "Student Mgmt", path: "/app/faraday-secure-domain/students", icon: <Users size={20} /> });
    if (hasPerm('submissions.grade')) {
      adminItems.push({ name: "Submissions", path: "/app/faraday-secure-domain/submissions", icon: <FileUp size={20} /> });
      adminItems.push({ name: "Capstones", path: "/app/faraday-secure-domain/capstones", icon: <Award size={20} /> });
    }
    if (hasPerm('courses.manage')) {
      adminItems.push({ name: "Course Builder", path: "/app/faraday-secure-domain/courses", icon: <Layers size={20} /> });
      adminItems.push({ name: "Projects", path: "/app/faraday-secure-domain/projects", icon: <FileText size={20} /> });
      adminItems.push({ name: "Resources", path: "/app/faraday-secure-domain/resources", icon: <FolderOpen size={20} /> });
    }
    navGroups.push({ title: "Admin Area", items: adminItems });
  }

  if (!user) return <div className="p-8 text-center text-brand-muted h-screen flex items-center justify-center">Loading workspace...</div>;

  let pageTitle = "Learning Workspace";
  if (location.pathname.includes("dashboard")) pageTitle = "Dashboard Overview";
  if (location.pathname.includes("courses")) pageTitle = "Course Catalogue";
  if (location.pathname.includes("classroom")) pageTitle = "My Classroom";
  if (location.pathname.includes("library")) pageTitle = "Resource Library";
  if (location.pathname.includes("progress")) pageTitle = "Performance Analytics";
  if (location.pathname.includes("certificates")) pageTitle = "Trophy Room";
  if (location.pathname.includes("faraday-secure-domain")) pageTitle = "Admin Control Center";

  const displayName = user.full_name?.split(" ")[0] || user.username;

  return (
    <div className="flex h-[100dvh] bg-brand-bg overflow-hidden relative">
      
      {/* Mobile drawer backdrop */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-40 md:hidden backdrop-blur-sm transition-opacity"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* ===================== SIDEBAR ===================== */}
      <aside
        className={`
          fixed inset-y-0 left-0 z-50 flex flex-col
          bg-gradient-to-b from-[#071735] via-[#0A1D45] to-[#0B1B3A]
          border-r border-[#1E3252]
          transition-all duration-300 ease-in-out shadow-[4px_0_40px_rgba(7,23,53,0.4)]
          md:relative md:translate-x-0
          ${isMobileMenuOpen ? 'translate-x-0 w-64' : '-translate-x-full w-64'}
          ${!isMobileMenuOpen ? 'md:w-20 md:hover:w-64' : 'md:w-64'}
          group overflow-hidden
        `}
      >
        {/* Cyan→blue vertical accent on the right edge */}
        <div className="pointer-events-none absolute top-0 right-0 w-[2px] h-full bg-gradient-to-b from-cyan-400/60 via-brand-blue/60 to-transparent"></div>
        {/* Subtle radial glow behind the logo area */}
        <div className="pointer-events-none absolute -top-24 -left-16 w-64 h-64 bg-cyan-400/10 rounded-full blur-3xl"></div>

        {/* ===================== LOGO HEADER ===================== */}
        <div className="relative h-16 flex items-center border-b border-[#1E3252] bg-gradient-to-r from-[#0B1B3A] to-[#0A1D45] overflow-hidden shrink-0">

          {/* Mobile header */}
          <div className="flex md:hidden items-center justify-between w-full px-4">
            <div className="flex items-center gap-2">
              <img
                src="/logo.png"
                alt="Data Obits Institute"
                className="w-8 h-8 object-contain flex-shrink-0 drop-shadow-[0_0_8px_rgba(34,211,238,0.5)]"
              />
              <div className="leading-tight">
                <p className="text-sm font-black tracking-tight text-white">Data Obits</p>
                <p className="text-[8px] font-bold uppercase tracking-[0.22em] text-cyan-300">Institute</p>
              </div>
            </div>
            <button
              className="text-brand-pale hover:text-white p-1 rounded-lg hover:bg-white/10 transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <X size={22} />
            </button>
          </div>

          {/* Desktop header */}
          <div className="hidden md:flex w-full h-full items-center justify-center group-hover:justify-start group-hover:px-5 transition-all duration-300">
            <div className="w-[80px] flex-shrink-0 flex items-center justify-center group-hover:w-auto group-hover:justify-start">
              <div className="relative">
                <img
                  src="/logo.png"
                  alt="Data Obits Institute"
                  className="w-9 h-9 object-contain drop-shadow-[0_0_10px_rgba(34,211,238,0.55)]"
                />
              </div>
            </div>
            <div className="hidden group-hover:flex flex-col leading-tight ml-2 whitespace-nowrap">
              <span className="text-sm font-black tracking-tight text-white">Data Obits</span>
              <span className="text-[8px] font-bold uppercase tracking-[0.22em] text-cyan-300">Institute</span>
            </div>
          </div>
        </div>

        {/* ===================== NAV GROUPS ===================== */}
        <nav className="relative flex-1 p-3 space-y-6 overflow-y-auto overflow-x-hidden custom-scrollbar">
          {navGroups.map((group, idx) => (
            <div key={idx}>
              <p
                className={`
                  flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] mb-2 pl-3 whitespace-nowrap
                  opacity-100 md:opacity-0 group-hover:opacity-100 transition-opacity duration-300
                  ${group.title === 'Admin Area' ? 'text-cyan-300' : 'text-rose-400'}
                `}
              >
                <span
                  className={`inline-block w-1.5 h-1.5 rounded-full ${
                    group.title === 'Admin Area' ? 'bg-cyan-300 shadow-[0_0_8px_rgba(34,211,238,0.9)]' : 'bg-rose-400 shadow-[0_0_8px_rgba(244,63,94,0.8)]'
                  }`}
                ></span>
                {group.title}
              </p>

              <div className="space-y-1">
                {group.items.map((item) => {
                  const isActive =
                    location.pathname === item.path ||
                    (item.path !== '/app/dashboard' && location.pathname.startsWith(item.path));

                  return (
                    <Link
                      key={item.name}
                      to={item.path}
                      title={item.name}
                      className={`
                        relative flex items-center gap-4 rounded-xl p-3 text-sm font-medium
                        transition-all duration-300 overflow-hidden group/item
                        ${isActive
                          ? 'bg-gradient-to-r from-brand-blue to-[#1a7ffb] text-white shadow-[0_0_20px_rgba(48,72,245,0.45)]'
                          : 'text-brand-pale hover:bg-white/5 hover:text-white'}
                      `}
                    >
                      {/* active left accent bar */}
                      {isActive && (
                        <span className="absolute left-0 top-2 bottom-2 w-[3px] rounded-full bg-cyan-300 shadow-[0_0_10px_rgba(34,211,238,0.9)]"></span>
                      )}
                      {/* hover radial highlight */}
                      <span className="pointer-events-none absolute inset-0 opacity-0 group-hover/item:opacity-100 transition-opacity duration-300 bg-[radial-gradient(circle_at_20%_50%,rgba(34,211,238,0.18),transparent_60%)]"></span>

                      <div
                        className={`
                          relative flex-shrink-0 transition-transform duration-300
                          ${isActive ? 'scale-110 drop-shadow-[0_0_6px_rgba(34,211,238,0.7)]' : 'group-hover/item:scale-110'}
                        `}
                      >
                        {item.icon}
                      </div>
                      <span className="relative opacity-100 md:opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
                        {item.name}
                      </span>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* ===================== SIGN OUT ===================== */}
        <div className="relative p-3 border-t border-[#1E3252] bg-[#0A1D45]/60 backdrop-blur-sm">
          <button
            onClick={handleLogout}
            title="Sign Out"
            className="flex items-center gap-4 w-full rounded-xl p-3 text-sm font-medium text-rose-300 hover:bg-rose-500/15 hover:text-rose-200 transition-all duration-300 group/logout"
          >
            <LogOut
              size={20}
              className="flex-shrink-0 transition-transform duration-300 group-hover/logout:scale-110"
            />
            <span className="opacity-100 md:opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
              Sign Out
            </span>
          </button>
        </div>
      </aside>

      {/* ===================== MAIN ===================== */}
      <main className="flex-1 flex flex-col overflow-hidden relative w-full">
        <header className="h-16 bg-white border-b border-brand-border flex items-center justify-between px-4 md:px-8 z-30 shadow-sm w-full">
          <div className="flex items-center gap-3">
            <button className="md:hidden p-2 -ml-2 text-brand-navy hover:bg-gray-100 rounded-lg transition-colors" onClick={() => setIsMobileMenuOpen(true)}>
              <Menu size={24} />
            </button>
            <div className="hidden md:block p-2 bg-blue-50 text-brand-blue rounded-lg">
              <LayoutDashboard size={20} />
            </div>
            <h1 className="text-lg md:text-xl font-black text-brand-navy tracking-tight truncate max-w-[200px] md:max-w-none">{pageTitle}</h1>
          </div>
          
          <div className="flex items-center gap-3 text-sm font-medium text-brand-text">
            <div className="relative">
              <button onClick={() => setShowNotifDropdown(!showNotifDropdown)} className="relative p-2 rounded-lg hover:bg-gray-100 transition-colors">
                <Bell size={20} className="text-brand-navy" />
                {unreadCount > 0 && (
                  <span className="absolute top-0 right-0 bg-red-500 text-white text-[9px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
                    {unreadCount > 9 ? '9+' : unreadCount}
                  </span>
                )}
              </button>

              {showNotifDropdown && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setShowNotifDropdown(false)}></div>
                  <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-2xl border border-brand-border z-50 overflow-hidden">
                    <div className="p-3 border-b border-gray-100 flex justify-between items-center bg-gray-50">
                      <span className="font-bold text-brand-navy text-sm">Notifications</span>
                      <button
                        onClick={async () => {
                          await api.post('/auth/notifications/mark-all-read/');
                          setNotifications(notifications.map(n => ({...n, is_read: true})));
                          setUnreadCount(0);
                        }}
                        className="text-[10px] font-bold text-brand-blue hover:underline flex items-center gap-1"
                      >
                        <CheckCheck size={12}/> Mark all read
                      </button>
                    </div>
                    <div className="max-h-96 overflow-y-auto">
                      {notifications.length === 0 ? (
                        <p className="p-6 text-center text-xs text-brand-muted">No notifications yet.</p>
                      ) : (
                        notifications.map((n: any) => (
                          <div
                            key={n.id}
                            onClick={async () => {
                              if (!n.is_read) {
                                await api.patch(`/auth/notifications/${n.id}/read/`);
                                setNotifications(notifications.map(x => x.id === n.id ? {...x, is_read: true} : x));
                                setUnreadCount(Math.max(0, unreadCount - 1));
                              }
                              if (n.target_url) navigate(n.target_url);
                              setShowNotifDropdown(false);
                            }}
                            className={`p-3 border-b border-gray-50 hover:bg-gray-50 cursor-pointer ${!n.is_read ? 'bg-blue-50/50' : ''}`}
                          >
                            <div className="flex items-start gap-2">
                              {!n.is_read && <div className="w-2 h-2 rounded-full bg-brand-blue mt-1.5 flex-shrink-0"></div>}
                              <div className="flex-1">
                                <p className="text-xs font-bold text-brand-navy">{n.title}</p>
                                <p className="text-[11px] text-brand-muted mt-0.5 line-clamp-2">{n.message}</p>
                                <p className="text-[9px] text-gray-400 mt-1">{new Date(n.created_at).toLocaleDateString()}</p>
                              </div>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                    <div className="p-2 bg-gray-50 text-center">
                      <Link to="/app/notifications" className="text-xs font-bold text-brand-blue hover:underline">View all notifications</Link>
                    </div>
                  </div>
                </>
              )}
            </div>

            <span className="hidden sm:block bg-gray-100 px-3 py-1.5 rounded-lg border border-gray-200 text-brand-muted text-xs">
              Welcome, <strong className="text-brand-navy">{displayName}</strong>
            </span>
          </div>
        </header>
        
        <div className="flex-1 overflow-y-auto p-4 md:p-8 custom-scrollbar">
          <Outlet />
        </div>
      </main>

      <InstallPWA />
    </div>
  );
}
