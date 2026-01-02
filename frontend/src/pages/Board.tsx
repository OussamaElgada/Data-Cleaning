import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Database, Table, Sparkles, LogOut, ArrowRight, ChevronDown, User, Clock } from "lucide-react";
import axios from "axios";
import bgVideo from "../assets/greenworld.mp4";

export default function Board() {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false); // حالة الـ Dropdown
  const [userData, setUserData] = useState<any>(null); // بيانات المستخدم

  // جلب بيانات المستخدم عند الدخول للـ Board
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) {
          navigate("/login");
          return;
        }
        const res = await axios.get("http://localhost:8080/api/auth/me", {
          headers: { Authorization: `Bearer ${token}` }
        });
        setUserData(res.data);
      } catch (err) {
        console.error("Failed to fetch user. Redirecting to login...");
        navigate("/login");
      }
    };
    fetchUser();
  }, [navigate]);

  const modules = [
    {
      title: 'Database Connection',
      desc: 'Connect to MySQL, Oracle, or SQL Server dynamically.',
      icon: <Database size={32} />,
      path: '/connect',
    },
    {
      title: 'Extraction & Preview',
      desc: 'Browse tables, metadata and preview your data live.',
      icon: <Table size={32} />,
      path: '/extract',
    },
    {
      title: 'Data Cleaning',
      desc: 'Apply normalization and cleaning rules to your dataset.',
      icon: <Sparkles size={32} />,
      path: '/clean',
    }
  ];

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="relative min-h-screen overflow-hidden font-sans">
      {/* Background Video */}
      <video autoPlay loop muted className="absolute w-full h-full object-cover">
        <source src={bgVideo} type="video/mp4" />
      </video>

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-[2px]"></div>

      <div className="relative z-10 p-8">
        {/* Header Section */}
        <div className="flex justify-between items-center mb-16 max-w-7xl mx-auto">
          <div>
            <h1 className="text-4xl font-extrabold text-[#7EF863]">
              DataClean <span className="text-white text-2xl font-light">Pro v1.0</span>
            </h1>
            <p className="text-gray-300 mt-2 italic">Cleaning the world, one record at a time 🌍</p>
          </div>
          
          {/* User Menu Dropdown */}
          <div className="relative">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="flex items-center gap-3 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 p-2 pr-5 rounded-full transition-all group"
            >
              <div className="h-10 w-10 bg-[#7EF863] rounded-full flex items-center justify-center text-[#197005] font-black shadow-lg group-hover:scale-105 transition-transform">
                {userData?.username ? userData.username[0].toUpperCase() : "U"}
              </div>
              <div className="text-left hidden sm:block">
                <p className="text-[10px] text-[#7EF863] uppercase font-black leading-none mb-1 tracking-wider">Active User</p>
                <p className="text-sm font-bold text-white leading-none">{userData?.username || "Loading..."}</p>
              </div>
              <ChevronDown size={16} className={`text-white transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
            </button>

            {/* Dropdown Content */}
            {isOpen && (
              <>
                {/* Invisible backdrop to close dropdown when clicking outside */}
                <div className="fixed inset-0 z-10" onClick={() => setIsOpen(false)}></div>
                
                <div className="absolute right-0 mt-4 w-64 bg-black/80 backdrop-blur-xl border border-white/10 rounded-3xl shadow-2xl z-20 overflow-hidden animate-in fade-in zoom-in duration-200">
                  <div className="p-5 border-b border-white/10 bg-white/5">
                    <p className="text-xs font-mono text-[#7EF863] mb-1">Signed in as</p>
                    <p className="font-bold text-white truncate">{userData?.email || "..."}</p>
                  </div>

                  <div className="p-2">
                    <button 
                      onClick={() => { navigate("/profile"); setIsOpen(false); }}
                      className="w-full flex items-center gap-3 p-3 rounded-2xl hover:bg-white/10 text-gray-300 hover:text-[#7EF863] transition-all"
                    >
                      <User size={18} />
                      <span className="text-sm font-medium">Profile Settings</span>
                    </button>

                    <button 
                      onClick={() => { navigate("/profile"); setIsOpen(false); }}
                      className="w-full flex items-center gap-3 p-3 rounded-2xl hover:bg-white/10 text-gray-300 hover:text-[#7EF863] transition-all"
                    >
                      <Clock size={18} />
                      <span className="text-sm font-medium">Cleaning History</span>
                    </button>
                  </div>

                  <div className="p-2 border-t border-white/10">
                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-3 p-3 rounded-2xl hover:bg-red-500/20 text-red-400 hover:text-red-300 transition-all"
                    >
                      <LogOut size={18} />
                      <span className="text-sm font-bold">Log Out</span>
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Cards Grid */}
        <div className="flex flex-col md:flex-row gap-8 justify-center items-stretch max-w-7xl mx-auto">
          {modules.map((m, i) => (
            <div 
              key={i}
              onClick={() => navigate(m.path)}
              className="flex-1 group cursor-pointer bg-white/10 backdrop-blur-md border border-white/20 p-8 rounded-3xl hover:bg-[#197005]/40 hover:border-[#7EF863] transition-all duration-500 shadow-2xl"
            >
              <div className="bg-[#7EF863] text-[#197005] w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                {m.icon}
              </div>
              
              <h3 className="text-2xl font-bold text-white mb-3">{m.title}</h3>
              <p className="text-gray-300 mb-8 leading-relaxed">
                {m.desc}
              </p>
              
              <div className="flex items-center text-[#7EF863] font-bold group-hover:translate-x-3 transition-transform">
                Get Started <ArrowRight size={20} className="ml-2" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}