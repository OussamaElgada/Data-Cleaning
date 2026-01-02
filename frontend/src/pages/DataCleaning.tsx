import React, { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDropzone } from 'react-dropzone';
import axios from 'axios';
import { Upload, Database, Layers, Play, Table, CheckCircle, Loader2, ArrowRight } from 'lucide-react';

export default function DataCleaning() {
  const navigate = useNavigate();
  const [files, setFiles] = useState<File[]>([]);
  const [masterFile, setMasterFile] = useState<string>("");
  const [availableCols, setAvailableCols] = useState<string[]>([]);
  const [avgCols, setAvgCols] = useState<string[]>([]);
  const [cleanedData, setCleanedData] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    setFiles(prev => [...prev, ...acceptedFiles]);
    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target?.result as string;
      const headers = text.split('\n')[0].split(',').map(h => h.trim());
      setAvailableCols(headers);
    };
    reader.readAsText(acceptedFiles[0]);
  }, []);

  const { getRootProps, getInputProps } = useDropzone({ onDrop });

  const handleRun = async () => {
    if (files.length === 0 || !masterFile) return alert("Select files and a Master Header!");
    
    setLoading(true);
    const formData = new FormData();
    files.forEach(f => formData.append('files', f));
    formData.append('masterHeaderFile', masterFile);
    avgCols.forEach(c => formData.append('numericColumns', c));

    // 1. جلب الـ Token من الـ localStorage
    const token = localStorage.getItem("token");

    try {
      const res = await axios.post('http://localhost:8080/api/cleaning/process', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
          // 2. إرسال الـ Token في الـ Header
          'Authorization': `Bearer ${token}` 
        }
      });
      setCleanedData(res.data);
    } catch (e: any) {
      console.error(e);
      if (e.response?.status === 403 || e.response?.status === 401) {
          alert("Session expired or Unauthorized. Please Login again.");
      } else {
          alert("Error processing data");
      }
    } finally {
      setLoading(false);
    }
  };

  const downloadCSV = () => {
    if (cleanedData.length === 0) return;

    // 1. استخراج العناوين (Headers)
    const headers = Object.keys(cleanedData[0]).join(",");

    // 2. استخراج الأسطر (Rows)
    const rows = cleanedData.map(row => 
      Object.values(row).map(value => `"${value ?? ""}"`).join(",")
    );

    // 3. دمج العناوين مع الأسطر
    const csvContent = [headers, ...rows].join("\n");

    // 4. إنشاء ملف Blob وتحميله
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `cleaned_data_${new Date().getTime()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-[#020617] text-white p-10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Sidebar Controls */}
        <div className="lg:col-span-4 space-y-6 bg-[#0f172a] p-8 rounded-[2rem] border border-white/5 shadow-2xl">
          <h2 className="text-[#7EF863] font-bold flex items-center gap-2"><Layers size={20}/> 1. MASTER HEADER</h2>
          <select 
            className="w-full bg-black/40 border border-slate-800 p-3 rounded-xl text-sm outline-none focus:border-[#7EF863]"
            onChange={(e) => setMasterFile(e.target.value)}
            value={masterFile}
          >
            <option value="">Choose Reference File</option>
            {files.map(f => <option key={f.name} value={f.name}>{f.name}</option>)}
          </select>

          <h2 className="text-[#7EF863] font-bold flex items-center gap-2 pt-4"><Database size={20}/> 2. AVG IMPUTATION</h2>
          <div className="flex flex-wrap gap-2">
            {availableCols.map(col => (
              <button 
                key={col}
                onClick={() => setAvgCols(prev => prev.includes(col) ? prev.filter(c => c !== col) : [...prev, col])}
                className={`px-3 py-1 rounded-full text-[10px] border transition-all ${avgCols.includes(col) ? 'bg-[#7EF863] text-black border-[#7EF863]' : 'border-slate-700 text-slate-500'}`}
              >
                {col}
              </button>
            ))}
          </div>

          <div {...getRootProps()} className="border-2 border-dashed border-slate-800 p-6 rounded-2xl text-center cursor-pointer hover:border-[#7EF863] transition-all">
            <input {...getInputProps()} />
            <Upload className="mx-auto text-slate-500 mb-2"/>
            <p className="text-xs text-slate-400">Add CSV/Excel Files</p>
          </div>

          <button 
            onClick={handleRun}
            disabled={loading}
            className="w-full bg-[#7EF863] text-black font-black py-4 rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-[#7EF863]/20 disabled:opacity-50"
          >
            {loading ? <Loader2 className="animate-spin"/> : <Play size={18} fill="currentColor"/>}
            RUN SMART CLEAN
          </button>

          <button 
            onClick={() => navigate('/board')}
            className="w-full bg-slate-800 hover:bg-slate-700 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-all border border-slate-700"
          >
            <ArrowRight size={18}/>
            GO TO BOARD
          </button>
        </div>

        {/* Results Preview */}
        <div className="lg:col-span-8 bg-[#0f172a] rounded-[2rem] border border-white/5 overflow-hidden h-[750px] shadow-2xl flex flex-col">
          {cleanedData.length > 0 ? (
            <div className="h-full flex flex-col">
              {/* Table Header Bar */}
              <div className="p-5 bg-gradient-to-r from-[#0f172a] to-[#1e293b] flex items-center justify-between border-b border-white/10">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#7EF863]/10 flex items-center justify-center">
                    <CheckCircle className="text-[#7EF863]" size={20}/>
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white">Cleaned Data Preview</h3>
                    <p className="text-[10px] text-slate-500 font-mono">{cleanedData.length} rows × {Object.keys(cleanedData[0]).length} columns</p>
                  </div>
                </div>
                <button 
                  onClick={downloadCSV}
                  className="flex items-center gap-2 bg-[#7EF863] hover:bg-[#6ae052] text-black px-5 py-2.5 rounded-xl text-xs font-bold transition-all shadow-lg shadow-[#7EF863]/20"
                >
                  <Upload size={14} className="rotate-180"/>
                  EXPORT CSV
                </button>
              </div>

              {/* Table Container */}
              <div className="flex-1 overflow-auto">
                <table className="w-full text-left text-sm border-collapse">
                  {/* Table Head */}
                  <thead className="sticky top-0 z-10">
                    <tr className="bg-gradient-to-r from-slate-900 to-slate-800">
                      <th className="px-4 py-4 text-[10px] text-slate-500 font-bold uppercase tracking-wider border-b border-white/10 w-16 text-center">
                        #
                      </th>
                      {Object.keys(cleanedData[0]).map((k, idx) => (
                        <th 
                          key={k} 
                          className="px-4 py-4 text-[10px] font-bold uppercase tracking-wider border-b border-white/10 whitespace-nowrap"
                          style={{ color: idx % 2 === 0 ? '#7EF863' : '#38bdf8' }}
                        >
                          <div className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full" style={{ background: idx % 2 === 0 ? '#7EF863' : '#38bdf8' }}></span>
                            {k}
                          </div>
                        </th>
                      ))}
                    </tr>
                  </thead>

                  {/* Table Body */}
                  <tbody>
                    {cleanedData.map((row, i) => (
                      <tr 
                        key={i} 
                        className={`
                          group transition-all duration-200 cursor-pointer
                          ${i % 2 === 0 ? 'bg-slate-900/30' : 'bg-slate-800/20'}
                          hover:bg-[#7EF863]/5 hover:shadow-[inset_0_0_0_1px_rgba(126,248,99,0.1)]
                        `}
                      >
                        {/* Row Number */}
                        <td className="px-4 py-3.5 text-center border-b border-white/5">
                          <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-slate-800 text-[10px] font-bold text-slate-500 group-hover:bg-[#7EF863]/20 group-hover:text-[#7EF863] transition-all">
                            {i + 1}
                          </span>
                        </td>

                        {/* Data Cells */}
                        {Object.values(row).map((v: any, j) => (
                          <td 
                            key={j} 
                            className="px-4 py-3.5 border-b border-white/5 text-slate-300 group-hover:text-white transition-colors"
                          >
                            {v === null || v === undefined || v === '' ? (
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-500/10 text-amber-400 text-[10px] font-medium">
                                N/A
                              </span>
                            ) : typeof v === 'number' ? (
                              <span className="font-mono text-cyan-400">{v.toLocaleString()}</span>
                            ) : (
                              <span className="truncate max-w-[200px] inline-block" title={String(v)}>
                                {String(v)}
                              </span>
                            )}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Table Footer */}
              <div className="p-4 bg-slate-900/50 border-t border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-4 text-[10px] text-slate-500">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#7EF863]"></span>
                    <span>Data cleaned successfully</span>
                  </div>
                  <div className="h-3 w-px bg-slate-700"></div>
                  <span>Total Records: <span className="text-[#7EF863] font-bold">{cleanedData.length}</span></span>
                </div>
                <div className="text-[10px] text-slate-600 font-mono">
                  Last updated: {new Date().toLocaleTimeString()}
                </div>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-full space-y-6">
              <div className="relative">
                <div className="absolute inset-0 bg-[#7EF863]/5 blur-3xl rounded-full"></div>
                <Table size={100} strokeWidth={0.5} className="text-slate-700 relative"/>
              </div>
              <div className="text-center space-y-2">
                <p className="text-xl font-light text-slate-600">No Data Yet</p>
                <p className="text-xs text-slate-700">Upload files and run Smart Clean to see results</p>
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}