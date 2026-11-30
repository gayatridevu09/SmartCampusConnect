import React, { useState } from 'react';
import { CampusProvider, useCampus } from './context/CampusContext';
import { Navbar } from './components/layout/Navbar';
import { Sidebar } from './components/layout/Sidebar';
import { ToastContainer } from './components/common/Toast';
import { IssueDetailModal } from './components/common/IssueDetailModal';
import { StudentDashboard } from './components/student/StudentDashboard';
import { ReportIssueView } from './components/student/ReportIssueView';
import { IssueTrackingView } from './components/student/IssueTrackingView';
import { CampusPulseAnalytics } from './components/admin/CampusPulseAnalytics';
import { AdminIssueManagement } from './components/admin/AdminIssueManagement';
import { CampusCopilot } from './components/copilot/CampusCopilot';
import { FacultyDashboard } from './components/faculty/FacultyDashboard';
import { AuthModal } from './components/auth/AuthModal';
import { LoginPage } from './components/auth/LoginPage';
import { 
  Sparkles, CheckCircle2, X, 
  HelpCircle, ShieldCheck, LayoutDashboard, 
  PlusCircle, ListTodo, Bot, BarChart3 
} from 'lucide-react';

const MainContent = () => {
  const { 
    currentRole, 
    activeTab, 
    setActiveTab, 
    isReportModalOpen, 
    setIsReportModalOpen,
    isAuthModalOpen,
    setIsAuthModalOpen,
    isLoggedIn
  } = useCampus();

  const [showDemoGuide, setShowDemoGuide] = useState(false);

  // If user is not authenticated, display the Login page first
  if (!isLoggedIn) {
    return (
      <>
        <ToastContainer />
        <LoginPage />
      </>
    );
  }

  // Determine which component to render
  const renderCurrentView = () => {
    if (currentRole === 'student') {
      switch (activeTab) {
        case 'dashboard':
          return <StudentDashboard />;
        case 'report':
          return <ReportIssueView />;
        case 'issues':
          return <IssueTrackingView />;
        case 'copilot':
          return <CampusCopilot />;
        default:
          return <StudentDashboard />;
      }
    } else if (currentRole === 'admin') {
      switch (activeTab) {
        case 'pulse':
          return <CampusPulseAnalytics />;
        case 'management':
          return <AdminIssueManagement />;
        case 'copilot':
          return <CampusCopilot />;
        default:
          return <CampusPulseAnalytics />;
      }
    } else if (currentRole === 'faculty') {
      switch (activeTab) {
        case 'dashboard':
          return <FacultyDashboard />;
        case 'report':
          return <ReportIssueView />;
        case 'copilot':
          return <CampusCopilot />;
        default:
          return <FacultyDashboard />;
      }
    }
    return <StudentDashboard />;
  };

  return (
    <div className="min-h-screen bg-[#0b1120] flex flex-col text-slate-100 font-sans selection:bg-purple-500/30 selection:text-cyan-200">
      
      {/* Top Navbar */}
      <Navbar />

      {/* Main Workspace Layout */}
      <div className="flex-1 flex max-w-7xl w-full mx-auto">
        
        {/* Desktop Sidebar */}
        <Sidebar />

        {/* Content Area */}
        <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8">
          
          {/* Guided Demo Workflow Quick Helper Bar */}
          <div className="mb-6 p-3 sm:p-3.5 bg-gradient-to-r from-purple-950/80 via-slate-900 to-cyan-950/80 text-white rounded-2xl shadow-lg border border-purple-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-xl bg-purple-500/20 text-cyan-300 flex items-center justify-center shrink-0 border border-purple-500/40">
                <Sparkles className="w-4 h-4 text-cyan-400" />
              </span>
              <div>
                <p className="text-xs font-bold flex items-center gap-2">
                  <span>End-to-End Demo Journey Ready</span>
                  <span className="text-[10px] font-semibold px-2 py-0.2 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40">
                    Live Shared Data
                  </span>
                </p>
                <p className="text-[11px] text-slate-300 leading-snug">
                  1. Report Wi-Fi issue as Student ➔ 2. Switch to Admin & assign IT Support ➔ 3. Verify status updates & Pulse Analytics.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
              <button
                onClick={() => setShowDemoGuide(!showDemoGuide)}
                className="px-3 py-1.5 rounded-xl bg-purple-500/20 hover:bg-purple-500/30 text-cyan-200 text-xs font-semibold transition-all border border-purple-500/30 flex items-center gap-1.5"
              >
                <HelpCircle className="w-3.5 h-3.5 text-cyan-300" />
                <span>{showDemoGuide ? 'Hide Demo Guide' : '3-Min Demo Guide'}</span>
              </button>
            </div>
          </div>

          {/* Collapsible 3-Min Demo Guide */}
          {showDemoGuide && (
            <div className="mb-6 p-5 bg-slate-900/90 rounded-2xl border border-purple-500/30 shadow-xl space-y-3.5 animate-fade-in text-slate-200">
              <div className="flex items-center justify-between border-b border-indigo-950/80 pb-2">
                <h3 className="font-bold text-white text-sm flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                  Primary Acceptance Test Guide (PRD Section 8)
                </h3>
                <button
                  onClick={() => setShowDemoGuide(false)}
                  className="p-1 text-slate-400 hover:text-white rounded-lg"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                <div className="p-3 bg-slate-950/70 rounded-xl border border-purple-500/20 space-y-1">
                  <span className="font-bold text-purple-300 block">Step 1: Student Reporting</span>
                  <p className="text-slate-400 leading-relaxed">
                    Open <strong className="text-slate-200">Campus Copilot</strong> to query Wi-Fi reporting instructions, then click <strong className="text-slate-200">Report Issue</strong> to log a complaint with title, location, category, and priority.
                  </p>
                </div>
                <div className="p-3 bg-slate-950/70 rounded-xl border border-indigo-950 space-y-1">
                  <span className="font-bold text-cyan-300 block">Step 2: Admin Workflow</span>
                  <p className="text-slate-400 leading-relaxed">
                    Click <strong className="text-slate-200">Admin View</strong> in the top bar. Open <strong className="text-slate-200">Issue Management</strong>, assign the new ticket to <strong className="text-slate-200">IT Support</strong>, and move status to <strong className="text-slate-200">In Progress</strong>.
                  </p>
                </div>
                <div className="p-3 bg-slate-950/70 rounded-xl border border-cyan-500/20 space-y-1">
                  <span className="font-bold text-teal-300 block">Step 3: Pulse & Verification</span>
                  <p className="text-slate-400 leading-relaxed">
                    Check <strong className="text-slate-200">Campus Pulse Analytics</strong> to see updated counts and building hotspot metrics. Switch back to <strong className="text-slate-200">Student View</strong> to confirm instant status sync!
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Active Screen View */}
          {renderCurrentView()}

        </main>
      </div>

      {/* Mobile Bottom Navigation Bar */}
      <div className="md:hidden sticky bottom-0 z-40 bg-slate-900/95 backdrop-blur-md border-t border-indigo-950/80 px-4 py-2 flex items-center justify-around shadow-2xl">
        {currentRole === 'student' ? (
          <>
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`flex flex-col items-center gap-1 p-1 text-[10px] font-semibold ${
                activeTab === 'dashboard' ? 'text-cyan-400' : 'text-slate-400'
              }`}
            >
              <LayoutDashboard className="w-5 h-5" />
              <span>Dashboard</span>
            </button>
            <button
              onClick={() => setIsReportModalOpen(true)}
              className="flex flex-col items-center gap-1 p-1 text-[10px] font-semibold text-purple-400"
            >
              <PlusCircle className="w-5 h-5" />
              <span>Report</span>
            </button>
            <button
              onClick={() => setActiveTab('issues')}
              className={`flex flex-col items-center gap-1 p-1 text-[10px] font-semibold ${
                activeTab === 'issues' ? 'text-cyan-400' : 'text-slate-400'
              }`}
            >
              <ListTodo className="w-5 h-5" />
              <span>My Issues</span>
            </button>
            <button
              onClick={() => setActiveTab('copilot')}
              className={`flex flex-col items-center gap-1 p-1 text-[10px] font-semibold ${
                activeTab === 'copilot' ? 'text-cyan-400' : 'text-slate-400'
              }`}
            >
              <Bot className="w-5 h-5" />
              <span>Copilot</span>
            </button>
          </>
        ) : currentRole === 'faculty' ? (
          <>
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`flex flex-col items-center gap-1 p-1 text-[10px] font-semibold ${
                activeTab === 'dashboard' ? 'text-cyan-400' : 'text-slate-400'
              }`}
            >
              <LayoutDashboard className="w-5 h-5" />
              <span>Overview</span>
            </button>
            <button
              onClick={() => setIsReportModalOpen(true)}
              className="flex flex-col items-center gap-1 p-1 text-[10px] font-semibold text-purple-400"
            >
              <PlusCircle className="w-5 h-5" />
              <span>Report</span>
            </button>
            <button
              onClick={() => setActiveTab('copilot')}
              className={`flex flex-col items-center gap-1 p-1 text-[10px] font-semibold ${
                activeTab === 'copilot' ? 'text-cyan-400' : 'text-slate-400'
              }`}
            >
              <Bot className="w-5 h-5" />
              <span>Copilot</span>
            </button>
          </>
        ) : (
          <>
            <button
              onClick={() => setActiveTab('pulse')}
              className={`flex flex-col items-center gap-1 p-1 text-[10px] font-semibold ${
                activeTab === 'pulse' ? 'text-cyan-400' : 'text-slate-400'
              }`}
            >
              <BarChart3 className="w-5 h-5" />
              <span>Pulse</span>
            </button>
            <button
              onClick={() => setActiveTab('management')}
              className={`flex flex-col items-center gap-1 p-1 text-[10px] font-semibold ${
                activeTab === 'management' ? 'text-cyan-400' : 'text-slate-400'
              }`}
            >
              <ShieldCheck className="w-5 h-5" />
              <span>Issues</span>
            </button>
            <button
              onClick={() => setActiveTab('copilot')}
              className={`flex flex-col items-center gap-1 p-1 text-[10px] font-semibold ${
                activeTab === 'copilot' ? 'text-cyan-400' : 'text-slate-400'
              }`}
            >
              <Bot className="w-5 h-5" />
              <span>Copilot</span>
            </button>
          </>
        )}
      </div>

      {/* Global Modals & Notifications */}
      <ToastContainer />
      <IssueDetailModal />
      <AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} />
      
      {isReportModalOpen && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md animate-fade-in cursor-pointer"
          onClick={() => setIsReportModalOpen(false)}
        >
          <div 
            className="w-full max-w-2xl cursor-default"
            onClick={(e) => e.stopPropagation()}
          >
            <ReportIssueView isModal={true} onClose={() => setIsReportModalOpen(false)} />
          </div>
        </div>
      )}

    </div>
  );
};

export default function App() {
  return (
    <CampusProvider>
      <MainContent />
    </CampusProvider>
  );
}
