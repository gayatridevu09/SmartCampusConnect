import React from 'react';
import { 
  Calendar, Clock, ArrowRight, Sparkles, PlusCircle, 
  Bot, FileText, MapPin, ChevronRight, UserCheck, 
  Activity, Bell, ShieldCheck 
} from 'lucide-react';
import { useCampus } from '../../context/CampusContext';
import { Campus3DIsometricHero } from '../common/CampusIllustrations';

export const StudentDashboard = () => {
  const { 
    studentProfile, 
    todayClasses, 
    attendanceSummary, 
    upcomingAssignments, 
    announcements, 
    issues, 
    setActiveTab, 
    setIsReportModalOpen,
    setSelectedIssue 
  } = useCampus();

  // Student's latest reported issues
  const recentIssues = issues.slice(0, 3);
  const activeIssuesCount = issues.filter(i => i.status !== 'Resolved').length;

  return (
    <div className="space-y-6">
      
      {/* Welcome Banner with 3D Isometric Campus Illustration */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border border-purple-500/30 text-white p-6 sm:p-8 shadow-xl">
        {/* Glow backdrop */}
        <div className="absolute -right-20 -top-20 w-80 h-80 bg-gradient-to-br from-cyan-500/20 via-purple-600/20 to-transparent rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-cyan-300 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              <span>Smart Campus Student Portal</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              Welcome back, {studentProfile.name.split(' ')[0]} 👋
            </h1>
            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
              {studentProfile.program} • {studentProfile.semester}. You have 2 classes remaining today and {activeIssuesCount} ongoing campus requests.
            </p>

            <div className="flex flex-wrap sm:flex-nowrap gap-3 pt-2">
              <button
                onClick={() => setIsReportModalOpen(true)}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-500 hover:from-purple-500 hover:to-cyan-400 text-white font-bold text-xs sm:text-sm shadow-md shadow-purple-900/30 transition-all duration-200"
              >
                <PlusCircle className="w-4 h-4 text-cyan-200" />
                <span>Report Campus Issue</span>
              </button>
              <button
                onClick={() => setActiveTab('copilot')}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-purple-500/30 text-cyan-300 font-bold text-xs sm:text-sm transition-all duration-200"
              >
                <Bot className="w-4 h-4 text-purple-400" />
                <span>Ask Campus Copilot</span>
              </button>
            </div>
          </div>

          {/* 3D Isometric Campus Illustration */}
          <div className="w-full lg:w-96 shrink-0 flex items-center justify-center">
            <Campus3DIsometricHero className="w-full max-w-sm h-44" />
          </div>
        </div>
      </div>

      {/* Top Metric Cards in Navy & Cyan/Purple Theme */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Attendance Card */}
        <div className="bg-slate-900/90 rounded-2xl p-5 border border-indigo-950/80 shadow-md flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">
              Overall Attendance
            </span>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-extrabold text-white">{studentProfile.overallAttendance}%</span>
              <span className="text-[11px] font-bold text-cyan-300 bg-cyan-500/10 px-2 py-0.5 rounded-full border border-cyan-500/30">
                Safe
              </span>
            </div>
            <p className="text-[11px] text-slate-500 mt-1">Min. Required: 75%</p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/30 text-purple-400 flex items-center justify-center shrink-0">
            <UserCheck className="w-6 h-6" />
          </div>
        </div>

        {/* Classes Today */}
        <div className="bg-slate-900/90 rounded-2xl p-5 border border-indigo-950/80 shadow-md flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">
              Classes Today
            </span>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-extrabold text-white">{todayClasses.length} Sessions</span>
            </div>
            <p className="text-[11px] text-cyan-400 mt-1">Next: Lab 3 (1:30 PM)</p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 flex items-center justify-center shrink-0">
            <Clock className="w-6 h-6" />
          </div>
        </div>

        {/* Upcoming Assignments */}
        <div className="bg-slate-900/90 rounded-2xl p-5 border border-indigo-950/80 shadow-md flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">
              Assignments Due
            </span>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-extrabold text-white">{upcomingAssignments.length} Pending</span>
            </div>
            <p className="text-[11px] text-amber-400 mt-1">Earliest in 4 days</p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400 flex items-center justify-center shrink-0">
            <FileText className="w-6 h-6" />
          </div>
        </div>

        {/* Reported Issues Card (Clickable) */}
        <div 
          onClick={() => setActiveTab('issues')}
          title="Click to view all reported campus issues"
          className="bg-slate-900/90 rounded-2xl p-5 border border-indigo-950/80 shadow-md flex items-center justify-between cursor-pointer hover:border-cyan-500/40 hover:shadow-cyan-950/20 transition-all group"
        >
          <div>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1 group-hover:text-cyan-300 transition-colors">
              My Active Issues
            </span>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-extrabold text-white">{activeIssuesCount}</span>
              <span className="text-xs text-slate-500">of {issues.length} total</span>
            </div>
            <p className="text-[11px] text-cyan-300 mt-1 flex items-center gap-1 font-medium">
              <span>{issues.filter(i => i.status === 'Resolved').length} resolved</span>
              <span className="text-[10px] text-slate-500 group-hover:text-cyan-300 group-hover:translate-x-0.5 transition-all">&rarr;</span>
            </p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/30 text-cyan-400 group-hover:bg-cyan-500/20 transition-colors flex items-center justify-center shrink-0">
            <Activity className="w-6 h-6" />
          </div>
        </div>

      </div>

      {/* Main Grid: Schedule & Attendance (Left) + Announcements & Issues (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Left Column (2 Cols wide) */}
        <div className="lg:col-span-2 space-y-6">

          {/* Today's Schedule Card */}
          <div className="bg-slate-900/90 rounded-2xl border border-indigo-950/80 p-5 shadow-md">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-cyan-400" />
                <h3 className="font-extrabold text-white text-base">Today's Class Schedule</h3>
              </div>
              <span className="text-xs font-semibold text-slate-400">
                Saturday, Oct 10, 2026
              </span>
            </div>

            <div className="divide-y divide-slate-800">
              {todayClasses.map((cls) => {
                let badgeClass = 'bg-slate-800 text-slate-400';
                if (cls.status === 'In Session') badgeClass = 'bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 animate-pulse';
                if (cls.status === 'Completed') badgeClass = 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/30';
                if (cls.status === 'Upcoming') badgeClass = 'bg-amber-500/10 text-amber-300 border border-amber-500/30';

                return (
                  <div key={cls.id} className="py-3.5 first:pt-1 last:pb-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-slate-800 text-cyan-300 border border-slate-700">
                          {cls.code}
                        </span>
                        <h4 className="font-bold text-white text-sm">{cls.title}</h4>
                      </div>
                      <div className="flex items-center gap-4 text-xs text-slate-400">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-slate-500" /> {cls.time}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-slate-500" /> {cls.room}
                        </span>
                        <span className="hidden md:inline">Faculty: {cls.instructor}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <span className={`text-xs px-2.5 py-1 rounded-full font-semibold ${badgeClass}`}>
                        {cls.status}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Attendance Breakdown */}
          <div className="bg-slate-900/90 rounded-2xl border border-indigo-950/80 p-5 shadow-md">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-extrabold text-white text-base">Course Attendance Summary</h3>
                <p className="text-xs text-slate-400">All subjects maintain safe compliance (&gt;75% mandatory)</p>
              </div>
              <span className="text-xs font-bold text-cyan-300 bg-cyan-500/10 px-2.5 py-1 rounded-lg border border-cyan-500/30">
                Overall: {studentProfile.overallAttendance}%
              </span>
            </div>

            <div className="space-y-3.5">
              {attendanceSummary.map((item) => (
                <div key={item.code} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-300">
                      {item.subject} <span className="font-mono text-slate-500">({item.code})</span>
                    </span>
                    <span className="font-bold text-white">
                      {item.attended}/{item.total} lectures ({item.percentage}%)
                    </span>
                  </div>
                  <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden border border-slate-800">
                    <div 
                      className={`h-full rounded-full transition-all duration-500 ${
                        item.percentage >= 85 ? 'bg-gradient-to-r from-purple-600 to-cyan-400' : 'bg-amber-400'
                      }`}
                      style={{ width: `${item.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right Column (1 Col wide) */}
        <div className="space-y-6">

          {/* Recent Campus Issues Tracker */}
          <div className="bg-slate-900/90 rounded-2xl border border-indigo-950/80 p-5 shadow-md">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Activity className="w-4 h-4 text-cyan-400" />
                <h3 className="font-extrabold text-white text-sm">Recent Campus Requests</h3>
              </div>
              <button
                onClick={() => setActiveTab('issues')}
                className="text-xs font-semibold text-cyan-400 hover:text-cyan-300 flex items-center gap-1"
              >
                View all <ArrowRight className="w-3 h-3" />
              </button>
            </div>

            <div className="space-y-3">
              {recentIssues.length === 0 ? (
                <div className="text-center py-6 text-slate-500 text-xs">
                  No issues reported yet. Click "Report Issue" to submit your first complaint.
                </div>
              ) : (
                recentIssues.map((issue) => {
                  let badge = 'bg-amber-500/10 text-amber-300 border border-amber-500/30';
                  if (issue.status === 'Assigned') badge = 'bg-purple-500/10 text-purple-300 border border-purple-500/30';
                  if (issue.status === 'In Progress') badge = 'bg-cyan-500/10 text-cyan-300 border border-cyan-500/30';
                  if (issue.status === 'Resolved') badge = 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/30';

                  return (
                    <div
                      key={issue.id}
                      onClick={() => setSelectedIssue(issue)}
                      className="p-3 bg-slate-950/70 hover:bg-slate-800/80 rounded-xl border border-slate-800 cursor-pointer transition-all"
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="font-mono text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-900 text-cyan-300 border border-slate-800">
                          {issue.id}
                        </span>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${badge}`}>
                          {issue.status}
                        </span>
                      </div>
                      <p className="text-xs font-bold text-white line-clamp-1">{issue.title}</p>
                      <div className="flex items-center justify-between text-[11px] text-slate-400 mt-1">
                        <span>{issue.building.split(' ')[0]} {issue.room}</span>
                        <span className="text-cyan-400 font-medium flex items-center gap-0.5">
                          Track <ChevronRight className="w-3 h-3" />
                        </span>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* Upcoming Assignments Card */}
          <div className="bg-slate-900/90 rounded-2xl border border-indigo-950/80 p-5 shadow-md">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-extrabold text-white text-sm">Upcoming Deadlines</h3>
              <span className="text-[11px] font-semibold text-slate-400">Next 14 days</span>
            </div>

            <div className="space-y-3">
              {upcomingAssignments.map((a) => (
                <div key={a.id} className="p-3 rounded-xl border border-slate-800 bg-slate-950/60">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <p className="text-xs font-bold text-white leading-tight">{a.title}</p>
                    <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-rose-500/10 text-rose-300 border border-rose-500/30 shrink-0">
                      {a.badge}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400">{a.subject}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Announcements Card */}
          <div className="bg-slate-900/90 rounded-2xl border border-indigo-950/80 p-5 shadow-md">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-1.5">
                <Bell className="w-4 h-4 text-cyan-400" />
                <h3 className="font-extrabold text-white text-sm">College Notices</h3>
              </div>
            </div>

            <div className="space-y-3">
              {announcements.map((anc) => (
                <div key={anc.id} className="p-3 rounded-xl border border-slate-800 bg-slate-950/60">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-purple-500/10 text-purple-300 border border-purple-500/30">
                      {anc.category}
                    </span>
                    <span className="text-[10px] text-slate-500">{anc.date}</span>
                  </div>
                  <p className="text-xs font-bold text-white mb-1">{anc.title}</p>
                  <p className="text-[11px] text-slate-400 leading-relaxed">{anc.summary}</p>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
