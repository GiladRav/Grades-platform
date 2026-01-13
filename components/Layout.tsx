
import React from 'react';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col rtl" dir="rtl">
      <header className="bg-white border-b border-slate-200 px-6 py-4 sticky top-0 z-10 shadow-sm">
        <div className="max-w-4xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-md shadow-blue-100">
              <span className="text-white font-black text-lg">צ</span>
            </div>
            <h1 className="text-xl font-extrabold text-slate-800 tracking-tight">פורטל ציונים</h1>
          </div>
          <div className="text-slate-500 text-sm font-semibold hidden sm:block">סמסטר א' | תשפ"ה</div>
        </div>
      </header>
      <main className="flex-grow container max-w-4xl mx-auto px-4 py-8">
        {children}
      </main>
      <footer className="bg-white border-t border-slate-200 py-8 text-center text-slate-400 text-sm font-medium">
        &copy; {new Date().getFullYear()} מערכת פורטל ציונים אקדמית. כל הזכויות שמורות.
      </footer>
    </div>
  );
};

export default Layout;
