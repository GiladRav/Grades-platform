
import React, { useState, useMemo } from 'react';
import { getAllStudents } from '../services/dataService';
import { StudentRecord } from '../types';

interface AdminDashboardProps {
  onLogout: () => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ onLogout }) => {
  const students = useMemo(() => getAllStudents(), []);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredStudents = useMemo(() => {
    return students.filter(s => 
      `${s.firstName} ${s.lastName}`.includes(searchTerm) || 
      s.id.includes(searchTerm) ||
      s.firstName.includes(searchTerm) ||
      s.lastName.includes(searchTerm)
    );
  }, [students, searchTerm]);

  const stats = useMemo(() => {
    const total = students.length;
    const avg = total > 0 ? (students.reduce((acc, s) => acc + s.grade, 0) / total).toFixed(1) : 0;
    const topGrades = students.filter(s => s.grade >= 95).length;
    return { total, avg, topGrades };
  }, [students]);

  return (
    <div className="space-y-4 animate-in fade-in duration-700 pb-12">
      {/* Admin Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
        <div>
          <h2 className="text-2xl font-black text-slate-900">ניהול הגשות ({stats.total} סטודנטים)</h2>
          <p className="text-slate-500 text-sm font-semibold">דשבורד מעקב ציונים, משובים ופרטי גישה</p>
        </div>
        <button
          onClick={onLogout}
          className="px-6 py-2.5 bg-slate-100 hover:bg-red-50 hover:text-red-600 text-slate-700 text-sm font-black rounded-2xl transition-all border border-transparent hover:border-red-100 flex items-center gap-2"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M3 3a1 1 0 00-1 1v12a1 1 0 102 0V4a1 1 0 00-1-1zm10.293 9.293a1 1 0 001.414 1.414l3-3a1 1 0 000-1.414l-3-3a1 1 0 10-1.414 1.414L14.586 9H7a1 1 0 100 2h7.586l-1.293 1.293z" clipRule="evenodd" />
          </svg>
          התנתקות
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm text-center">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">סה"כ הגשות</p>
          <p className="text-3xl font-black text-blue-600">{stats.total}</p>
        </div>
        <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm text-center">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">ממוצע כיתה</p>
          <p className="text-3xl font-black text-emerald-600">{stats.avg}</p>
        </div>
        <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm text-center">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">מצטיינים</p>
          <p className="text-3xl font-black text-indigo-600">{stats.topGrades}</p>
        </div>
      </div>

      {/* Search and Table */}
      <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-5 border-b border-slate-50">
          <div className="relative">
            <input
              type="text"
              placeholder="חיפוש חופשי לפי שם או מזהה גישה..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pr-12 pl-4 py-3 rounded-2xl bg-slate-50 border-none focus:ring-2 focus:ring-blue-500 transition-all font-bold text-sm"
            />
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-slate-300 absolute right-4 top-1/2 -translate-y-1/2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>

        <div className="overflow-x-auto max-h-[800px] overflow-y-auto">
          <table className="w-full text-right border-collapse">
            <thead className="sticky top-0 bg-slate-50 z-10 shadow-sm">
              <tr className="text-slate-400 text-[11px] font-black uppercase tracking-widest">
                <th className="px-6 py-4">#</th>
                <th className="px-6 py-4">סטודנט</th>
                <th className="px-6 py-4">מזהה כניסה</th>
                <th className="px-6 py-4">ציון</th>
                <th className="px-6 py-4">כלים ופלטפורמה</th>
                <th className="px-6 py-4">משוב מלא</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filteredStudents.map((student, index) => {
                const hasLink = student.feedback.includes('http') || student.summary.includes('http');
                const mentionedTools = ['Lovable', 'Base44', 'Claude', 'Cursor', 'Gemini', 'Replit', 'Figma', 'NotebookLM', 'Supabase'].filter(tool => 
                  student.feedback.toLowerCase().includes(tool.toLowerCase()) || 
                  student.summary.toLowerCase().includes(tool.toLowerCase())
                );

                return (
                  <tr key={`${student.id}-${index}`} className="hover:bg-slate-50/70 transition-colors group">
                    <td className="px-6 py-4 text-xs font-bold text-slate-300">{index + 1}</td>
                    <td className="px-6 py-4">
                      <div className="flex flex-col">
                        <span className="font-bold text-slate-800">{student.firstName} {student.lastName}</span>
                        <span className="text-[10px] text-slate-400 font-medium">הגשה בוצעה</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <code className="text-[10px] font-black px-2 py-1 bg-blue-50 text-blue-700 rounded-lg">{student.id}</code>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`text-sm font-black px-3 py-1 rounded-full ${
                        student.grade >= 95 ? 'bg-emerald-100 text-emerald-700' : 
                        student.grade >= 85 ? 'bg-blue-100 text-blue-700' : 'bg-slate-100 text-slate-600'
                      }`}>
                        {student.grade}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-wrap gap-1 max-w-[150px]">
                        {mentionedTools.map(tool => (
                          <span key={tool} className="px-1.5 py-0.5 bg-slate-100 rounded text-[9px] font-bold text-slate-500 uppercase">{tool}</span>
                        ))}
                        {hasLink && (
                          <span className="p-1 bg-blue-100 text-blue-600 rounded">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                            </svg>
                          </span>
                        )}
                        {!hasLink && mentionedTools.length === 0 && <span className="text-slate-200 text-xs">-</span>}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <button 
                        className="text-blue-600 hover:text-blue-800 text-[11px] font-black uppercase hover:underline"
                        onClick={() => alert(`מזהה: ${student.id}\nשם: ${student.firstName} ${student.lastName}\n\nסיכום: ${student.summary}\n\nמשוב מפורט: ${student.feedback}`)}
                      >
                        צפה בפרטים
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        
        {filteredStudents.length === 0 && (
          <div className="p-20 text-center text-slate-400 font-bold italic">
            לא נמצאו תוצאות עבור החיפוש שלך
          </div>
        )}
      </div>

      <div className="mt-4 text-center">
        <p className="text-xs text-slate-400 font-bold">
          מציג {filteredStudents.length} מתוך {stats.total} רשומות
        </p>
      </div>
    </div>
  );
};

export default AdminDashboard;
