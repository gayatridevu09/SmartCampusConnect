import React, { useState, useMemo } from 'react';
import { 
  Search, PlusCircle, CheckCircle2, Clock, 
  ShieldCheck, AlertTriangle, ChevronRight, MapPin, 
  Calendar, X 
} from 'lucide-react';
import { useCampus } from '../../context/CampusContext';

export const IssueTrackingView = () => {
  const { 
    issues, 
    categories, 
    buildings, 
    setSelectedIssue, 
    setIsReportModalOpen 
  } = useCampus();

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedBuilding, setSelectedBuilding] = useState('All');
  const [sortBy, setSortBy] = useState('newest'); // 'newest' | 'oldest' | 'priority'

  // Filter & Search Logic
  const filteredIssues = useMemo(() => {
    return issues
      .filter((issue) => {
        // Search term matching title, id, description or room
        const term = searchTerm.toLowerCase().trim();
        const matchesSearch = 
          !term ||
          issue.title.toLowerCase().includes(term) ||
          issue.id.toLowerCase().includes(term) ||
          issue.description.toLowerCase().includes(term) ||
          (issue.room && issue.room.toLowerCase().includes(term));

        // Status match
        const matchesStatus = selectedStatus === 'All' || issue.status === selectedStatus;

        // Category match
        const matchesCategory = selectedCategory === 'All' || issue.category === selectedCategory;

        // Building match
        const matchesBuilding = selectedBuilding === 'All' || issue.building === selectedBuilding;

        return matchesSearch && matchesStatus && matchesCategory && matchesBuilding;
      })
      .sort((a, b) => {
        if (sortBy === 'newest') {
          return new Date(b.createdAt) - new Date(a.createdAt);
        }
        if (sortBy === 'oldest') {
          return new Date(a.createdAt) - new Date(b.createdAt);
        }
        if (sortBy === 'priority') {
          const rank = { High: 3, Medium: 2, Low: 1 };
          return (rank[b.priority] || 0) - (rank[a.priority] || 0);
        }
        return 0;
      });
  }, [issues, searchTerm, selectedStatus, selectedCategory, selectedBuilding, sortBy]);

  // Status counts
  const statusCounts = useMemo(() => {
    const counts = { All: issues.length, Submitted: 0, Assigned: 0, 'In Progress': 0, Resolved: 0 };
    issues.forEach((i) => {
      if (counts[i.status] !== undefined) counts[i.status]++;
    });
    return counts;
  }, [issues]);

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Resolved':
        return <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Resolved</span>;
      case 'In Progress':
        return <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 flex items-center gap-1.5"><Clock className="w-3.5 h-3.5 text-cyan-400 animate-spin" /> In Progress</span>;
      case 'Assigned':
        return <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30 flex items-center gap-1.5"><ShieldCheck className="w-3.5 h-3.5 text-purple-400" /> Assigned</span>;
      case 'Submitted':
      default:
        return <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 flex items-center gap-1.5"><AlertTriangle className="w-3.5 h-3.5 text-amber-400" /> Submitted</span>;
    }
  };

  const getPriorityBadge = (priority) => {
    switch (priority) {
      case 'High':
        return <span className="px-2 py-0.5 text-[10px] font-bold rounded-md bg-rose-500/20 text-rose-300 border border-rose-500/30">High</span>;
      case 'Medium':
        return <span className="px-2 py-0.5 text-[10px] font-bold rounded-md bg-amber-500/20 text-amber-300 border border-amber-500/30">Medium</span>;
      case 'Low':
      default:
        return <span className="px-2 py-0.5 text-[10px] font-bold rounded-md bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">Low</span>;
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Header bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900 p-6 rounded-2xl border border-indigo-950/80 shadow-xl">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-bold text-cyan-300 bg-cyan-500/20 border border-cyan-500/30 px-2.5 py-0.5 rounded-full">
              Issue Tracking
            </span>
            <span className="text-xs text-slate-400 font-medium">
              Live Real-Time Status
            </span>
          </div>
          <h1 className="text-2xl font-bold text-white">Campus Complaints & Maintenance</h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Track status progression from submission through department assignment and resolution.
          </p>
        </div>

        <button
          onClick={() => setIsReportModalOpen(true)}
          className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-500 hover:from-purple-500 hover:to-cyan-400 text-white font-bold text-xs sm:text-sm shadow-md shadow-purple-900/30 transition-all shrink-0"
        >
          <PlusCircle className="w-4 h-4 text-cyan-200" />
          <span>Report New Issue</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-slate-900 p-5 rounded-2xl border border-indigo-950/80 shadow-lg space-y-4">
        
        {/* Top search & Sort */}
        <div className="flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by ticket ID (e.g. CIQ-2026-101), title, keyword, or room..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-slate-950/80 border border-slate-800 rounded-xl text-xs sm:text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all"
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

          <div className="flex gap-2">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-3 py-2 bg-slate-950/80 border border-slate-800 rounded-xl text-xs font-medium text-slate-300 focus:outline-none focus:border-cyan-500"
            >
              <option value="All">All Categories</option>
              {categories.map((c) => (
                <option key={c.id} value={c.name}>{c.name}</option>
              ))}
            </select>

            <select
              value={selectedBuilding}
              onChange={(e) => setSelectedBuilding(e.target.value)}
              className="px-3 py-2 bg-slate-950/80 border border-slate-800 rounded-xl text-xs font-medium text-slate-300 focus:outline-none focus:border-cyan-500"
            >
              <option value="All">All Buildings</option>
              {buildings.map((b) => (
                <option key={b.id} value={b.name}>{b.name}</option>
              ))}
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3 py-2 bg-slate-950/80 border border-slate-800 rounded-xl text-xs font-medium text-slate-300 focus:outline-none focus:border-cyan-500"
            >
              <option value="newest">Sort: Newest First</option>
              <option value="oldest">Sort: Oldest First</option>
              <option value="priority">Sort: High Priority First</option>
            </select>
          </div>
        </div>

        {/* Status Pills */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-indigo-950/60">
          <span className="text-xs font-bold text-slate-400 mr-1 uppercase tracking-wider">Status:</span>
          {['All', 'Submitted', 'Assigned', 'In Progress', 'Resolved'].map((st) => {
            const isSelected = selectedStatus === st;
            return (
              <button
                key={st}
                onClick={() => setSelectedStatus(st)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 ${
                  isSelected
                    ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-md shadow-purple-900/30'
                    : 'bg-slate-950/70 border border-slate-800 text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                <span>{st}</span>
                <span className={`px-1.5 py-0.2 rounded-full text-[10px] font-bold ${
                  isSelected ? 'bg-white/20 text-white' : 'bg-slate-800 text-slate-300'
                }`}>
                  {statusCounts[st] || 0}
                </span>
              </button>
            );
          })}
        </div>

      </div>

      {/* Issue Cards List */}
      <div className="space-y-3.5">
        {filteredIssues.length === 0 ? (
          <div className="bg-slate-900 rounded-2xl border border-indigo-950/80 p-12 text-center space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-slate-950 text-slate-500 border border-slate-800 flex items-center justify-center mx-auto">
              <Search className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-white">No matching campus issues found</h3>
            <p className="text-xs text-slate-400 max-w-sm mx-auto">
              No tickets match your active search terms and filters. Try clearing your search query or reset status filters.
            </p>
            <div className="pt-2 flex justify-center gap-3">
              <button
                onClick={() => {
                  setSearchTerm('');
                  setSelectedStatus('All');
                  setSelectedCategory('All');
                  setSelectedBuilding('All');
                }}
                className="px-3.5 py-2 text-xs font-semibold text-cyan-300 bg-cyan-500/10 border border-cyan-500/30 rounded-xl hover:bg-cyan-500/20 transition-colors"
              >
                Clear All Filters
              </button>
              <button
                onClick={() => setIsReportModalOpen(true)}
                className="px-3.5 py-2 text-xs font-semibold text-white bg-gradient-to-r from-purple-600 to-cyan-600 rounded-xl hover:opacity-90 transition-colors"
              >
                Report New Problem
              </button>
            </div>
          </div>
        ) : (
          filteredIssues.map((issue) => (
            <div
              key={issue.id}
              onClick={() => setSelectedIssue(issue)}
              className="bg-slate-900 rounded-2xl border border-indigo-950/80 p-5 hover:border-purple-500/40 hover:shadow-xl hover:shadow-purple-950/20 transition-all duration-200 cursor-pointer group flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              {/* Left Details */}
              <div className="space-y-2 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 border border-purple-500/30">
                    {issue.id}
                  </span>
                  {getPriorityBadge(issue.priority)}
                  <span className="text-xs font-semibold text-slate-300 bg-slate-800 px-2.5 py-0.5 rounded-full border border-slate-700/60">
                    {issue.category}
                  </span>
                  <span className="text-xs text-slate-400 flex items-center gap-1">
                    <Calendar className="w-3 h-3 text-slate-500" />
                    {new Date(issue.createdAt).toLocaleDateString([], { month: 'short', day: 'numeric' })}
                  </span>
                </div>

                <h3 className="text-base font-bold text-white group-hover:text-cyan-300 transition-colors">
                  {issue.title}
                </h3>

                <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                  {issue.description}
                </p>

                <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 pt-1">
                  <span className="flex items-center gap-1 font-medium text-slate-300">
                    <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                    {issue.building} ({issue.room || 'General'})
                  </span>

                  {issue.assignedDepartment ? (
                    <span className="flex items-center gap-1 text-slate-300">
                      <ShieldCheck className="w-3.5 h-3.5 text-purple-400" />
                      Assigned: <strong className="font-semibold text-white">{issue.assignedDepartment}</strong>
                    </span>
                  ) : (
                    <span className="text-amber-400/90 italic">
                      Pending department assignment
                    </span>
                  )}
                </div>
              </div>

              {/* Right Status Badge & Arrow */}
              <div className="flex items-center justify-between md:justify-end gap-4 shrink-0 pt-3 md:pt-0 border-t md:border-t-0 border-indigo-950/60">
                <div>
                  {getStatusBadge(issue.status)}
                </div>

                <div className="w-8 h-8 rounded-full bg-slate-800 group-hover:bg-purple-600/20 border border-slate-700/60 flex items-center justify-center text-slate-400 group-hover:text-cyan-300 transition-colors">
                  <ChevronRight className="w-4 h-4" />
                </div>
              </div>
            </div>
          ))
        )}
      </div>

    </div>
  );
};
