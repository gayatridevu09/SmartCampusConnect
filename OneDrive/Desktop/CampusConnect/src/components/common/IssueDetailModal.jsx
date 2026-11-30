import React, { useState } from 'react';
import { 
  X, MapPin, Calendar, Clock, AlertTriangle, ShieldCheck, 
  User, CheckCircle2 
} from 'lucide-react';
import { useCampus } from '../../context/CampusContext';

export const IssueDetailModal = () => {
  const { 
    selectedIssue, 
    setSelectedIssue, 
    currentRole, 
    departments, 
    assignDepartment, 
    updateStatus 
  } = useCampus();

  const [selectedDept, setSelectedDept] = useState('');
  const [adminNote, setAdminNote] = useState('');
  const [resolutionNote, setResolutionNote] = useState('');
  const [activeTab, setActiveTab] = useState('overview'); // 'overview' | 'timeline' | 'adminActions'

  if (!selectedIssue) return null;

  const issue = selectedIssue;

  const STATUS_STEPS = ['Submitted', 'Assigned', 'In Progress', 'Resolved'];
  const currentStepIndex = STATUS_STEPS.indexOf(issue.status);

  const getPriorityBadge = (priority) => {
    switch (priority) {
      case 'High':
        return <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/30">High Priority</span>;
      case 'Medium':
        return <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">Medium Priority</span>;
      case 'Low':
      default:
        return <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">Low Priority</span>;
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Resolved':
        return <span className="px-3 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Resolved</span>;
      case 'In Progress':
        return <span className="px-3 py-1 text-xs font-semibold rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 flex items-center gap-1.5"><Clock className="w-3.5 h-3.5 text-cyan-400 animate-spin" /> In Progress</span>;
      case 'Assigned':
        return <span className="px-3 py-1 text-xs font-semibold rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30 flex items-center gap-1.5"><ShieldCheck className="w-3.5 h-3.5 text-purple-400" /> Assigned</span>;
      case 'Submitted':
      default:
        return <span className="px-3 py-1 text-xs font-semibold rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 flex items-center gap-1.5"><AlertTriangle className="w-3.5 h-3.5 text-amber-400" /> Submitted</span>;
    }
  };

  const handleAssign = (e) => {
    e.preventDefault();
    if (!selectedDept) return;
    assignDepartment(issue.id, selectedDept, adminNote);
    // update current selectedIssue preview
    setSelectedIssue({
      ...issue,
      assignedDepartment: selectedDept,
      status: issue.status === 'Submitted' ? 'Assigned' : issue.status,
      timeline: [
        ...(issue.timeline || []),
        {
          status: issue.status === 'Submitted' ? 'Assigned' : issue.status,
          timestamp: new Date().toISOString(),
          actor: 'Admin (Facilities Desk)',
          note: adminNote || `Assigned to ${selectedDept}`
        }
      ]
    });
    setAdminNote('');
  };

  const handleStatusChange = (newStatus) => {
    updateStatus(issue.id, newStatus, adminNote, resolutionNote);
    setSelectedIssue({
      ...issue,
      status: newStatus,
      resolutionNotes: resolutionNote || issue.resolutionNotes,
      timeline: [
        ...(issue.timeline || []),
        {
          status: newStatus,
          timestamp: new Date().toISOString(),
          actor: 'Admin (Facilities Desk)',
          note: resolutionNote || adminNote || `Status updated to ${newStatus}`
        }
      ]
    });
    setResolutionNote('');
    setAdminNote('');
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-md animate-fade-in cursor-pointer"
      onClick={() => setSelectedIssue(null)}
    >
      <div 
        className="bg-slate-900 rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden flex flex-col border border-indigo-500/30 cursor-default text-slate-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-6 border-b border-indigo-950/80 bg-slate-950/60 flex items-start justify-between">
          <div>
            <div className="flex items-center gap-2.5 mb-2">
              <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 border border-purple-500/30">
                {issue.id}
              </span>
              {getPriorityBadge(issue.priority)}
              {getStatusBadge(issue.status)}
            </div>
            <h2 className="text-xl font-bold text-white leading-tight">
              {issue.title}
            </h2>
          </div>
          <button
            onClick={() => setSelectedIssue(null)}
            className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl transition-all"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Workflow Stepper */}
        <div className="px-6 py-4 bg-slate-900 border-b border-indigo-950/80">
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">Resolution Progress</p>
          <div className="flex items-center justify-between relative">
            <div className="absolute left-6 right-6 top-1/2 -translate-y-1/2 h-1 bg-slate-800 z-0">
              <div 
                className="h-full bg-gradient-to-r from-purple-500 to-cyan-500 transition-all duration-500"
                style={{ width: `${(Math.max(0, currentStepIndex) / (STATUS_STEPS.length - 1)) * 100}%` }}
              />
            </div>
            {STATUS_STEPS.map((step, idx) => {
              const isPassed = idx <= currentStepIndex;
              const isCurrent = idx === currentStepIndex;
              return (
                <div key={step} className="flex flex-col items-center relative z-10">
                  <div 
                    className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                      isPassed 
                        ? 'bg-gradient-to-r from-purple-600 to-cyan-500 text-white shadow-md ring-4 ring-purple-500/20' 
                        : 'bg-slate-800 text-slate-400 border border-slate-700'
                    }`}
                  >
                    {isPassed ? '✓' : idx + 1}
                  </div>
                  <span className={`text-[11px] mt-1.5 font-medium ${isCurrent ? 'text-cyan-300 font-bold' : isPassed ? 'text-slate-300' : 'text-slate-500'}`}>
                    {step}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Modal Tabs */}
        <div className="flex border-b border-indigo-950/80 px-6 gap-6 bg-slate-950/60">
          <button
            onClick={() => setActiveTab('overview')}
            className={`py-3 text-sm font-semibold border-b-2 transition-all ${
              activeTab === 'overview'
                ? 'border-cyan-400 text-cyan-300'
                : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            Issue Details
          </button>
          <button
            onClick={() => setActiveTab('timeline')}
            className={`py-3 text-sm font-semibold border-b-2 transition-all ${
              activeTab === 'timeline'
                ? 'border-cyan-400 text-cyan-300'
                : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            Audit Timeline ({issue.timeline ? issue.timeline.length : 1})
          </button>
          {currentRole === 'admin' && (
            <button
              onClick={() => setActiveTab('adminActions')}
              className={`py-3 text-sm font-semibold border-b-2 transition-all ${
                activeTab === 'adminActions'
                  ? 'border-cyan-400 text-cyan-300'
                  : 'border-transparent text-slate-400 hover:text-white'
              }`}
            >
              Admin Actions & Assignment
            </button>
          )}
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 text-slate-100">
          {activeTab === 'overview' && (
            <>
              {/* Description */}
              <div>
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1.5">
                  Problem Description
                </label>
                <div className="p-4 bg-slate-950/70 rounded-xl border border-slate-800 text-sm text-slate-200 leading-relaxed">
                  {issue.description}
                </div>
              </div>

              {/* Grid info */}
              <div className="grid grid-cols-2 gap-4">
                <div className="p-3.5 bg-slate-950/70 rounded-xl border border-slate-800">
                  <div className="flex items-center gap-2 text-slate-400 text-xs font-semibold mb-1">
                    <MapPin className="w-3.5 h-3.5 text-cyan-400" /> Location
                  </div>
                  <p className="text-sm font-semibold text-white">{issue.building}</p>
                  <p className="text-xs text-slate-400 mt-0.5">Room / Area: {issue.room || 'General'}</p>
                </div>

                <div className="p-3.5 bg-slate-950/70 rounded-xl border border-slate-800">
                  <div className="flex items-center gap-2 text-slate-400 text-xs font-semibold mb-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-purple-400" /> Assigned Department
                  </div>
                  <p className="text-sm font-semibold text-white">
                    {issue.assignedDepartment || (
                      <span className="text-amber-400 italic font-normal">Unassigned</span>
                    )}
                  </p>
                  <p className="text-xs text-slate-400 mt-0.5">Category: {issue.category}</p>
                </div>

                <div className="p-3.5 bg-slate-950/70 rounded-xl border border-slate-800">
                  <div className="flex items-center gap-2 text-slate-400 text-xs font-semibold mb-1">
                    <User className="w-3.5 h-3.5 text-cyan-400" /> Reported By
                  </div>
                  <p className="text-sm font-semibold text-white">{issue.studentName || 'Student'}</p>
                  <p className="text-xs text-slate-400 mt-0.5">Roll: {issue.studentRoll || 'N/A'}</p>
                </div>

                <div className="p-3.5 bg-slate-950/70 rounded-xl border border-slate-800">
                  <div className="flex items-center gap-2 text-slate-400 text-xs font-semibold mb-1">
                    <Calendar className="w-3.5 h-3.5 text-purple-400" /> Submitted On
                  </div>
                  <p className="text-sm font-semibold text-white">
                    {new Date(issue.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </p>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {new Date(issue.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>

              {/* Admin or Resolution Notes */}
              {issue.adminNotes && (
                <div className="p-3.5 bg-purple-950/30 border border-purple-500/30 rounded-xl text-sm">
                  <span className="font-semibold text-purple-300 block mb-1 text-xs uppercase tracking-wider">
                    Administrative Notes
                  </span>
                  <p className="text-slate-300 text-xs leading-relaxed">{issue.adminNotes}</p>
                </div>
              )}

              {issue.resolutionNotes && (
                <div className="p-3.5 bg-emerald-950/30 border border-emerald-500/30 rounded-xl text-sm">
                  <span className="font-semibold text-emerald-300 flex items-center gap-1.5 mb-1 text-xs uppercase tracking-wider">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Official Resolution Report
                  </span>
                  <p className="text-slate-300 text-xs leading-relaxed">{issue.resolutionNotes}</p>
                </div>
              )}

              {/* Photo Attachment if present */}
              {issue.imageUrl && (
                <div>
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1.5">
                    Attached Photo Proof
                  </label>
                  <div className="p-2 bg-slate-950/70 border border-slate-800 rounded-xl inline-block max-w-full">
                    <img 
                      src={issue.imageUrl} 
                      alt="Issue proof" 
                      className="max-h-60 rounded-lg object-contain shadow-xs" 
                    />
                  </div>
                </div>
              )}
            </>
          )}

          {activeTab === 'timeline' && (
            <div className="space-y-4">
              <p className="text-xs text-slate-400">Chronological activity and verification log for this ticket:</p>
              <div className="relative pl-6 space-y-5 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-800">
                {(issue.timeline || [
                  { status: issue.status, timestamp: issue.createdAt, actor: 'System', note: 'Created ticket' }
                ]).map((entry, idx) => (
                  <div key={idx} className="relative group">
                    <div className="absolute -left-6 top-1 w-4 h-4 rounded-full bg-gradient-to-r from-purple-500 to-cyan-500 border-2 border-slate-900 shadow-sm flex items-center justify-center" />
                    <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-3 text-xs">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-semibold text-white">{entry.actor}</span>
                        <span className="text-slate-500 font-mono text-[11px]">
                          {new Date(entry.timestamp).toLocaleString([], { dateStyle: 'short', timeStyle: 'short' })}
                        </span>
                      </div>
                      <span className="inline-block px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider mb-1 bg-purple-500/20 text-purple-300 border border-purple-500/30">
                        {entry.status}
                      </span>
                      <p className="text-slate-300 mt-1">{entry.note}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'adminActions' && currentRole === 'admin' && (
            <div className="space-y-6">
              {/* Department Assignment */}
              <div className="p-4 bg-slate-950/70 border border-slate-800 rounded-xl space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300">Assign Department</h4>
                <div className="flex gap-2">
                  <select
                    value={selectedDept || issue.assignedDepartment || ''}
                    onChange={(e) => setSelectedDept(e.target.value)}
                    className="flex-1 px-3 py-2 bg-slate-900 border border-slate-800 rounded-lg text-sm text-slate-100 focus:outline-none focus:border-cyan-500"
                  >
                    <option value="" className="bg-slate-900 text-slate-400">Select Responsible Department...</option>
                    {departments.map((d) => (
                      <option key={d} value={d} className="bg-slate-900 text-white">{d}</option>
                    ))}
                  </select>
                  <button
                    onClick={handleAssign}
                    className="px-4 py-2 bg-gradient-to-r from-purple-600 to-cyan-600 text-white font-bold rounded-lg text-sm hover:opacity-90 transition-all shadow-md"
                  >
                    Assign
                  </button>
                </div>
              </div>

              {/* Status Update Buttons */}
              <div className="p-4 bg-slate-950/70 border border-slate-800 rounded-xl space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300">Update Ticket Status</h4>
                <div className="grid grid-cols-2 gap-2">
                  {STATUS_STEPS.map((s) => (
                    <button
                      key={s}
                      onClick={() => handleStatusChange(s)}
                      disabled={issue.status === s}
                      className={`px-3 py-2 rounded-lg text-xs font-semibold text-center border transition-all ${
                        issue.status === s
                          ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white border-purple-500 shadow-md'
                          : 'bg-slate-900 text-slate-300 border-slate-800 hover:bg-slate-800 hover:text-white'
                      }`}
                    >
                      {issue.status === s ? `✓ Current: ${s}` : `Move to ${s}`}
                    </button>
                  ))}
                </div>
              </div>

              {/* Resolution Note if resolving */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-300 block">Resolution Summary / Notes</label>
                <textarea
                  value={resolutionNote}
                  onChange={(e) => setResolutionNote(e.target.value)}
                  placeholder="e.g. Technician replaced failed router adapter. Signal verified at 95 Mbps."
                  rows={3}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
                />
                <button
                  onClick={() => handleStatusChange('Resolved')}
                  className="w-full py-2 bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-bold text-xs rounded-lg hover:opacity-90 transition-all flex items-center justify-center gap-2 shadow-md"
                >
                  <CheckCircle2 className="w-4 h-4" /> Save & Mark Ticket as Resolved
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-950/80 border-t border-indigo-950/80 flex items-center justify-between">
          <div className="text-xs text-slate-400">
            {currentRole === 'student' ? 'Student View • Real-time Tracking' : 'Admin Control Panel • Facilities Desk'}
          </div>
          <button
            onClick={() => setSelectedIssue(null)}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium rounded-xl text-xs transition-colors"
          >
            Close Details
          </button>
        </div>
      </div>
    </div>
  );
};
