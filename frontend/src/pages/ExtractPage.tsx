import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Download, Play, Table as TableIcon, ChevronRight, CheckCircle2, LayoutPanelLeft, ArrowLeft, Loader2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function ExtractPage() {
  const navigate = useNavigate();
  const [tables, setTables] = useState<string[]>([]);
  const [selectedTable, setSelectedTable] = useState("");
  const [columns, setColumns] = useState<string[]>([]);
  const [selectedColumns, setSelectedColumns] = useState<string[]>([]);
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [tablesLoading, setTablesLoading] = useState(true);

  // 1. جلب الجداول (Tables) عند تحميل الصفحة
  useEffect(() => {
    const fetchTables = async () => {
      try {
        const savedConfig = localStorage.getItem('dbConfig');
        if (!savedConfig) return navigate('/connect');
        
        const response = await axios.post('http://localhost:8080/api/extract/tables', JSON.parse(savedConfig));
        setTables(response.data);
      } catch (err) {
        console.error("Failed to fetch tables", err);
      } finally {
        setTablesLoading(false);
      }
    };
    fetchTables();
  }, [navigate]);

  // 2. جلب الأعمدة (Columns) عند اختيار جدول
  const handleTableSelect = async (tableName: string) => {
    setSelectedTable(tableName);
    setSelectedColumns([]); 
    setData([]);
    
    try {
      const savedConfig = localStorage.getItem('dbConfig');
      const response = await axios.post('http://localhost:8080/api/extract/columns', {
        db: JSON.parse(savedConfig!),
        query: tableName 
      });
      setColumns(response.data);
    } catch (err) {
      alert("Error fetching columns");
    }
  };

  const buildQuery = () => {
    const cols = selectedColumns.length > 0 ? selectedColumns.join(', ') : '*';
    return `SELECT ${cols} FROM ${selectedTable}`;
  };

  const handleExecute = async () => {
    setLoading(true);
    try {
      const savedConfig = localStorage.getItem('dbConfig');
      const response = await axios.post('http://localhost:8080/api/extract', {
        db: JSON.parse(savedConfig!),
        query: buildQuery()
      });
      setData(response.data);
    } catch (err) {
      alert("Extraction failed");
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = async () => {
    try {
      const savedConfig = localStorage.getItem('dbConfig');
      const response = await axios.post('http://localhost:8080/api/extract/download', 
        { db: JSON.parse(savedConfig!), query: buildQuery() }, 
        { responseType: 'blob' }
      );
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `${selectedTable}_cleaned.csv`);
      link.click();
      alert("Cleaned data downloaded! Returning to Dashboard.");
      navigate('/board');
    } catch (err) {
      alert("Download failed");
    }
  };

  return (
    <div className="flex min-h-screen bg-[#0f172a] text-gray-100 font-sans">
      {/* Sidebar - Tables List */}
      <div className="w-72 bg-[#1e293b]/50 backdrop-blur-xl border-r border-white/10 flex flex-col shadow-2xl">
        <div className="p-6 border-b border-white/10">
          <button 
            onClick={() => navigate('/board')}
            className="flex items-center gap-2 text-[#7EF863] hover:text-white transition-colors mb-4 text-sm"
          >
            <ArrowLeft size={16} /> Dashboard
          </button>
          <h3 className="flex items-center gap-2 font-bold text-lg text-white">
            <LayoutPanelLeft size={20} className="text-[#7EF863]" /> Database Explorer
          </h3>
        </div>
        
        <div className="flex-1 overflow-y-auto p-4 space-y-2">
          {tablesLoading ? (
            <div className="flex justify-center p-8"><Loader2 className="animate-spin text-[#7EF863]" /></div>
          ) : (
            tables.map(t => (
              <button
                key={t}
                onClick={() => handleTableSelect(t)}
                className={`w-full flex items-center justify-between p-3 rounded-xl transition-all text-sm font-medium border ${
                  selectedTable === t 
                  ? 'bg-[#197005] border-[#7EF863] text-white shadow-lg shadow-[#7EF863]/10' 
                  : 'bg-white/5 border-transparent text-gray-400 hover:bg-white/10 hover:text-white'
                }`}
              >
                <div className="flex items-center gap-2">
                  <TableIcon size={16} /> {t}
                </div>
                {selectedTable === t && <ChevronRight size={14} />}
              </button>
            ))
          )}
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 p-8 overflow-y-auto">
        {selectedTable ? (
          <div className="max-w-6xl mx-auto space-y-6">
            {/* Column Selector Card */}
            <div className="bg-[#1e293b] border border-white/10 p-8 rounded-3xl shadow-2xl">
              <h2 className="text-2xl font-bold text-white mb-2">
                Table: <span className="text-[#7EF863]">{selectedTable}</span>
              </h2>
              <p className="text-gray-400 text-sm mb-6 font-mono opacity-60">
                SQL: SELECT {selectedColumns.length > 0 ? selectedColumns.join(', ') : '*'} FROM {selectedTable}
              </p>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
                {columns.map(col => (
                  <button
                    key={col}
                    onClick={() => {
                      if (selectedColumns.includes(col)) setSelectedColumns(selectedColumns.filter(c => c !== col));
                      else setSelectedColumns([...selectedColumns, col]);
                    }}
                    className={`flex items-center gap-2 p-3 rounded-xl border transition-all text-sm ${
                      selectedColumns.includes(col)
                      ? 'border-[#7EF863] bg-[#7EF863]/10 text-[#7EF863]'
                      : 'border-white/5 bg-white/5 text-gray-400 hover:border-white/20'
                    }`}
                  >
                    <CheckCircle2 size={16} className={selectedColumns.includes(col) ? 'opacity-100' : 'opacity-20'} />
                    {col}
                  </button>
                ))}
              </div>

              <div className="flex gap-4">
                <button
                  onClick={handleExecute}
                  disabled={loading}
                  className="bg-[#7EF863] text-[#0f172a] px-10 py-3 rounded-2xl font-bold hover:bg-white transition-all shadow-lg shadow-[#7EF863]/20 flex items-center gap-2 disabled:opacity-50"
                >
                  {loading ? <Loader2 className="animate-spin" size={18} /> : <Play size={18} fill="currentColor" />} 
                  Preview Records
                </button>
                {data.length > 0 && (
                  <button
                    onClick={handleDownload}
                    className="bg-transparent border-2 border-[#7EF863] text-[#7EF863] px-10 py-3 rounded-2xl font-bold hover:bg-[#7EF863] hover:text-[#0f172a] transition-all flex items-center gap-2"
                  >
                    <Download size={18} /> Clean & Download
                  </button>
                )}
              </div>
            </div>

            {/* Data Preview Table */}
            {data.length > 0 && (
              <div className="bg-[#1e293b] rounded-3xl border border-white/10 shadow-2xl overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead className="bg-black/30 text-[#7EF863] text-xs uppercase tracking-widest">
                      <tr>
                        {Object.keys(data[0]).map(key => (
                          <th key={key} className="p-4 font-bold border-b border-white/5">{key}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {data.map((row, i) => (
                        <tr key={i} className="hover:bg-white/[0.02] transition-colors">
                          {Object.values(row).map((val: any, j) => (
                            <td key={j} className="p-4 text-sm text-gray-300 truncate max-w-[200px]">
                              {val === "N/A" ? <span className="text-red-400/50 italic">null</span> : val?.toString()}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-gray-600 space-y-4 animate-pulse">
            <LayoutPanelLeft size={80} strokeWidth={1} />
            <p className="text-xl font-light">Select a table to begin extraction</p>
          </div>
        )}
      </div>
    </div>
  );
}