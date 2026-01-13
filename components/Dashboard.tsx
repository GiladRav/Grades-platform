
import React, { useEffect, useState } from 'react';
import { StudentRecord } from '../types';
import { getAIPersonalityMessage } from '../services/geminiService';

interface DashboardProps {
  student: StudentRecord;
  onLogout: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ student, onLogout }) => {
  const [aiMessage, setAiMessage] = useState<string>('');
  const [loadingAI, setLoadingAI] = useState(true);

  useEffect(() => {
    const fetchAI = async () => {
      setLoadingAI(true);
      const msg = await getAIPersonalityMessage(student.grade, student.feedback);
      setAiMessage(msg || '');
      setLoadingAI(false);
    };
    fetchAI();
  }, [student]);

  const getGradeColor = (grade: number) => {
    if (grade >= 95) return 'text-emerald-700 bg-emerald-50 border-emerald-200';
    if (grade >= 85) return 'text-blue-700 bg-blue-50 border-blue-200';
    if (grade >= 75) return 'text-amber-700 bg-amber-50 border-amber-200';
    return 'text-red-700 bg-red-50 border-red-200';
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      {/* Top Banner */}
      <div className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-slate-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-bl-full -mr-16 -mt-16 opacity-50"></div>
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-3">
            <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-[11px] font-black uppercase tracking-widest">פרופיל סטודנט</span>
            <span className="text-slate-400 text-xs font-bold">ת"ז: {student.id}</span>
          </div>
          <h2 className="text-4xl font-black text-slate-900 leading-tight">
            {student.firstName} {student.lastName}
          </h2>
          <p className="text-slate-500 mt-2 text-lg font-semibold">קורס: יסודות מערכות בינה מלאכותית מודרניות</p>
        </div>
        
        <div className={`px-10 py-6 rounded-3xl border-2 flex flex-col items-center shadow-lg shadow-current/5 relative z-10 ${getGradeColor(student.grade)}`}>
          <span className="text-xs font-black uppercase tracking-[0.2em] opacity-80 mb-1">ציון סופי</span>
          <span className="text-6xl font-black">{student.grade}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Feedback Section */}
        <div className="lg:col-span-2 space-y-8">
          <section className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
            <h3 className="text-xl font-black text-slate-800 mb-6 flex items-center gap-3">
              <span className="p-2 bg-blue-50 rounded-lg">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-600" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z" clipRule="evenodd" />
                </svg>
              </span>
              תקציר ההערכה
            </h3>
            <div className="bg-slate-50 p-6 rounded-2xl text-slate-700 text-lg font-medium leading-relaxed border border-slate-100">
              {student.summary}
            </div>
          </section>

          <section className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
            <h3 className="text-xl font-black text-slate-800 mb-6 flex items-center gap-3">
              <span className="p-2 bg-indigo-50 rounded-lg">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-indigo-600" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M17.414 2.586a2 2 0 00-2.828 0L7 10.172V13h2.828l7.586-7.586a2 2 0 000-2.828z" />
                  <path fillRule="evenodd" d="M2 6a2 2 0 012-2h4a1 1 0 010 2H4v10h10v-4a1 1 0 112 0v4a2 2 0 01-2 2H4a2 2 0 01-2-2V6z" clipRule="evenodd" />
                </svg>
              </span>
              משוב מפורט מהמרצה
            </h3>
            <div className="text-slate-700 leading-loose text-lg font-medium space-y-6">
              {student.feedback.split('\n').map((line, i) => (
                <p key={i} className="bg-white">
                  {line}
                </p>
              ))}
            </div>
          </section>
        </div>

        {/* Sidebar Info & AI Support */}
        <div className="space-y-8">
          <section className="bg-gradient-to-br from-slate-900 to-slate-800 p-8 rounded-[2rem] text-white shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,0.2),transparent)] opacity-50"></div>
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-white/10 rounded-2xl backdrop-blur-md border border-white/10">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-400" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M11.3 1.047a1 1 0 01.897.447L14.1 3.5l3.826.556a1 1 0 01.554 1.707l-2.77 2.7 1.008 3.81a1 1 0 01-1.451 1.054L12 11.53l-3.267 1.717a1 1 0 01-1.451-1.054l.654-3.81-2.77-2.7a1 1 0 01.554-1.707l3.826-.556 1.903-2.006a1 1 0 01.897-.447z" clipRule="evenodd" />
                  </svg>
                </div>
                <h3 className="font-black text-xl">דבר המנטור (AI)</h3>
              </div>
              {loadingAI ? (
                <div className="space-y-4">
                  <div className="h-4 bg-white/10 rounded-full animate-pulse w-full"></div>
                  <div className="h-4 bg-white/10 rounded-full animate-pulse w-5/6"></div>
                  <div className="h-4 bg-white/10 rounded-full animate-pulse w-4/6"></div>
                </div>
              ) : (
                <p className="text-slate-200 leading-relaxed italic text-lg font-medium">
                  "{aiMessage}"
                </p>
              )}
              <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between">
                <span className="text-[10px] uppercase font-black tracking-widest text-slate-500">Gemini Pro Vision</span>
                <div className="flex gap-1">
                   <div className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse"></div>
                   <div className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse delay-75"></div>
                   <div className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse delay-150"></div>
                </div>
              </div>
            </div>
          </section>

          <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
             <h4 className="font-black text-slate-800 text-lg mb-4">הצעדים הבאים שלך</h4>
             <ul className="space-y-4">
               <li className="flex gap-4 group">
                 <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center shrink-0 group-hover:bg-blue-600 transition-colors">
                    <span className="text-blue-600 font-bold text-xs group-hover:text-white">1</span>
                 </div>
                 <span className="text-slate-600 font-semibold text-sm">סקירה מעמיקה של הנקודות הטכניות במשוב.</span>
               </li>
               <li className="flex gap-4 group">
                 <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center shrink-0 group-hover:bg-blue-600 transition-colors">
                    <span className="text-blue-600 font-bold text-xs group-hover:text-white">2</span>
                 </div>
                 <span className="text-slate-600 font-semibold text-sm">שיפור מיומנויות הנדסת פרומפטים (Prompt Engineering).</span>
               </li>
               <li className="flex gap-4 group">
                 <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center shrink-0 group-hover:bg-blue-600 transition-colors">
                    <span className="text-blue-600 font-bold text-xs group-hover:text-white">3</span>
                 </div>
                 <span className="text-slate-600 font-semibold text-sm">הוספת הפרויקט לתיק העבודות המקצועי שלך.</span>
               </li>
             </ul>
          </div>

          <button
            onClick={onLogout}
            className="w-full py-5 rounded-3xl bg-slate-100 hover:bg-red-50 hover:text-red-600 text-slate-600 font-black transition-all flex items-center justify-center gap-3 border-2 border-transparent hover:border-red-100"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            התנתקות מהמערכת
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
