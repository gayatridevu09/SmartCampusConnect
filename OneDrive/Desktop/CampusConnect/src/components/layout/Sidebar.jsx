import { 
  LayoutDashboard, PlusCircle, ListTodo, Bot, 
  BarChart3, ShieldCheck, BookOpen, Database, LogOut 
} from 'lucide-react';
import { useCampus } from '../../context/CampusContext';

export const Sidebar = () => {
  const { 
    currentRole, 
    activeTab, 
    setActiveTab, 
    issues, 
    isSupabaseConfigured,
    isSupabaseConnected, 
    supabaseConnectionStatus, 
    logout 
  } = useCampus();

  const myIssuesCount = issues.length;
  const unresolvedCount = issues.filter((i) => i.status !== 'Resolved').length;

  const studentNav = [
    { id: 'dashboard', label: 'Overview Dashboard', icon: LayoutDashboard },
    { id: 'report', label: 'Report an Issue', icon: PlusCircle, badge: 'New' },
    { id: 'issues', label: 'My Issues & Tracking', icon: ListTodo, count: myIssuesCount },
    { id: 'copilot', label: 'Campus Copilot', icon: Bot, isSpecial: true }
  ];

  const adminNav = [
    { id: 'pulse', label: 'Campus Pulse Analytics', icon: BarChart3, badge: 'Live' },
    { id: 'management', label: 'Issue Management', icon: ShieldCheck, count: unresolvedCount, countAlert: true },
    { id: 'copilot', label: 'Campus Copilot', icon: Bot, isSpecial: true }
  ];

  const facultyNav = [
    { id: 'dashboard', label: 'Faculty Overview', icon: BookOpen },
    { id: 'report', label: 'Report Facility Issue', icon: PlusCircle },
    { id: 'copilot', label: 'Campus Copilot', icon: Bot, isSpecial: true }
  ];

  const navItems = currentRole === 'student' ? studentNav : currentRole === 'admin' ? adminNav : facultyNav;

  return (
    <aside className="w-64 shrink-0 bg-slate-900/90 border-r border-indigo-950/80 hidden md:flex flex-col justify-between py-6 px-4">
      <div className="space-y-6">
        {/* Role Header Banner in Electric Purple / Cyan Theme */}
        <div className={`p-3.5 rounded-xl border relative overflow-hidden ${
          currentRole === 'student' 
            ? 'bg-gradient-to-br from-purple-950/60 via-slate-900 to-indigo-950/60 border-purple-500/30 text-white'
            : currentRole === 'admin'
            ? 'bg-gradient-to-br from-cyan-950/60 via-slate-900 to-indigo-950/60 border-cyan-500/30 text-white'
            : 'bg-gradient-to-br from-teal-950/60 via-slate-900 to-indigo-950/60 border-teal-500/30 text-white'
        }`}>
          <div className="flex items-center justify-between mb-1">
            <span className="text-[10px] font-bold tracking-wider uppercase text-cyan-300">
              Active Environment
            </span>
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
          </div>
          <p className="text-sm font-extrabold capitalize text-white">
            {currentRole === 'student' ? 'Student Workspace' : currentRole === 'admin' ? 'Facilities Admin Desk' : 'Faculty Workspace'}
          </p>
          <p className="text-[11px] text-slate-400 mt-0.5">
            {currentRole === 'student' ? 'Academics & Complaint Tracking' : 'Campus Ops & Resolution Engine'}
          </p>
        </div>

        {/* Navigation Items */}
        <nav className="space-y-1.5">
          <p className="text-[11px] font-bold tracking-wider text-slate-500 uppercase px-3 mb-2">
            Navigation Menu
          </p>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;

            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all duration-200 ${
                  isActive
                    ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-md shadow-purple-900/30'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/70'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className={`w-4 h-4 ${isActive ? 'text-cyan-200' : item.isSpecial ? 'text-cyan-400' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                </div>

                <div className="flex items-center gap-1.5">
                  {item.badge && (
                    <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold ${
                      isActive ? 'bg-white/20 text-white' : 'bg-purple-500/20 text-purple-300 border border-purple-500/30'
                    }`}>
                      {item.badge}
                    </span>
                  )}
                  {item.count !== undefined && (
                    <span className={`text-[11px] px-2 py-0.5 rounded-full font-bold ${
                      isActive
                        ? 'bg-white/20 text-white'
                        : item.countAlert && item.count > 0
                        ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                        : 'bg-slate-800 text-slate-400'
                    }`}>
                      {item.count}
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Footer Info Card with Supabase / LocalStorage Indicator */}
      <div className="p-3.5 bg-slate-950/70 border border-indigo-950 rounded-xl space-y-2">
        <div className="flex items-center justify-between text-[11px] font-semibold text-slate-300">
          <span className="flex items-center gap-1.5">
            <span className={`w-2 h-2 rounded-full ${
              isSupabaseConnected 
                ? 'bg-emerald-400' 
                : supabaseConnectionStatus === 'testing'
                ? 'bg-amber-400 animate-ping'
                : 'bg-cyan-400'
            }`} />
            {isSupabaseConnected ? 'Supabase Connected' : 'LocalStorage Cache'}
          </span>
          <span className="text-cyan-400 font-mono text-[10px]">{issues.length} Tickets</span>
        </div>
        <p className="text-[11px] text-slate-500 leading-snug">
          {isSupabaseConnected 
            ? 'Connected to Supabase PostgreSQL database.' 
            : 'Demo data persists in your browser session. Refresh anytime safely.'}
        </p>
      </div>

      {/* Logout Action */}
      <button
        onClick={logout}
        className="w-full flex items-center justify-center gap-2 p-2.5 rounded-xl border border-rose-500/20 bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 hover:text-white text-xs font-semibold transition-all cursor-pointer"
      >
        <LogOut className="w-4 h-4" />
        <span>Sign Out / Lock Portal</span>
      </button>
    </aside>
  );
};
