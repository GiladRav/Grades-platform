
import React from 'react';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col rtl" dir="rtl">
      <header className="bg-white border-b border-slate-200 px-6 py-2 sticky top-0 z-10 shadow-sm">
        <div className="max-w-4xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center shadow-md shadow-blue-100">
              <span className="text-white font-black text-sm">צ</span>
            </div>
            <h1 className="text-lg font-extrabold text-slate-800 tracking-tight">פורטל ציונים</h1>
          </div>
          <div className="text-slate-500 text-xs font-semibold hidden sm:block">סמסטר א' | תשפ"ה</div>
        </div>
      </header>
      <main className="flex-grow container max-w-4xl mx-auto px-4 py-4">
        {children}
      </main>
      <footer className="bg-white border-t border-slate-200 py-4 text-center text-slate-400 text-xs font-medium">
        &copy; {new Date().getFullYear()} מערכת פורטל ציונים אקדמית. כל הזכויות שמורות.
      </footer>
    </div>
  );
};

export default Layout;
