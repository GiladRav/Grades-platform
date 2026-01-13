
import React, { useState } from 'react';

interface LoginProps {
  onLogin: (id: string) => void;
  error: string | null;
}

const Login: React.FC<LoginProps> = ({ onLogin, error }) => {
  const [studentId, setStudentId] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (studentId.trim()) {
      onLogin(studentId.trim());
    }
  };

  return (
    <div className="max-w-md mx-auto mt-16 p-10 bg-white rounded-3xl shadow-2xl border border-slate-100 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="text-center mb-10">
        <div className="inline-block p-4 bg-blue-50 rounded-full mb-4">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A13.916 13.916 0 008 11a4 4 0 118 0c0 1.017-.07 2.019-.203 3m-2.118 6.844A21.88 21.88 0 0015.171 17m3.839 1.132c.645-2.266.99-4.659.99-7.132A8 8 0 008 4.07M3 15.364c.64-1.319 1-2.8 1-4.364 0-1.457.39-2.823 1.07-4" />
          </svg>
        </div>
        <h2 className="text-3xl font-black text-slate-800">כניסת סטודנטים</h2>
        <p className="text-slate-500 mt-3 text-base font-medium">הזן תעודת זהות כדי לצפות בציונים ובמשוב</p>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-8">
        <div>
          <label htmlFor="studentId" className="block text-sm font-bold text-slate-700 mb-3">
            מספר תעודת זהות
          </label>
          <input
            id="studentId"
            type="text"
            value={studentId}
            onChange={(e) => setStudentId(e.target.value)}
            className="w-full px-5 py-4 rounded-2xl border-2 border-slate-100 focus:border-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-500/10 transition-all text-xl tracking-widest font-bold"
            placeholder="לדוגמה: 206909764"
            required
          />
        </div>

        {error && (
          <div className="p-4 rounded-2xl bg-red-50 text-red-700 text-sm font-bold border border-red-100 flex items-center gap-3">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 shrink-0" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            {error}
          </div>
        )}

        <button
          type="submit"
          className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white text-lg font-black rounded-2xl transition-all shadow-xl shadow-blue-200 active:scale-[0.98]"
        >
          צפייה בתוצאות
        </button>
      </form>
      
      <div className="mt-10 pt-8 border-t border-slate-50 text-center">
        <p className="text-xs text-slate-400 leading-relaxed font-medium">
          במקרה של בעיה בהתחברות, יש לפנות למזכירות החוג או למנהל המערכת.
        </p>
      </div>
    </div>
  );
};

export default Login;
