import React from 'react';
import { 
  Calendar, Clock, MapPin, PlusCircle, Users, Bot, Sparkles 
} from 'lucide-react';
import { useCampus } from '../../context/CampusContext';

export const FacultyDashboard = () => {
  const { 
    setIsReportModalOpen, 
    setActiveTab 
  } = useCampus();

  return (
    <div className="space-y-6">
      
      {/* Faculty Welcome Banner */}
      <div className="relative overflow-hidden bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border border-purple-500/30 text-white p-6 sm:p-8 rounded-2xl shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative z-10">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/20 text-cyan-300 border border-purple-500/30 text-xs font-semibold mb-2">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>Faculty & Department Portal</span>
          </span>
          <h1 className="text-2xl font-bold text-white">Welcome, Prof. Sandeep Roy</h1>
          <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-xl">
            Department of Computer Science & Engineering. You have 2 lectures scheduled today in Lecture Hall 2 and Lab 3.
          </p>
        </div>

        <div className="relative z-10 flex gap-3">
          <button
            onClick={() => setIsReportModalOpen(true)}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-500 hover:from-purple-500 hover:to-cyan-400 text-white font-bold text-xs sm:text-sm shadow-md shadow-purple-900/30 transition-all flex items-center gap-2"
          >
            <PlusCircle className="w-4 h-4 text-cyan-200" />
            <span>Report Classroom Issue</span>
          </button>
          <button
            onClick={() => setActiveTab('copilot')}
            className="px-4 py-2.5 rounded-xl bg-slate-900/90 hover:bg-slate-800 text-cyan-300 font-bold text-xs sm:text-sm border border-purple-500/30 transition-all flex items-center gap-2"
          >
            <Bot className="w-4 h-4 text-purple-400" />
            <span>Assistant</span>
          </button>
        </div>
      </div>

      {/* Teaching Schedule */}
      <div className="bg-slate-900 rounded-2xl border border-indigo-950/80 p-6 shadow-xl space-y-4 text-slate-100">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-cyan-400" />
            <h3 className="font-bold text-white text-base">Assigned Teaching Schedule</h3>
          </div>
          <span className="text-xs font-semibold text-slate-400">Semester V • Academic Year 2026</span>
        </div>

        <div className="divide-y divide-indigo-950/60">
          <div className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 border border-purple-500/30">
                  CS-304
                </span>
                <h4 className="font-bold text-white text-sm">Computer Networks & Protocols</h4>
              </div>
              <p className="text-xs text-slate-400 mt-1 flex flex-wrap items-center gap-3">
                <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5 text-cyan-400" /> 10:30 AM - 11:45 AM</span>
                <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-purple-400" /> Lecture Hall 2 (Block A)</span>
                <span className="flex items-center gap-1"><Users className="w-3.5 h-3.5 text-slate-400" /> 62 Students Enrolled</span>
              </p>
            </div>
            <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 self-start sm:self-center">
              Active Lecture
            </span>
          </div>

          <div className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700/60">
                  CS-308
                </span>
                <h4 className="font-bold text-white text-sm">Advanced Networks Practicals</h4>
              </div>
              <p className="text-xs text-slate-400 mt-1 flex flex-wrap items-center gap-3">
                <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5 text-cyan-400" /> 02:00 PM - 04:00 PM</span>
                <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-purple-400" /> Computer Lab 3 (Block B)</span>
                <span className="flex items-center gap-1"><Users className="w-3.5 h-3.5 text-slate-400" /> 30 Students Batch A</span>
              </p>
            </div>
            <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-500/20 text-amber-300 border border-amber-500/30 self-start sm:self-center">
              Upcoming Session
            </span>
          </div>
        </div>
      </div>

      {/* Facilities Status for Classrooms */}
      <div className="bg-slate-900 rounded-2xl border border-indigo-950/80 p-6 shadow-xl space-y-4 text-slate-100">
        <h3 className="font-bold text-white text-base">Classroom & Lab Operational Status</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl border border-amber-500/30 bg-amber-500/10 space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-bold text-sm text-amber-200">Lecture Hall 2 (Block A)</span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/40">
                Ticket Assigned
              </span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Notice: Ceiling Projector HDMI flickering report logged (CIQ-2026-102). AV crew scheduled for 12:00 PM.
            </p>
          </div>

          <div className="p-4 rounded-xl border border-cyan-500/30 bg-cyan-500/10 space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-bold text-sm text-cyan-200">Computer Lab 3 (Block B)</span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/40">
                In Progress
              </span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Notice: Wi-Fi signal drop issue (CIQ-2026-101) under repair by IT Support. Ethernet patch active.
            </p>
          </div>
        </div>
      </div>

    </div>
  );
};
