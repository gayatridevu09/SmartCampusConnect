import React, { useState, useMemo } from 'react';
import { 
  Search, ShieldCheck, CheckCircle2, Eye, X, Filter, Sparkles 
} from 'lucide-react';
import { useCampus } from '../../context/CampusContext';

export const AdminIssueManagement = () => {
  const { 
    issues, 
    departments, 
    buildings, 
    assignDepartment, 
    updateStatus, 
    setSelectedIssue 
  } = useCampus();

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [selectedDept, setSelectedDept] = useState('All');
  const [selectedPriority, setSelectedPriority] = useState('All');
  const [selectedBuilding, setSelectedBuilding] = useState('All');

  // Quick Inline Resolution Modal / Note state
  const [activeActionModal, setActiveActionModal] = useState(null);
  const [modalDept, setModalDept] = useState('');
  const [modalStatus, setModalStatus] = useState('');
  const [modalNote, setModalNote] = useState('');

  // Filtered issues
  const filteredIssues = useMemo(() => {
    return issues.filter((issue) => {
      const term = searchTerm.toLowerCase().trim();
      const matchesSearch =
        !term ||
        issue.id.toLowerCase().includes(term) ||
        issue.title.toLowerCase().includes(term) ||
        issue.studentName.toLowerCase().includes(term) ||
        issue.building.toLowerCase().includes(term) ||
        (issue.room && issue.room.toLowerCase().includes(term));

      const matchesStatus = selectedStatus === 'All' || issue.status === selectedStatus;
      const matchesDept = 
        selectedDept === 'All' || 
        (selectedDept === 'Unassigned' ? !issue.assignedDepartment : issue.assignedDepartment === selectedDept);
      const matchesPriority = selectedPriority === 'All' || issue.priority === selectedPriority;
      const matchesBuilding = selectedBuilding === 'All' || issue.building === selectedBuilding;

      return matchesSearch && matchesStatus && matchesDept && matchesPriority && matchesBuilding;
    });
  }, [issues, searchTerm, selectedStatus, selectedDept, selectedPriority, selectedBuilding]);

  // Counts
  const counts = useMemo(() => {
    const unassigned = issues.filter((i) => !i.assignedDepartment).length;
    const inProgress = issues.filter((i) => i.status === 'In Progress').length;
    const highUnresolved = issues.filter((i) => i.priority === 'High' && i.status !== 'Resolved').length;
    return { unassigned, inProgress, highUnresolved, total: issues.length };
  }, [issues]);

  const handleOpenAction = (issue, action) => {
    setActiveActionModal({ issue, action });
    setModalDept(issue.assignedDepartment || departments[0]);
    setModalStatus(issue.status);
    setModalNote('');
  };

  const handleExecuteModalAction = (e) => {
    e.preventDefault();
    if (!activeActionModal) return;

    const { issue, action } = activeActionModal;

    if (action === 'assign') {
      assignDepartment(issue.id, modalDept, modalNote);
    } else if (action === 'status') {
      updateStatus(issue.id, modalStatus, modalNote);
    } else if (action === 'resolve') {
      updateStatus(issue.id, 'Resolved', '', modalNote || 'Resolved by facilities department.');
    }

    setActiveActionModal(null);
  };

  return (
    <div className="space-y-6">
      
      {/* Header bar in Navy / Purple / Cyan */}
      <div className="bg-slate-900 border border-indigo-950/80 p-6 rounded-2xl shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-bold text-cyan-300 bg-cyan-500/10 px-2.5 py-0.5 rounded-full border border-cyan-500/30 flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" /> Facilities Administration Console
            </span>
            <span className="text-xs text-slate-400">Workflow Routing & Triage</span>
          </div>
          <h1 className="text-2xl font-extrabold text-white">Campus Issue Management</h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Assign responsible maintenance divisions, update resolution stages, and verify completed service orders.
          </p>
        </div>

        {/* Quick batch filters */}
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => { setSelectedStatus('All'); setSelectedDept('Unassigned'); }}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${
              selectedDept === 'Unassigned'
                ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-md'
                : 'bg-amber-500/10 text-amber-300 border-amber-500/30 hover:bg-amber-500/20'
            }`}
          >
            Needs Assignment ({counts.unassigned})
          </button>

          <button
            onClick={() => { setSelectedStatus('All'); setSelectedPriority('High'); }}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${
              selectedPriority === 'High'
                ? 'bg-rose-500 text-white border-rose-400 shadow-md'
                : 'bg-rose-500/10 text-rose-300 border-rose-500/30 hover:bg-rose-500/20'
            }`}
          >
            High Priority ({counts.highUnresolved})
          </button>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-slate-900 border border-indigo-950/80 p-5 rounded-2xl shadow-md space-y-4">
        
        <div className="flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by ID, title, student name, building, or room..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-slate-950/80 border border-slate-800 rounded-xl text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 transition-all"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="grid grid-cols-2 sm:flex gap-2">
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="px-3 py-2 bg-slate-950/80 border border-slate-800 rounded-xl text-xs font-semibold text-slate-300 focus:outline-none focus:border-cyan-400"
            >
              <option value="All">All Statuses</option>
              <option value="Submitted">Submitted</option>
              <option value="Assigned">Assigned</option>
              <option value="In Progress">In Progress</option>
              <option value="Resolved">Resolved</option>
            </select>

            <select
              value={selectedDept}
              onChange={(e) => setSelectedDept(e.target.value)}
              className="px-3 py-2 bg-slate-950/80 border border-slate-800 rounded-xl text-xs font-semibold text-slate-300 focus:outline-none focus:border-cyan-400"
            >
              <option value="All">All Departments</option>
              <option value="Unassigned">⚠️ Unassigned</option>
              {departments.map((d) => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>

            <select
              value={selectedBuilding}
              onChange={(e) => setSelectedBuilding(e.target.value)}
              className="px-3 py-2 bg-slate-950/80 border border-slate-800 rounded-xl text-xs font-semibold text-slate-300 focus:outline-none focus:border-cyan-400"
            >
              <option value="All">All Buildings</option>
              {buildings.map((b) => (
                <option key={b.id} value={b.name}>{b.name}</option>
              ))}
            </select>

            {(searchTerm || selectedStatus !== 'All' || selectedDept !== 'All' || selectedPriority !== 'All' || selectedBuilding !== 'All') && (
              <button
                onClick={() => {
                  setSearchTerm('');
                  setSelectedStatus('All');
                  setSelectedDept('All');
                  setSelectedPriority('All');
                  setSelectedBuilding('All');
                }}
                className="px-3 py-2 text-xs font-semibold text-rose-400 hover:bg-rose-500/10 rounded-xl transition-all"
              >
                Reset
              </button>
            )}
          </div>
        </div>

      </div>

      {/* Main Issue Management Table */}
      <div className="bg-slate-900 border border-indigo-950/80 rounded-2xl shadow-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-950/90 border-b border-slate-800 text-cyan-300 font-extrabold uppercase tracking-wider text-[11px]">
                <th className="py-3.5 px-4">Ticket ID</th>
                <th className="py-3.5 px-4">Problem Summary</th>
                <th className="py-3.5 px-4">Location</th>
                <th className="py-3.5 px-4">Priority</th>
                <th className="py-3.5 px-4">Assigned Department</th>
                <th className="py-3.5 px-4">Workflow Status</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80">
              {filteredIssues.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-slate-500">
                    No tickets match the selected management criteria.
                  </td>
                </tr>
              ) : (
                filteredIssues.map((issue) => {
                  let statusBadge = 'bg-amber-500/15 text-amber-300 border-amber-500/30';
                  if (issue.status === 'Assigned') statusBadge = 'bg-purple-500/15 text-purple-300 border-purple-500/30';
                  if (issue.status === 'In Progress') statusBadge = 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30';
                  if (issue.status === 'Resolved') statusBadge = 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30';

                  let prioBadge = 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30';
                  if (issue.priority === 'Medium') prioBadge = 'bg-amber-500/10 text-amber-300 border-amber-500/30';
                  if (issue.priority === 'High') prioBadge = 'bg-rose-500/10 text-rose-300 border-rose-500/30';

                  return (
                    <tr key={issue.id} className="hover:bg-slate-800/50 transition-colors group">
                      
                      {/* Ticket ID */}
                      <td className="py-4 px-4 font-mono font-bold text-white whitespace-nowrap">
                        <span 
                          onClick={() => setSelectedIssue(issue)}
                          className="hover:underline cursor-pointer text-cyan-400 font-semibold"
                        >
                          {issue.id}
                        </span>
                        <span className="block text-[10px] text-slate-500 font-sans font-normal mt-0.5">
                          {new Date(issue.createdAt).toLocaleDateString([], { month: 'short', day: 'numeric' })}
                        </span>
                      </td>

                      {/* Title & Reporter */}
                      <td className="py-4 px-4 max-w-xs">
                        <p 
                          onClick={() => setSelectedIssue(issue)}
                          className="font-bold text-white group-hover:text-cyan-300 cursor-pointer line-clamp-1 transition-colors"
                        >
                          {issue.title}
                        </p>
                        <p className="text-[11px] text-slate-400 mt-0.5">
                          Category: <span className="font-semibold text-slate-200">{issue.category}</span> • Reported by {issue.studentName}
                        </p>
                      </td>

                      {/* Location */}
                      <td className="py-4 px-4 whitespace-nowrap">
                        <span className="font-medium text-white block">{issue.building}</span>
                        <span className="text-[11px] text-slate-400">Room: {issue.room || 'General'}</span>
                      </td>

                      {/* Priority */}
                      <td className="py-4 px-4 whitespace-nowrap">
                        <span className={`px-2 py-0.5 rounded-md font-bold text-[10px] border ${prioBadge}`}>
                          {issue.priority}
                        </span>
                      </td>

                      {/* Department Quick Dropdown */}
                      <td className="py-4 px-4 whitespace-nowrap">
                        <div className="flex items-center gap-1.5">
                          <select
                            value={issue.assignedDepartment || ''}
                            onChange={(e) => assignDepartment(issue.id, e.target.value)}
                            className={`px-2.5 py-1.5 rounded-lg border text-xs font-semibold focus:outline-none focus:border-cyan-400 ${
                              issue.assignedDepartment
                                ? 'bg-slate-950/80 border-slate-700 text-white'
                                : 'bg-amber-500/10 border-amber-500/40 text-amber-300'
                            }`}
                          >
                            <option value="">⚠️ Assign Department...</option>
                            {departments.map((d) => (
                              <option key={d} value={d}>{d}</option>
                            ))}
                          </select>
                        </div>
                      </td>

                      {/* Status Quick Changer Dropdown */}
                      <td className="py-4 px-4 whitespace-nowrap">
                        <select
                          value={issue.status}
                          onChange={(e) => updateStatus(issue.id, e.target.value)}
                          className={`px-2.5 py-1.5 rounded-lg border text-xs font-bold focus:outline-none focus:border-cyan-400 bg-slate-950/90 ${statusBadge}`}
                        >
                          <option value="Submitted">Submitted</option>
                          <option value="Assigned">Assigned</option>
                          <option value="In Progress">In Progress</option>
                          <option value="Resolved">Resolved</option>
                        </select>
                      </td>

                      {/* Action buttons */}
                      <td className="py-4 px-4 text-right whitespace-nowrap">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => setSelectedIssue(issue)}
                            className="p-1.5 text-slate-400 hover:text-cyan-300 hover:bg-slate-800 rounded-lg transition-colors"
                            title="Inspect ticket details and full timeline"
                          >
                            <Eye className="w-4 h-4" />
                          </button>

                          {issue.status !== 'Resolved' ? (
                            <button
                              onClick={() => handleOpenAction(issue, 'resolve')}
                              className="px-2.5 py-1 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-semibold text-[11px] transition-colors"
                            >
                              Resolve
                            </button>
                          ) : (
                            <span className="text-[10px] text-emerald-400 font-semibold flex items-center gap-0.5">
                              <CheckCircle2 className="w-3.5 h-3.5" /> Done
                            </span>
                          )}
                        </div>
                      </td>

                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Action Dialog Modal in Navy / Purple Theme */}
      {activeActionModal && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md animate-fade-in cursor-pointer"
          onClick={() => setActiveActionModal(null)}
        >
          <div 
            className="bg-slate-900 border border-purple-500/30 rounded-2xl p-6 max-w-md w-full shadow-2xl text-slate-100 space-y-4 cursor-default"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <span className="text-xs font-bold text-cyan-300 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/30">
                  {activeActionModal.issue.id}
                </span>
                <h3 className="font-extrabold text-white text-base mt-1">
                  Mark Ticket as Resolved
                </h3>
              </div>
              <button
                onClick={() => setActiveActionModal(null)}
                className="p-1 text-slate-400 hover:text-white rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-slate-400">
              Provide resolution notes to confirm what repairs or maintenance actions were taken. This report is recorded in the student's live tracking view.
            </p>

            <form onSubmit={handleExecuteModalAction} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1">Resolution Summary Note</label>
                <textarea
                  required
                  rows={3}
                  value={modalNote}
                  onChange={(e) => setModalNote(e.target.value)}
                  placeholder="e.g. Access point restarted and replaced failed patch cord. Ping response 12ms. Verified with lab instructor."
                  className="w-full p-3 bg-slate-950/80 border border-slate-700 rounded-xl text-xs sm:text-sm text-white focus:outline-none focus:border-cyan-400"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setActiveActionModal(null)}
                  className="px-4 py-2 border border-slate-700 text-slate-400 rounded-xl text-xs font-semibold hover:bg-slate-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-500 hover:from-purple-500 hover:to-cyan-400 text-white rounded-xl text-xs font-bold shadow-sm flex items-center gap-1.5"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Confirm Resolution</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
