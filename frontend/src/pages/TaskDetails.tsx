import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, BarChart3, Trash2, Zap, LayoutDashboard, TrendingDown, PieChart } from 'lucide-react';

export default function TaskDetails() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const task = state?.task;

  if (!task) return <div className="text-white">Task not found</div>;

  const efficiency = Math.round((task.rowsAfter / task.rowsBefore) * 100);
  const removedRows = task.rowsBefore - task.rowsAfter;
  const duplicatesRemoved = task.duplicatesRemoved || 0;
  const nullsRemoved = removedRows - duplicatesRemoved;

  // Chart data
  const chartData = [
    { label: 'Original', value: task.rowsBefore, color: '#3b82f6' },
    { label: 'Cleaned', value: task.rowsAfter, color: '#7EF863' },
    { label: 'Removed', value: removedRows, color: '#ef4444' },
  ];

  const pieData = [
    { label: 'Kept Rows', value: task.rowsAfter, color: '#7EF863' },
    { label: 'Duplicates', value: duplicatesRemoved, color: '#f59e0b' },
    { label: 'Nulls/Invalid', value: nullsRemoved > 0 ? nullsRemoved : 0, color: '#ef4444' },
  ];

  return (
    <div className="min-h-screen bg-[#020617] text-white p-6 lg:p-12">
      <div className="max-w-6xl mx-auto">
        {/* Navigation */}
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-slate-400 hover:text-[#7EF863] mb-10 transition-all"
        >
          <ArrowLeft size={20}/> <span>Back to Profile</span>
        </button>

        {/* Header Dashboard */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-[#7EF863] rounded-lg text-black">
                <LayoutDashboard size={20}/>
              </div>
              <h1 className="text-3xl font-black italic uppercase tracking-tighter">Task Analysis</h1>
            </div>
            <p className="text-slate-400">Detailed cleaning report for <span className="text-white font-bold">{task.fileName}</span></p>
          </div>
          <div className="bg-white/5 border border-white/10 px-6 py-3 rounded-2xl">
            <span className="text-slate-500 text-xs block mb-1">Status</span>
            <div className="flex items-center gap-2 text-[#7EF863] font-bold">
              <CheckCircle2 size={16}/> COMPLETED
            </div>
          </div>
        </div>

        {/* Statistics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <StatCard 
            icon={<BarChart3 className="text-blue-400"/>} 
            label="Original Dataset" 
            value={task.rowsBefore} 
            sub="Total rows processed"
          />
          <StatCard 
            icon={<Zap className="text-[#7EF863]"/>} 
            label="Cleaned Dataset" 
            value={task.rowsAfter} 
            sub={`Efficiency: ${efficiency}%`}
          />
          <StatCard 
            icon={<Trash2 className="text-red-400"/>} 
            label="Cleanup Action" 
            value={task.duplicatesRemoved || 0} 
            sub="Redundant rows removed"
          />
        </div>

        {/* Applied Filters Section */}
        <div className="bg-white/5 border border-white/10 rounded-[2.5rem] p-8 mb-10">
          <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
            <div className="w-1.5 h-6 bg-[#7EF863] rounded-full"/>
            Cleaning Protocols Applied
          </h3>
          <div className="flex flex-wrap gap-4">
            {task.appliedFilters?.map((filter: string) => (
              <div key={filter} className="bg-[#020617] border border-white/5 px-6 py-4 rounded-2xl flex flex-col gap-1 min-w-[150px]">
                <span className="text-[10px] text-slate-500 font-black uppercase tracking-widest">{filter.split('_')[0]}</span>
                <span className="text-[#7EF863] font-bold">{filter}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10">
          {/* Bar Chart */}
          <div className="bg-[#0f172a] border border-white/5 rounded-[2.5rem] p-8">
            <div className="flex items-center gap-3 mb-8">
              <div className="p-2 bg-blue-500/10 rounded-xl">
                <BarChart3 className="text-blue-400" size={20}/>
              </div>
              <div>
                <h3 className="font-bold text-white">Data Comparison</h3>
                <p className="text-xs text-slate-500">Before & After Analysis</p>
              </div>
            </div>
            
            {/* Bar Chart Visualization */}
            <div className="space-y-6">
              {chartData.map((item, idx) => {
                const percentage = (item.value / task.rowsBefore) * 100;
                return (
                  <div key={idx} className="group">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm text-slate-400 group-hover:text-white transition-colors">{item.label}</span>
                      <span className="text-sm font-bold" style={{ color: item.color }}>{item.value.toLocaleString()}</span>
                    </div>
                    <div className="h-10 bg-slate-800/50 rounded-xl overflow-hidden relative">
                      <div 
                        className="h-full rounded-xl transition-all duration-1000 ease-out flex items-center justify-end pr-3"
                        style={{ 
                          width: `${percentage}%`, 
                          background: `linear-gradient(90deg, ${item.color}20, ${item.color})`,
                          boxShadow: `0 0 20px ${item.color}30`
                        }}
                      >
                        <span className="text-[10px] font-bold text-white/80">{percentage.toFixed(1)}%</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Legend */}
            <div className="flex gap-6 mt-8 pt-6 border-t border-white/5">
              {chartData.map((item, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ background: item.color }}/>
                  <span className="text-[10px] text-slate-500 uppercase tracking-wider">{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Donut Chart */}
          <div className="bg-[#0f172a] border border-white/5 rounded-[2.5rem] p-8">
            <div className="flex items-center gap-3 mb-8">
              <div className="p-2 bg-[#7EF863]/10 rounded-xl">
                <PieChart className="text-[#7EF863]" size={20}/>
              </div>
              <div>
                <h3 className="font-bold text-white">Data Distribution</h3>
                <p className="text-xs text-slate-500">Breakdown by Category</p>
              </div>
            </div>

            {/* Donut Chart SVG */}
            <div className="flex items-center justify-center">
              <div className="relative">
                <svg width="200" height="200" viewBox="0 0 200 200">
                  <DonutChart data={pieData} total={task.rowsBefore} />
                </svg>
                {/* Center Text */}
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-3xl font-black text-white">{efficiency}%</span>
                  <span className="text-[10px] text-slate-500 uppercase tracking-wider">Efficiency</span>
                </div>
              </div>
            </div>

            {/* Pie Legend */}
            <div className="grid grid-cols-3 gap-4 mt-8 pt-6 border-t border-white/5">
              {pieData.map((item, idx) => (
                <div key={idx} className="text-center">
                  <div className="flex items-center justify-center gap-2 mb-1">
                    <div className="w-2 h-2 rounded-full" style={{ background: item.color }}/>
                    <span className="text-[10px] text-slate-500 uppercase">{item.label}</span>
                  </div>
                  <span className="text-lg font-bold" style={{ color: item.color }}>{item.value.toLocaleString()}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Efficiency Meter */}
        <div className="bg-[#0f172a] border border-white/5 rounded-[2.5rem] p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-cyan-500/10 rounded-xl">
              <TrendingDown className="text-cyan-400" size={20}/>
            </div>
            <div>
              <h3 className="font-bold text-white">Cleaning Efficiency Score</h3>
              <p className="text-xs text-slate-500">Overall data retention percentage</p>
            </div>
          </div>

          {/* Gauge Meter */}
          <div className="relative h-6 bg-slate-800/50 rounded-full overflow-hidden">
            <div 
              className="absolute inset-y-0 left-0 rounded-full transition-all duration-1000"
              style={{
                width: `${efficiency}%`,
                background: efficiency > 80 ? 'linear-gradient(90deg, #22c55e, #7EF863)' : 
                            efficiency > 50 ? 'linear-gradient(90deg, #f59e0b, #fbbf24)' : 
                            'linear-gradient(90deg, #ef4444, #f87171)',
                boxShadow: efficiency > 80 ? '0 0 30px #7EF86350' : 
                           efficiency > 50 ? '0 0 30px #f59e0b50' : '0 0 30px #ef444450'
              }}
            />
            {/* Markers */}
            <div className="absolute inset-0 flex items-center justify-between px-2">
              {[0, 25, 50, 75, 100].map(mark => (
                <div key={mark} className="w-px h-3 bg-white/20"/>
              ))}
            </div>
          </div>
          <div className="flex justify-between mt-2 text-[10px] text-slate-600">
            <span>0%</span>
            <span>25%</span>
            <span>50%</span>
            <span>75%</span>
            <span>100%</span>
          </div>

          {/* Score Badge */}
          <div className="flex items-center justify-center mt-6">
            <div className={`px-6 py-3 rounded-2xl font-bold text-lg ${
              efficiency > 80 ? 'bg-green-500/10 text-green-400 border border-green-500/20' :
              efficiency > 50 ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' :
              'bg-red-500/10 text-red-400 border border-red-500/20'
            }`}>
              {efficiency > 80 ? '🎯 Excellent' : efficiency > 50 ? '⚡ Good' : '⚠️ Needs Review'} — {efficiency}% Data Retained
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// مكون فرعي للبطاقات الإحصائية
function StatCard({ icon, label, value, sub }: any) {
  return (
    <div className="bg-[#0f172a] border border-white/5 p-8 rounded-[2.5rem] hover:border-white/20 transition-all group">
      <div className="mb-4 p-3 bg-white/5 w-fit rounded-2xl group-hover:scale-110 transition-transform">{icon}</div>
      <p className="text-slate-500 text-sm font-medium mb-1">{label}</p>
      <h2 className="text-4xl font-black text-white mb-2">{value}</h2>
      <p className="text-xs text-slate-600 font-mono italic">{sub}</p>
    </div>
  );
}

// Donut Chart Component
function DonutChart({ data, total }: { data: { label: string; value: number; color: string }[]; total: number }) {
  const radius = 80;
  const strokeWidth = 25;
  const center = 100;
  const circumference = 2 * Math.PI * radius;
  
  let cumulativePercent = 0;

  return (
    <g>
      {/* Background circle */}
      <circle
        cx={center}
        cy={center}
        r={radius}
        fill="none"
        stroke="#1e293b"
        strokeWidth={strokeWidth}
      />
      
      {/* Data segments */}
      {data.map((item, idx) => {
        const percent = total > 0 ? (item.value / total) * 100 : 0;
        const strokeDasharray = `${(percent / 100) * circumference} ${circumference}`;
        const rotation = cumulativePercent * 3.6 - 90; // Convert percentage to degrees
        cumulativePercent += percent;

        return (
          <circle
            key={idx}
            cx={center}
            cy={center}
            r={radius}
            fill="none"
            stroke={item.color}
            strokeWidth={strokeWidth}
            strokeDasharray={strokeDasharray}
            strokeLinecap="round"
            transform={`rotate(${rotation} ${center} ${center})`}
            style={{
              filter: `drop-shadow(0 0 8px ${item.color}50)`,
              transition: 'stroke-dasharray 1s ease-out'
            }}
          />
        );
      })}
    </g>
  );
}