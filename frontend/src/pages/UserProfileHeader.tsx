import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { User, Clock, Database, LogOut, ArrowLeft, Shield, Mail, Calendar, FileText, Sparkles, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function UserProfileHeader() {
  const [userData, setUserData] = useState<any>(null);
  const [history, setHistory] = useState<any[]>([]);
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const config = { headers: { Authorization: `Bearer ${token}` } };
        // جلب بيانات المستخدم
        const userRes = await axios.get("http://localhost:8080/api/auth/me", config);
        setUserData(userRes.data);
        // جلب التاريخ
        const historyRes = await axios.get("http://localhost:8080/api/cleaning/history", config);
        setHistory(historyRes.data);
      } catch (err) {
        console.error("Error fetching profile data", err);
      }
    };
    if (token) fetchData();
  }, [token]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  // دالة التوجيه لصفحة التفاصيل مع تمرير البيانات
  const goToAnalytics = (task: any) => {
    navigate(`/analytics/${task.id}`, { state: { task } });
  };

  return (
    <div className="min-h-screen bg-[#020617] text-white">
      {/* Header Bar */}
      <div className="bg-[#0f172a]/80 backdrop-blur-xl border-b border-white/5 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <button 
            onClick={() => navigate('/board')}
            className="flex items-center gap-2 text-slate-400 hover:text-[#7EF863] transition-all group"
          >
            <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform"/>
            <span className="text-sm font-medium">Back to Dashboard</span>
          </button>
          
          <h1 className="text-lg font-bold text-[#7EF863]">
            DataClean <span className="text-white/60 font-light">Pro</span>
          </h1>

          <button 
            onClick={handleLogout}
            className="flex items-center gap-2 text-red-400 hover:bg-red-500/10 px-4 py-2 rounded-xl transition-all text-sm font-medium"
          >
            <LogOut size={16}/> Logout
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6 lg:p-10">
        {/* Profile Hero Section */}
        <div className="relative bg-gradient-to-br from-[#0f172a] to-[#1e293b] border border-white/10 rounded-[2rem] overflow-hidden mb-10">
          <div className="absolute inset-0 opacity-5">
            <div className="absolute top-0 right-0 w-96 h-96 bg-[#7EF863] rounded-full blur-[150px]"/>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-green-500 rounded-full blur-[100px]"/>
          </div>

          <div className="relative p-8 lg:p-12">
            <div className="flex flex-col lg:flex-row items-center lg:items-start gap-8">
              <div className="relative">
                <div className="h-32 w-32 bg-gradient-to-br from-[#7EF863] to-green-500 rounded-3xl flex items-center justify-center text-black font-black text-5xl shadow-2xl shadow-green-500/30 rotate-3 hover:rotate-0 transition-transform duration-500">
                  {userData?.username?.charAt(0).toUpperCase() || 'U'}
                </div>
                <div className="absolute -bottom-2 -right-2 bg-[#7EF863] text-black p-2 rounded-xl">
                  <Sparkles size={16}/>
                </div>
              </div>

              <div className="flex-1 text-center lg:text-left">
                <div className="flex flex-col lg:flex-row items-center gap-3 mb-4">
                  <h1 className="text-3xl lg:text-4xl font-black text-white">
                    {userData?.username || 'Loading...'}
                  </h1>
                  <span className="px-4 py-1.5 bg-[#7EF863]/10 border border-[#7EF863]/30 rounded-full text-[#7EF863] text-xs font-bold uppercase tracking-wider">
                    {userData?.role || 'User'}
                  </span>
                </div>

                <div className="flex flex-wrap justify-center lg:justify-start gap-6 text-slate-400">
                  <div className="flex items-center gap-2">
                    <Mail size={16} className="text-[#7EF863]"/>
                    <span className="text-sm">{userData?.email || '...'}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Shield size={16} className="text-[#7EF863]"/>
                    <span className="text-sm">Account Active</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <FileText size={16} className="text-[#7EF863]"/>
                    <span className="text-sm">{history.length} Files Cleaned</span>
                  </div>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="bg-white/5 border border-white/10 p-5 rounded-2xl text-center min-w-[100px]">
                  <p className="text-3xl font-black text-[#7EF863]">{history.length}</p>
                  <p className="text-[10px] text-slate-500 uppercase tracking-widest mt-1">Tasks</p>
                </div>
                <div className="bg-white/5 border border-white/10 p-5 rounded-2xl text-center min-w-[100px]">
                  <p className="text-3xl font-black text-[#7EF863]">100%</p>
                  <p className="text-[10px] text-slate-500 uppercase tracking-widest mt-1">Success</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* History Section */}
        <div className="space-y-6">
          <div className="flex items-center justify-between px-2">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-[#7EF863]/10 rounded-xl">
                <Clock size={18} className="text-[#7EF863]"/>
              </div>
              <div>
                <h2 className="text-xl font-bold text-white">Cleaning History</h2>
                <p className="text-xs text-slate-500">Click on a card to see detailed analytics</p>
              </div>
            </div>
            <span className="text-xs text-slate-600 bg-white/5 px-3 py-1 rounded-full">
              {history.length} records
            </span>
          </div>
          
          {history.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {history.map((task, index) => (
                <div 
                  key={task.id} 
                  onClick={() => goToAnalytics(task)}
                  className="bg-[#0f172a] border border-white/5 p-6 rounded-2xl hover:border-[#7EF863]/30 hover:bg-[#0f172a]/80 transition-all duration-300 group cursor-pointer relative overflow-hidden"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  {/* Hover Decoration */}
                  <div className="absolute top-0 right-0 w-20 h-20 bg-[#7EF863]/5 blur-2xl group-hover:bg-[#7EF863]/10 transition-colors"/>
                  
                  <div className="flex justify-between items-start mb-4">
                    <div className="p-3 bg-gradient-to-br from-[#7EF863]/20 to-green-500/10 rounded-xl group-hover:scale-110 transition-transform">
                      <Database className="text-[#7EF863]" size={20}/>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold text-[#7EF863] uppercase border border-[#7EF863]/20 px-2 py-0.5 rounded-full group-hover:bg-[#7EF863] group-hover:text-black transition-colors">Details</span>
                    </div>
                  </div>
                  
                  <h3 className="text-white font-semibold truncate mb-2 group-hover:text-[#7EF863] transition-colors">
                    {task.fileName}
                  </h3>
                  
                  <div className="flex items-center justify-between mt-4">
                    <div className="flex items-center gap-2 text-slate-500">
                      <Calendar size={12}/>
                      <span className="text-xs">
                        {new Date(task.processedAt).toLocaleDateString()}
                      </span>
                    </div>
                    <ChevronRight size={16} className="text-slate-600 group-hover:text-[#7EF863] group-hover:translate-x-1 transition-all"/>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-[#0f172a] border border-white/5 rounded-2xl p-12 text-center">
              <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4">
                <FileText size={32} className="text-slate-600"/>
              </div>
              <h3 className="text-lg font-semibold text-slate-400 mb-2">No History Yet</h3>
              <p className="text-sm text-slate-600 mb-6">Start cleaning your data to see your activity here</p>
              <button 
                onClick={() => navigate('/clean')}
                className="bg-[#7EF863] text-black font-bold px-6 py-3 rounded-xl hover:bg-[#6de052] transition-colors"
              >
                Start Cleaning
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}