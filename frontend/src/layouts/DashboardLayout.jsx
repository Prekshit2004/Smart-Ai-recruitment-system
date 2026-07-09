import React, { useState } from 'react';
import { Outlet, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Briefcase, 
  Users, 
  Calendar, 
  BarChart3, 
  Settings, 
  Menu, 
  X, 
  Bell, 
  Search, 
  ChevronRight, 
  ChevronDown,
  LogOut, 
  User,
  Award,
  Brain,
  Layers,
  FolderOpen,
  ShieldAlert,
  Fingerprint,
  UserCheck
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';



export default function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);


  
  // Dynamic Role & Profile parameters loaded from successful authentication
  const [userRole] = useState(() => {
    return localStorage.getItem('user_role') || 'Admin';
  });
  
  const [userName] = useState(() => {
    return localStorage.getItem('user_name') || 'Prekshit Jain';
  });

  const [userEmail] = useState(() => {
    return localStorage.getItem('user_email') || 'prekshit.j@talentsphere.ai';
  });

  const userInitials = userName.split(' ').map(n => n[0]).join('');

  // Collapsible sub-menu states
  const [openSubMenus, setOpenSubMenus] = useState({
    Organization: false,
    Jobs: false,
    Candidates: false,
    Recruitment: false,
    Interviews: false,
    Offers: false,
    Analytics: false
  });

  const navigate = useNavigate();
  const location = useLocation();

  React.useEffect(() => {
    const isLoggedIn = localStorage.getItem('is_logged_in');
    if (isLoggedIn !== 'true') {
      navigate('/login');
    }
  }, [navigate]);

  // Navigation schema annotated with authorized roles
  const navItems = [
    { 
      name: 'Dashboard', 
      path: '/admin/dashboard', 
      icon: LayoutDashboard,
      roles: ['Admin', 'Recruiter', 'Hiring Manager'] 
    },
    { 
      name: 'Organization', 
      icon: Layers,
      roles: ['Admin'],
      subItems: [
        { name: 'Departments', path: '/organization/departments' },
        { name: 'Hiring Teams', path: '/organization/teams' },
        { name: 'Recruiters', path: '/organization/recruiters' }
      ]
    },
    {
      name: 'User Management',
      path: '/admin/users',
      icon: UserCheck,
      roles: ['Admin']
    },
    { 
      name: 'Job Management', 
      icon: Briefcase,
      roles: ['Admin', 'Recruiter'],
      subItems: [
        { name: 'Create Job', path: '/jobs/create' },
        { name: 'Active Jobs', path: '/jobs' },
        { name: 'Archived Jobs', path: '/jobs/archived' }
      ]
    },
    { 
      name: 'Candidates', 
      icon: Users,
      roles: ['Admin', 'Recruiter', 'Hiring Manager'],
      subItems: [
        { name: 'Candidate List', path: '/candidates' }
      ]
    },
    { 
      name: 'Recruitment', 
      icon: FolderOpen,
      roles: ['Admin', 'Recruiter'],
      subItems: [
        { name: 'Resume Upload', path: '/resumes/upload' },
        { name: 'AI Resume Analysis', path: '/resumes/analyse' }
      ]
    },
    { 
      name: 'Interviews', 
      icon: Calendar,
      roles: ['Admin', 'Recruiter', 'Hiring Manager'],
      subItems: [
        { name: 'Schedule Interview', path: '/interviews' },
        { name: 'Interview Calendar', path: '/interviews/calendar' },
        { name: 'Feedback Log', path: '/interviews/feedback' }
      ]
    },
    { 
      name: 'Offers', 
      icon: Award,
      roles: ['Admin', 'Recruiter'],
      subItems: [
        { name: 'Generate Offer', path: '/offers/generate' },
        { name: 'Offer History', path: '/offers/history' }
      ]
    },
    { 
      name: 'AI Assistant', 
      path: '/ai-assistant', 
      icon: Brain,
      roles: ['Admin', 'Recruiter', 'Hiring Manager'] 
    },
    { 
      name: 'Analytics', 
      icon: BarChart3,
      roles: ['Admin', 'Recruiter'],
      subItems: [
        { name: 'Hiring Dashboard', path: '/analytics/hiring' },
        { name: 'Diversity Dashboard', path: '/bias-dashboard' },
        { name: 'Recruiter Performance', path: '/analytics/performance' }
      ]
    },
    {
      name: 'Audit Logs',
      path: '/admin/audit-logs',
      icon: Fingerprint,
      roles: ['Admin']
    },
    { 
      name: 'Settings', 
      path: '/settings', 
      icon: Settings,
      roles: ['Admin'] 
    },
  ];

  const handleSignOut = () => {
    localStorage.removeItem('is_logged_in');
    localStorage.removeItem('user_role');
    localStorage.removeItem('user_name');
    localStorage.removeItem('user_email');
    navigate('/login');
  };

  const toggleSubMenu = (menuName) => {
    setOpenSubMenus(prev => ({
      ...prev,
      [menuName]: !prev[menuName]
    }));
  };

  const getPageTitle = () => {
    for (const item of navItems) {
      if (item.path === '/admin/dashboard' && location.pathname === '/admin/dashboard') return 'Dashboard';
      if (item.path && item.path !== '/' && location.pathname.startsWith(item.path)) {
        return item.name;
      }
      if (item.subItems) {
        const matchedSub = item.subItems.find(sub => location.pathname === sub.path);
        if (matchedSub) {
          return `${item.name} / ${matchedSub.name}`;
        }
      }
    }
    if (location.pathname === '/notifications') return 'Notifications';
    return 'AI Recruitment System';
  };

  // Filter navigation items by active user role
  const renderNavList = () => {
    const filteredItems = navItems.filter(item => item.roles.includes(userRole));

    return filteredItems.map((item) => {
      const Icon = item.icon;
      
      if (item.subItems) {
        const isExpanded = openSubMenus[item.name];
        const hasActiveSub = item.subItems.some(sub => location.pathname === sub.path);

        return (
          <div key={item.name} className="space-y-1">
            <button
              onClick={() => toggleSubMenu(item.name)}
              className={`w-full flex items-center justify-between px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                hasActiveSub 
                  ? 'bg-slate-50 text-slate-800 font-semibold' 
                  : 'text-slate-500 hover:bg-slate-50/50 hover:text-slate-800'
              }`}
            >
              <div className="flex items-center space-x-3.5 truncate">
                <Icon className="h-4.5 w-4.5 shrink-0 text-slate-400" />
                <span className="truncate">{item.name}</span>
              </div>
              {isExpanded ? (
                <ChevronDown className="h-4 w-4 text-slate-400 shrink-0" />
              ) : (
                <ChevronRight className="h-4 w-4 text-slate-400 shrink-0" />
              )}
            </button>

            <AnimatePresence initial={false}>
              {isExpanded && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2, ease: 'easeInOut' }}
                  className="overflow-hidden pl-7 space-y-1"
                >
                  {item.subItems.map((sub) => (
                    <NavLink
                      key={sub.name}
                      to={sub.path}
                      onClick={() => setSidebarOpen(false)}
                      className={({ isActive }) =>
                        `flex items-center space-x-3 px-4 py-2 rounded-lg text-xs font-semibold transition-all duration-200 ${
                          isActive
                            ? 'text-brand-600 bg-brand-50/40 font-bold border-l-2 border-brand-500'
                            : 'text-slate-450 hover:bg-slate-50 hover:text-slate-700'
                        }`
                      }
                    >
                      <span className="truncate">{sub.name}</span>
                    </NavLink>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      }

      return (
        <NavLink
          key={item.name}
          to={item.path}
          onClick={() => setSidebarOpen(false)}
          className={({ isActive }) =>
            `flex items-center space-x-3.5 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
              isActive
                ? 'bg-brand-50 text-brand-600 shadow-[inset_4px_0_0_0_#0c8de9]'
                : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'
            }`
          }
        >
          <Icon className="h-4.5 w-4.5 shrink-0" />
          <span className="truncate">{item.name}</span>
        </NavLink>
      );
    });
  };

  return (
    <div className="min-h-screen flex bg-slate-50/50">
      
      {/* Sidebar for Desktop */}
      <aside className="hidden xl:flex xl:w-72 xl:flex-col xl:fixed xl:inset-y-0 z-20 border-r border-slate-100 bg-white">
        <div className="flex h-20 items-center justify-between px-6 border-b border-slate-50">
          <div className="flex items-center space-x-3">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-brand-500 to-brand-600 flex items-center justify-center shadow-active">
              <Briefcase className="h-4.5 w-4.5 text-white" />
            </div>
            <span className="font-display font-bold text-lg tracking-tight text-slate-900">
              TalentSphere <span className="text-brand-500 font-light">AI</span>
            </span>
          </div>
        </div>

        <nav className="flex-1 space-y-1 px-4 py-6 overflow-y-auto">
          {renderNavList()}
        </nav>

        <div className="p-4 border-t border-slate-100 bg-slate-50/40">
          <div className="flex items-center justify-between p-2 rounded-xl bg-white border border-slate-100 shadow-sm">
            <div className="flex items-center space-x-3 overflow-hidden">
              <div className="h-9 w-9 rounded-lg bg-brand-100 flex items-center justify-center text-brand-605 font-bold text-xs shrink-0">
                {userInitials}
              </div>
              <div className="text-left overflow-hidden">
                <p className="text-xs font-bold text-slate-800 truncate">{userName}</p>
                <p className="text-[10px] text-slate-400 truncate">Role: {userRole}</p>
              </div>
            </div>
            <button 
              onClick={handleSignOut} 
              className="p-1.5 text-slate-405 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors shrink-0"
              title="Sign Out"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {sidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.3 }}
              exit={{ opacity: 0 }}
              onClick={() => setSidebarOpen(false)}
              className="fixed inset-0 bg-black z-30 xl:hidden"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed inset-y-0 left-0 w-72 bg-white z-40 flex flex-col xl:hidden shadow-2xl"
            >
              <div className="flex h-20 items-center justify-between px-6 border-b border-slate-100">
                <div className="flex items-center space-x-3">
                  <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-brand-500 to-brand-600 flex items-center justify-center">
                    <Briefcase className="h-4.5 w-4.5 text-white" />
                  </div>
                  <span className="font-display font-bold text-lg tracking-tight text-slate-900">
                    TalentSphere <span className="text-brand-500 font-light">AI</span>
                  </span>
                </div>
                <button
                  onClick={() => setSidebarOpen(false)}
                  className="p-1.5 rounded-lg text-slate-405 hover:bg-slate-50 hover:text-slate-600 focus-ring"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav className="flex-1 space-y-1 px-4 py-6 overflow-y-auto">
                {renderNavList()}
              </nav>

              <div className="p-4 border-t border-slate-100">
                <div className="flex items-center justify-between p-2 rounded-xl bg-slate-50 border border-slate-100">
                  <div className="flex items-center space-x-3">
                    <div className="h-9 w-9 rounded-lg bg-brand-100 flex items-center justify-center text-brand-600 font-bold text-xs shrink-0">
                      {userInitials}
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-800">{userName}</p>
                      <p className="text-[10px] text-slate-405">Role: {userRole}</p>
                    </div>
                  </div>
                  <button 
                    onClick={handleSignOut} 
                    className="p-1.5 text-slate-405 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors shrink-0"
                  >
                    <LogOut className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main content viewport */}
      <div className="flex-1 flex flex-col xl:pl-72 min-w-0">
        
        {/* Header bar */}
        <header className="sticky top-0 z-10 flex h-20 bg-white/80 backdrop-blur-md border-b border-slate-100 px-6 xl:px-8 items-center justify-between">
          
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setSidebarOpen(true)}
              className="p-2 -ml-2 rounded-xl text-slate-500 hover:bg-slate-50 hover:text-slate-700 xl:hidden focus-ring"
            >
              <Menu className="h-5 w-5" />
            </button>

            <div className="hidden sm:flex items-center space-x-2 text-sm">
              <span className="text-slate-400 font-medium">Console</span>
              <ChevronRight className="h-3 w-3 text-slate-300" />
              <span className="text-slate-850 font-bold">{getPageTitle()}</span>
            </div>
          </div>

          {/* Quick actions */}
          <div className="flex items-center space-x-4">
            
            <div className="hidden md:flex items-center relative">
              <Search className="h-4 w-4 text-slate-400 absolute left-3 pointer-events-none" />
              <input
                type="text"
                placeholder="Search console..."
                className="w-42 pl-9 pr-4 py-2 border border-slate-200 rounded-input text-xs focus-ring bg-slate-50/50 hover:bg-slate-50 focus:bg-white focus:border-brand-400 transition-all"
              />
            </div>

            <button 
              onClick={() => navigate('/notifications')}
              className="p-2.5 rounded-xl border border-slate-105 text-slate-500 hover:bg-slate-50 hover:text-brand-500 transition-all relative focus-ring"
            >
              <Bell className="h-4 w-4" />
              <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-rose-500 border border-white" />
            </button>



            <div className="relative">
              <button 
                onClick={() => setShowProfileMenu(!showProfileMenu)}
                className="flex items-center space-x-2.5 p-1 rounded-full hover:bg-slate-50 transition-all focus-ring"
              >
                <div className="h-8.5 w-8.5 rounded-full bg-brand-100 border border-brand-200 flex items-center justify-center text-brand-700 font-bold text-xs shadow-sm">
                  {userInitials}
                </div>
                <span className="hidden md:inline text-xs font-semibold text-slate-700">{userName}</span>
              </button>

              <AnimatePresence>
                {showProfileMenu && (
                  <>
                    <div className="fixed inset-0 z-10" onClick={() => setShowProfileMenu(false)} />
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      transition={{ duration: 0.15 }}
                      className="absolute right-0 mt-2 w-52 bg-white rounded-xl shadow-lg border border-slate-100 py-1.5 z-20"
                    >
                      <div className="px-4 py-2 border-b border-slate-100 text-left">
                        <p className="text-xs font-bold text-slate-800">{userName}</p>
                        <p className="text-[10px] text-slate-400">{userEmail}</p>
                      </div>
                      <button 
                        onClick={() => { setShowProfileMenu(false); navigate('/settings'); }}
                        className="w-full text-left px-4 py-2 text-xs text-slate-655 hover:bg-slate-50 flex items-center space-x-2"
                      >
                        <User className="h-3.5 w-3.5" />
                        <span>Profile & Security</span>
                      </button>
                      <button 
                        onClick={() => { setShowProfileMenu(false); navigate('/settings'); }}
                        className="w-full text-left px-4 py-2 text-xs text-slate-655 hover:bg-slate-50 flex items-center space-x-2"
                      >
                        <Settings className="h-3.5 w-3.5" />
                        <span>Account Configurations</span>
                      </button>
                      <div className="border-t border-slate-100 my-1" />
                      <button 
                        onClick={() => { setShowProfileMenu(false); handleSignOut(); }}
                        className="w-full text-left px-4 py-2 text-xs text-rose-605 hover:bg-rose-50 flex items-center space-x-2"
                      >
                        <LogOut className="h-3.5 w-3.5" />
                        <span>Sign Out</span>
                      </button>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>
          </div>
        </header>

        {/* Viewport for sub-pages */}
        <main className="flex-1 p-6 xl:p-8 overflow-y-auto">
          <div className="max-w-7xl mx-auto">
            <Outlet />
          </div>
        </main>

      </div>
    </div>
  );
}
