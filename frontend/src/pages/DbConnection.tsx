import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Database, Server, Key, User, Hash } from 'lucide-react';
import type { DBConfig, DBType } from '../types/database';
import { extractData } from '../services/extractionService';

const DbConnection = () => {
  const navigate = useNavigate();
  const [config, setConfig] = useState<DBConfig>({
    type: 'MYSQL',
    host: 'localhost',
    port: 3306,
    dbName: '',
    username: '',
    password: ''
  });
  const [isLoading, setIsLoading] = useState(false);

  const dbTypes: { type: DBType; defaultPort: number }[] = [
    { type: 'MYSQL', defaultPort: 3306 },
    { type: 'POSTGRES', defaultPort: 5432 },
    { type: 'ORACLE', defaultPort: 1521 },
    { type: 'MSSQL', defaultPort: 1433 },
  ];

  const handleDbTypeChange = (dbType: DBType, defaultPort: number) => {
    setConfig({ ...config, type: dbType, port: defaultPort });
  };

  const handleConnect = async () => {
    setIsLoading(true);
    try {
        const testQuery = "SELECT 1"; 
        
        await extractData(config.type, testQuery); 
        
        localStorage.setItem('dbConfig', JSON.stringify(config));
        
        alert("Connection Successful! Moving to Extraction...");
        
        navigate('/extract'); 
        
    } catch (error) {
        console.error("Connection failed", error);
        alert("Could not connect to the database. Please check your credentials.");
    } finally {
        setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 p-8">
      {/* Back Button */}
      <button
        onClick={() => navigate('/board')}
        className="flex items-center gap-2 text-[#7EF863] hover:text-white mb-8 transition-colors"
      >
        <ArrowLeft size={20} /> Back to Dashboard
      </button>

      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-[#7EF863] rounded-2xl mb-4">
            <Database size={32} className="text-[#197005]" />
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">Database Connection</h1>
          <p className="text-gray-400">Enter your database credentials to connect</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Left Side: DB Selection */}
          <div className="md:col-span-1 space-y-4">
            <h2 className="text-lg font-semibold text-[#7EF863] mb-4 flex items-center gap-2">
              <Server size={18} /> Database Type
            </h2>
            {dbTypes.map(({ type, defaultPort }) => (
              <button
                key={type}
                onClick={() => handleDbTypeChange(type, defaultPort)}
                className={`w-full p-4 rounded-xl font-bold transition-all text-left border ${
                  config.type === type
                    ? 'bg-[#197005] text-white border-[#7EF863] shadow-lg shadow-[#7EF863]/20 scale-105'
                    : 'bg-white/5 text-gray-300 border-white/10 hover:bg-white/10 hover:border-[#7EF863]/50'
                }`}
              >
                {type}
                <span className="block text-xs mt-1 opacity-70">Default port: {defaultPort}</span>
              </button>
            ))}
          </div>

          {/* Right Side: Form */}
          <div className="md:col-span-2 bg-white/5 backdrop-blur-md p-8 rounded-3xl border border-white/10">
            <div className="grid grid-cols-2 gap-6">
              {/* Host */}
              <div className="col-span-2 md:col-span-1">
                <label className="flex items-center gap-2 text-sm font-medium text-gray-300 mb-2">
                  <Server size={14} /> Host
                </label>
                <input
                  type="text"
                  value={config.host}
                  placeholder="localhost or IP address"
                  onChange={(e) => setConfig({ ...config, host: e.target.value })}
                  className="w-full p-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-500 focus:ring-2 focus:ring-[#7EF863] focus:border-transparent outline-none transition-all"
                />
              </div>

              {/* Port */}
              <div className="col-span-2 md:col-span-1">
                <label className="flex items-center gap-2 text-sm font-medium text-gray-300 mb-2">
                  <Hash size={14} /> Port
                </label>
                <input
                  type="number"
                  value={config.port}
                  placeholder="3306"
                  onChange={(e) => setConfig({ ...config, port: parseInt(e.target.value) || 0 })}
                  className="w-full p-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-500 focus:ring-2 focus:ring-[#7EF863] focus:border-transparent outline-none transition-all"
                />
              </div>

              {/* Database Name */}
              <div className="col-span-2">
                <label className="flex items-center gap-2 text-sm font-medium text-gray-300 mb-2">
                  <Database size={14} /> Database Name
                </label>
                <input
                  type="text"
                  value={config.dbName}
                  placeholder="e.g. sales_db"
                  onChange={(e) => setConfig({ ...config, dbName: e.target.value })}
                  className="w-full p-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-500 focus:ring-2 focus:ring-[#7EF863] focus:border-transparent outline-none transition-all"
                />
              </div>

              {/* Username */}
              <div className="col-span-2 md:col-span-1">
                <label className="flex items-center gap-2 text-sm font-medium text-gray-300 mb-2">
                  <User size={14} /> Username
                </label>
                <input
                  type="text"
                  value={config.username}
                  placeholder="root"
                  onChange={(e) => setConfig({ ...config, username: e.target.value })}
                  className="w-full p-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-500 focus:ring-2 focus:ring-[#7EF863] focus:border-transparent outline-none transition-all"
                />
              </div>

              {/* Password */}
              <div className="col-span-2 md:col-span-1">
                <label className="flex items-center gap-2 text-sm font-medium text-gray-300 mb-2">
                  <Key size={14} /> Password
                </label>
                <input
                  type="password"
                  value={config.password}
                  placeholder="••••••••"
                  onChange={(e) => setConfig({ ...config, password: e.target.value })}
                  className="w-full p-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-500 focus:ring-2 focus:ring-[#7EF863] focus:border-transparent outline-none transition-all"
                />
              </div>
            </div>

            <button
              onClick={handleConnect}
              disabled={isLoading}
              className="w-full mt-8 bg-[#7EF863] hover:bg-[#197005] text-[#197005] hover:text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-[#7EF863]/20 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <div className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin"></div>
                  Connecting...
                </>
              ) : (
                'Test & Save Connection'
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DbConnection;