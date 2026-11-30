import React, { useMemo } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, Legend 
} from 'recharts';
import { 
  BarChart3, AlertTriangle, Clock, CheckCircle2, Flame, 
  ShieldCheck, Activity 
} from 'lucide-react';
import { useCampus } from '../../context/CampusContext';
import { Analytics3DPulseIcon } from '../common/CampusIllustrations';

export const CampusPulseAnalytics = () => {
  const { issues, buildings, categories, setActiveTab } = useCampus();

  // Metrics summary
  const metrics = useMemo(() => {
    const total = issues.length;
    const resolved = issues.filter((i) => i.status === 'Resolved').length;
    const inProgress = issues.filter((i) => i.status === 'In Progress').length;
    const assigned = issues.filter((i) => i.status === 'Assigned').length;
    const submitted = issues.filter((i) => i.status === 'Submitted').length;
    const unresolved = total - resolved;
    const highPriority = issues.filter((i) => i.priority === 'High' && i.status !== 'Resolved').length;
    const resolutionRate = total > 0 ? Math.round((resolved / total) * 100) : 0;

    return { total, resolved, inProgress, assigned, submitted, unresolved, highPriority, resolutionRate };
  }, [issues]);

  // Data for Category Chart
  const categoryData = useMemo(() => {
    const map = {};
    categories.forEach((c) => {
      map[c.name] = 0;
    });
    issues.forEach((i) => {
      map[i.category] = (map[i.category] || 0) + 1;
    });

    return Object.keys(map).map((cat) => ({
      name: cat.length > 15 ? cat.substring(0, 14) + '...' : cat,
      fullName: cat,
      count: map[cat]
    }));
  }, [issues, categories]);

  // Data for Building Chart
  const buildingData = useMemo(() => {
    const map = {};
    buildings.forEach((b) => {
      map[b.name] = 0;
    });
    issues.forEach((i) => {
      map[i.building] = (map[i.building] || 0) + 1;
    });

    return Object.keys(map).map((b) => {
      const shortName = b.replace('Complex', '').replace('Block', '').replace('Wing', '').trim();
      return {
        name: shortName.length > 12 ? shortName.substring(0, 11) + '..' : shortName,
        fullName: b,
        count: map[b]
      };
    });
  }, [issues, buildings]);

  // Data for Status Donut Chart with Electric Purple & Cyan Palette
  const statusData = useMemo(() => {
    return [
      { name: 'Submitted', value: metrics.submitted, color: '#f59e0b' },
      { name: 'Assigned', value: metrics.assigned, color: '#a855f7' },
      { name: 'In Progress', value: metrics.inProgress, color: '#06b6d4' },
      { name: 'Resolved', value: metrics.resolved, color: '#10b981' }
    ].filter((item) => item.value > 0);
  }, [metrics]);

  // Campus Hotspots Calculation
  const hotspots = useMemo(() => {
    const bMap = {};
    issues.forEach((i) => {
      if (!bMap[i.building]) {
        bMap[i.building] = {
          name: i.building,
          total: 0,
          unresolved: 0,
          highPriority: 0,
          categories: {}
        };
      }
      bMap[i.building].total += 1;
      if (i.status !== 'Resolved') {
        bMap[i.building].unresolved += 1;
      }
      if (i.priority === 'High' && i.status !== 'Resolved') {
        bMap[i.building].highPriority += 1;
      }
      bMap[i.building].categories[i.category] = (bMap[i.building].categories[i.category] || 0) + 1;
    });

    return Object.values(bMap)
      .sort((a, b) => b.unresolved - a.unresolved || b.total - a.total)
      .map((item) => {
        let topCat = 'General';
        let maxC = 0;
        Object.entries(item.categories).forEach(([cat, count]) => {
          if (count > maxC) {
            maxC = count;
            topCat = cat;
          }
        });

        let level = 'Low Hotspot';
        let badgeColor = 'bg-cyan-500/10 text-cyan-300 border-cyan-500/30';
        let barColor = 'bg-cyan-400';

        if (item.unresolved >= 3 || item.highPriority >= 2) {
          level = 'High Hotspot';
          badgeColor = 'bg-rose-500/15 text-rose-300 border-rose-500/30';
          barColor = 'bg-rose-500';
        } else if (item.unresolved >= 2 || item.highPriority >= 1) {
          level = 'Moderate';
          badgeColor = 'bg-amber-500/15 text-amber-300 border-amber-500/30';
          barColor = 'bg-amber-400';
        }

        return {
          ...item,
          topCategory: topCat,
          level,
          badgeColor,
          barColor
        };
      });
  }, [issues]);

  return (
    <div className="space-y-6">
      
      {/* Analytics Banner with 3D Pulse Icon */}
      <div className="bg-slate-900 border border-indigo-950/80 p-6 rounded-2xl shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Analytics3DPulseIcon className="w-14 h-14 shrink-0 drop-shadow-md" />
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-bold text-cyan-300 bg-cyan-500/10 px-2.5 py-0.5 rounded-full border border-cyan-500/30 flex items-center gap-1">
                <Activity className="w-3.5 h-3.5" /> Campus Pulse
              </span>
              <span className="text-xs text-slate-400">Institutional Facility Analytics</span>
            </div>
            <h1 className="text-2xl font-extrabold text-white">Campus Health & Issue Insights</h1>
            <p className="text-xs text-slate-400 mt-0.5">
              Real-time analytics engine tracking resolution velocity, infrastructure hotspots, and maintenance distribution.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setActiveTab('management')}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-500 hover:from-purple-500 hover:to-cyan-400 text-white font-bold text-xs sm:text-sm shadow-md shadow-purple-900/30 transition-all"
          >
            <ShieldCheck className="w-4 h-4 text-cyan-200" />
            <span>Manage Issues ({metrics.unresolved} Unresolved)</span>
          </button>
        </div>
      </div>

      {/* KPI Cards in Navy / Purple / Cyan */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Total Issues */}
        <div className="bg-slate-900 border border-indigo-950/80 p-5 rounded-2xl shadow-md flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">
              Total Logged
            </span>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-extrabold text-white">{metrics.total}</span>
              <span className="text-xs text-slate-500">Tickets</span>
            </div>
            <p className="text-[11px] text-slate-500 mt-1">Across 8 campus facilities</p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 flex items-center justify-center">
            <BarChart3 className="w-6 h-6" />
          </div>
        </div>

        {/* Unresolved Issues */}
        <div className="bg-slate-900 border border-indigo-950/80 p-5 rounded-2xl shadow-md flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">
              Unresolved Queue
            </span>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-extrabold text-rose-400">{metrics.unresolved}</span>
              {metrics.highPriority > 0 && (
                <span className="text-[11px] font-bold text-rose-300 bg-rose-500/10 px-2 py-0.5 rounded-full border border-rose-500/30">
                  {metrics.highPriority} High
                </span>
              )}
            </div>
            <p className="text-[11px] text-slate-500 mt-1">{metrics.submitted} await assignment</p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-400 flex items-center justify-center">
            <AlertTriangle className="w-6 h-6" />
          </div>
        </div>

        {/* In Progress */}
        <div className="bg-slate-900 border border-indigo-950/80 p-5 rounded-2xl shadow-md flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">
              Active In Progress
            </span>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-extrabold text-cyan-400">{metrics.inProgress}</span>
              <span className="text-xs text-slate-500">Under Repair</span>
            </div>
            <p className="text-[11px] text-slate-500 mt-1">Technicians dispatched</p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 flex items-center justify-center">
            <Clock className="w-6 h-6" />
          </div>
        </div>

        {/* Resolved Rate */}
        <div className="bg-slate-900 border border-indigo-950/80 p-5 rounded-2xl shadow-md flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">
              Resolved Tickets
            </span>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-extrabold text-purple-400">{metrics.resolved}</span>
              <span className="text-xs font-bold text-purple-300 bg-purple-500/10 px-2 py-0.5 rounded-full border border-purple-500/30">
                {metrics.resolutionRate}% Rate
              </span>
            </div>
            <p className="text-[11px] text-slate-500 mt-1">Verified resolutions</p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-purple-500/10 border border-purple-500/30 text-purple-400 flex items-center justify-center">
            <CheckCircle2 className="w-6 h-6" />
          </div>
        </div>

      </div>

      {/* Main Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Issues by Category Chart (Electric Purple Bars) */}
        <div className="bg-slate-900 border border-indigo-950/80 p-6 rounded-2xl shadow-md space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-extrabold text-white text-sm">Issues by Category</h3>
              <p className="text-xs text-slate-400">Distribution across maintenance domains</p>
            </div>
            <span className="text-xs font-semibold text-purple-300 bg-purple-500/10 px-2.5 py-1 rounded-lg border border-purple-500/30">
              {categories.length} Categories
            </span>
          </div>

          <div className="h-64 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categoryData} margin={{ top: 10, right: 10, left: -20, bottom: 20 }}>
                <XAxis dataKey="name" angle={-15} textAnchor="end" tick={{ fontSize: 11, fill: '#94a3b8' }} />
                <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: '#94a3b8' }} />
                <Tooltip 
                  formatter={(value, name, props) => [`${value} issues`, props.payload.fullName]}
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#38bdf8', borderRadius: '12px', color: '#fff', fontSize: '12px' }}
                />
                <Bar dataKey="count" fill="#8b5cf6" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Status Distribution Donut */}
        <div className="bg-slate-900 border border-indigo-950/80 p-6 rounded-2xl shadow-md space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-extrabold text-white text-sm">Resolution Status Lifecycle</h3>
              <p className="text-xs text-slate-400">Current workflow breakdown</p>
            </div>
            <span className="text-xs font-semibold text-cyan-300 bg-cyan-500/10 px-2.5 py-1 rounded-lg border border-cyan-500/30">
              {metrics.total} Active Records
            </span>
          </div>

          <div className="h-64 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={statusData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={85}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  formatter={(value, name) => [`${value} tickets`, name]}
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#8b5cf6', borderRadius: '12px', color: '#fff', fontSize: '12px' }}
                />
                <Legend 
                  verticalAlign="bottom" 
                  height={36} 
                  iconType="circle"
                  formatter={(value) => <span className="text-xs text-slate-300 font-medium">{value}</span>}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* Campus Hotspot Visualization Panel */}
      <div className="bg-slate-900 border border-indigo-950/80 p-6 rounded-2xl shadow-md space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-400 flex items-center justify-center">
              <Flame className="w-5 h-5 text-rose-400 animate-pulse" />
            </div>
            <div>
              <h3 className="font-extrabold text-white text-base">Campus Infrastructure Hotspot Heatmap</h3>
              <p className="text-xs text-slate-400">
                Visualizing building complaint concentration to direct maintenance crews where impact is highest.
              </p>
            </div>
          </div>
          <span className="text-xs font-medium text-slate-400">
            Real-time calculation from demo issues
          </span>
        </div>

        {/* Hotspots Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {hotspots.map((h) => (
            <div 
              key={h.name}
              onClick={() => setActiveTab('management')}
              title={`Click to manage tickets for ${h.name}`}
              className="p-4 rounded-xl border border-slate-800 bg-slate-950/60 hover:border-cyan-500/40 hover:shadow-cyan-950/20 transition-all flex flex-col justify-between cursor-pointer group"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${h.badgeColor}`}>
                    {h.level}
                  </span>
                  <span className="text-xs font-mono font-bold text-cyan-400">
                    {h.unresolved} Unresolved / {h.total} Total
                  </span>
                </div>

                <h4 className="font-bold text-white group-hover:text-cyan-300 text-sm mb-1 transition-colors">{h.name}</h4>
                <p className="text-xs text-slate-400">
                  Primary issue category: <strong className="text-slate-200 font-semibold">{h.topCategory}</strong>
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-800/80">
                <div className="flex items-center justify-between text-[11px] text-slate-400 mb-1">
                  <span>Complaint Concentration</span>
                  <span className="text-cyan-300">{Math.round((h.total / (metrics.total || 1)) * 100)}%</span>
                </div>
                <div className="w-full bg-slate-900 h-2 rounded-full overflow-hidden border border-slate-800">
                  <div
                    className={`h-full rounded-full ${h.barColor}`}
                    style={{ width: `${Math.min(100, (h.total / 4) * 100)}%` }}
                  />
                </div>
                <div className="flex items-center justify-end text-[10px] text-cyan-400 font-semibold mt-2 group-hover:translate-x-0.5 transition-transform">
                  <span>View in Management &rarr;</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Issues by Building Chart (Cyan Bars) */}
      <div className="bg-slate-900 border border-indigo-950/80 p-6 rounded-2xl shadow-md space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-extrabold text-white text-sm">Total Incident Volume by Facility</h3>
            <p className="text-xs text-slate-400">Comparing total complaints registered across campus buildings</p>
          </div>
          <span className="text-xs font-semibold text-cyan-300 bg-cyan-500/10 px-2.5 py-1 rounded-lg border border-cyan-500/30">
            {buildings.length} Monitored Buildings
          </span>
        </div>

        <div className="h-64 w-full pt-2">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={buildingData} margin={{ top: 10, right: 10, left: -20, bottom: 20 }}>
              <XAxis dataKey="name" angle={-15} textAnchor="end" tick={{ fontSize: 11, fill: '#94a3b8' }} />
              <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: '#94a3b8' }} />
              <Tooltip 
                formatter={(value, name, props) => [`${value} complaints`, props.payload.fullName]}
                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#06b6d4', borderRadius: '12px', color: '#fff', fontSize: '12px' }}
              />
              <Bar dataKey="count" fill="#06b6d4" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

    </div>
  );
};
