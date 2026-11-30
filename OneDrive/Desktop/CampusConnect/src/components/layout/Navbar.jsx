import { 
  ShieldCheck, GraduationCap, Users, RefreshCw, PlusCircle, 
  Building2, Lock, Database, Sparkles, LogOut 
} from 'lucide-react';
import { useCampus } from '../../context/CampusContext';

export const Navbar = () => {
  const { 
    currentRole, 
    switchRole, 
    resetToDemoData, 
    setIsReportModalOpen,
    setIsAuthModalOpen,
    studentProfile,
    issues,
    isSupabaseConfigured,
    isSupabaseConnected,
    supabaseConnectionStatus,
    authUser,
    logout 
  } = useCampus();

  const unresolvedCount = issues.filter((i) => i.status !== 'Resolved').length;

  return (
    <header className="sticky top-0 z-40 bg-slate-900/95 backdrop-blur-md border-b border-indigo-950/80 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Brand & Tagline with Electric Purple & Cyan Gradient */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-600 via-indigo-600 to-cyan-500 flex items-center justify-center text-white shadow-md shadow-purple-900/30">
            <Building2 className="w-5 h-5 text-cyan-200" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xl font-extrabold tracking-tight text-white">
                Campus<span className="text-cyan-400">IQ</span>
              </span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-gradient-to-r from-purple-500/20 to-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                v1.2 Pro
              </span>
            </div>
            <p className="text-[11px] text-slate-400 font-medium hidden sm:block">
              One Campus. One Intelligent System.
            </p>
          </div>
        </div>

        {/* Center: Prominent Role Switcher */}
        <div className="flex items-center bg-slate-950/80 p-1 rounded-xl border border-indigo-950 shadow-inner">
          <button
            onClick={() => switchRole('student')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200 ${
              currentRole === 'student'
                ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-sm shadow-purple-900/40'
                : 'text-slate-400 hover:text-white hover:bg-slate-900'
            }`}
          >
            <GraduationCap className="w-3.5 h-3.5 text-purple-300" />
            <span>Student View</span>
          </button>

          <button
            onClick={() => switchRole('admin')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200 ${
              currentRole === 'admin'
                ? 'bg-gradient-to-r from-indigo-600 to-cyan-600 text-white shadow-sm shadow-cyan-900/40'
                : 'text-slate-400 hover:text-white hover:bg-slate-900'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5 text-cyan-300" />
            <span>Admin View</span>
            {unresolvedCount > 0 && (
              <span className={`px-1.5 py-0.2 rounded-full text-[10px] font-bold ${
                currentRole === 'admin' ? 'bg-slate-950 text-cyan-300 border border-cyan-500/40' : 'bg-rose-500 text-white'
              }`}>
                {unresolvedCount}
              </span>
            )}
          </button>

          <button
            onClick={() => switchRole('faculty')}
            className={`hidden md:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200 ${
              currentRole === 'faculty'
                ? 'bg-gradient-to-r from-cyan-600 to-teal-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-white hover:bg-slate-900'
            }`}
          >
            <Users className="w-3.5 h-3.5 text-teal-300" />
            <span>Faculty View</span>
          </button>
        </div>

        {/* Right side actions */}
        <div className="flex items-center gap-2.5">
          {/* Supabase Connection Status / Account Pill */}
          <button
            onClick={() => setIsAuthModalOpen(true)}
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-indigo-500/30 bg-slate-950/70 hover:bg-slate-800 text-xs font-semibold text-slate-300 hover:text-white transition-all"
            title={
              isSupabaseConnected
                ? 'Supabase Connected (Live PostgreSQL Database)'
                : supabaseConnectionStatus === 'testing'
                ? 'Verifying database query...'
                : supabaseConnectionStatus === 'error'
                ? 'Database error (Demo Fallback Active)'
                : 'Demo Mode (Supabase not configured in .env)'
            }
          >
            {isSupabaseConnected ? (
              <>
                <Database className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-emerald-300 font-bold">Supabase Connected</span>
              </>
            ) : supabaseConnectionStatus === 'testing' ? (
              <>
                <Database className="w-3.5 h-3.5 text-cyan-400 animate-spin" />
                <span className="text-cyan-300">Connecting...</span>
              </>
            ) : (
              <>
                <Lock className="w-3.5 h-3.5 text-amber-400" />
                <span>{authUser ? 'Demo Account' : 'Demo Mode'}</span>
              </>
            )}
          </button>

          {/* Quick Report Issue Button */}
          <button
            onClick={() => setIsReportModalOpen(true)}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-500 hover:from-purple-500 hover:to-cyan-400 text-white text-xs font-bold shadow-md shadow-purple-900/30 transition-all"
          >
            <PlusCircle className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Report Issue</span>
          </button>

          {/* Reset Demo Data Button */}
          <button
            onClick={resetToDemoData}
            title="Reset demo data to initial state"
            className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl border border-indigo-950 transition-all text-xs flex items-center gap-1"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span className="hidden lg:inline text-[11px] font-medium">Reset</span>
          </button>

          {/* User Persona Profile Pill */}
          <div className="hidden xl:flex items-center gap-2 pl-2 border-l border-slate-800">
            <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-purple-600 to-cyan-500 text-white font-bold text-xs flex items-center justify-center shadow-xs">
              {currentRole === 'student' ? studentProfile.avatar : currentRole === 'admin' ? 'AD' : 'FA'}
            </div>
            <div className="text-left text-xs leading-tight">
              <span className="font-semibold text-white block">
                {currentRole === 'student' ? studentProfile.name : currentRole === 'admin' ? 'Facilities Ops' : 'Prof. Sandeep Roy'}
              </span>
              <span className="text-[10px] text-slate-400">
                {currentRole === 'student' ? studentProfile.rollNo : currentRole === 'admin' ? 'Administrator' : 'Faculty Mentor'}
              </span>
            </div>
          </div>

          {/* Logout Button */}
          <button
            onClick={logout}
            title="Log out of CampusIQ"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-rose-500/30 bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 hover:text-white text-xs font-semibold transition-all cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Logout</span>
          </button>

        </div>

      </div>
    </header>
  );
};
