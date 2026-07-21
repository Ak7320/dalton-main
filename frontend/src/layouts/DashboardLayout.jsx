import React, { useState, useEffect } from "react";
import { Outlet, Link, useLocation } from "react-router-dom";
import { LayoutDashboard, Book, CheckSquare, Search, Bell, ChevronDown, Calendar as CalendarIcon, Settings, LifeBuoy, FileText, BarChart2, AlertCircle, PlayCircle, Sun, Moon } from "lucide-react";

export function DashboardLayout() {
  const location = useLocation();
  const path = location.pathname;

  const [isDarkMode, setIsDarkMode] = useState(() => {
    const saved = localStorage.getItem("theme");
    return saved === "dark" || (!saved && window.matchMedia("(prefers-color-scheme: dark)").matches);
  });

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [isDarkMode]);

  return (
    <div className="flex h-screen w-screen bg-[#F8FAFC] dark:bg-[#0B1120] text-[#1E1E1E] dark:text-gray-100 font-sans overflow-hidden transition-colors duration-300">
      
      {/* Sidebar - Theme Aware */}
      <aside className="w-[200px] lg:w-[260px] flex-col bg-white dark:bg-[#0F172A] text-[#475569] dark:text-gray-400 hidden md:flex h-full shrink-0 border-r border-[#E2E8F0] dark:border-gray-800 z-20 transition-colors duration-300">
        <div className="p-8 pb-8 flex items-center gap-3">
           <div className="w-10 h-10 bg-[#3155C6] dark:bg-blue-600 rounded-full flex items-center justify-center shrink-0">
             <div className="w-4 h-4 bg-white dark:bg-gray-100 rounded-full"></div>
           </div>
           <div>
             <h1 className="text-xl font-extrabold text-[#1E293B] dark:text-white leading-none tracking-tight">Dalton Prep.</h1>
             <p className="text-[10px] font-bold text-[#64748B] dark:text-gray-500 tracking-widest mt-1 uppercase">Student Portal</p>
           </div>
        </div>
        
        <nav className="flex flex-col gap-1 px-4 py-2 flex-1 overflow-y-auto no-scrollbar">
          <Link to="/dashboard" className={`flex items-center gap-3 px-4 py-3.5 rounded-xl text-[14px] font-bold transition-all ${
            path === "/dashboard" || path === "/" ? "bg-[#3155C6] dark:bg-blue-600 text-white shadow-md shadow-blue-500/20" : "hover:bg-slate-50 dark:hover:bg-gray-800/50"
          }`}>
             Dashboard
          </Link>
          <Link to="/courses" className="flex items-center gap-3 px-4 py-3.5 rounded-xl text-[14px] font-semibold text-[#475569] dark:text-gray-300 hover:bg-slate-50 dark:hover:bg-gray-800/50 transition-all">
             My Courses
          </Link>

          <div className="mt-6 mb-2 ml-4">
            <p className="text-[11px] font-bold text-[#94A3B8] dark:text-gray-500 tracking-widest uppercase">Exams</p>
          </div>
          <Link to="/exams/sat" className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-[14px] font-semibold text-[#475569] dark:text-gray-300 hover:bg-slate-50 dark:hover:bg-gray-800/50 transition-all">
             <div className="w-6 h-6 rounded bg-[#8B5CF6] text-white flex items-center justify-center text-[9px] font-bold">SAT</div>
             SAT
          </Link>
          <Link to="/exams/ap" className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-[14px] font-semibold text-[#475569] dark:text-gray-300 hover:bg-slate-50 dark:hover:bg-gray-800/50 transition-all">
             <div className="w-6 h-6 rounded bg-[#64748B] text-white flex items-center justify-center text-[9px] font-bold">AP</div>
             AP
          </Link>
          <Link to="/exams/act" className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-[14px] font-semibold text-[#475569] dark:text-gray-300 hover:bg-slate-50 dark:hover:bg-gray-800/50 transition-all">
             <div className="w-6 h-6 rounded bg-[#0EA5E9] text-white flex items-center justify-center text-[9px] font-bold">ACT</div>
             ACT
          </Link>

          <div className="mt-6 mb-2 ml-4">
            <p className="text-[11px] font-bold text-[#94A3B8] dark:text-gray-500 tracking-widest uppercase">Practice</p>
          </div>
          <Link to="/practice/questions" className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-[14px] font-semibold text-[#475569] dark:text-gray-300 hover:bg-slate-50 dark:hover:bg-gray-800/50 transition-all">
             Question Bank
          </Link>
          <Link to="/practice/frq" className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-[14px] font-semibold text-[#475569] dark:text-gray-300 hover:bg-slate-50 dark:hover:bg-gray-800/50 transition-all">
             FRQ Practice
          </Link>
          <Link to="/practice/mcq" className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-[14px] font-semibold text-[#475569] dark:text-gray-300 hover:bg-slate-50 dark:hover:bg-gray-800/50 transition-all">
             MCQ Practice
          </Link>

          <div className="mt-6 mb-2 ml-4">
            <p className="text-[11px] font-bold text-[#94A3B8] dark:text-gray-500 tracking-widest uppercase">Analytics</p>
          </div>
          <Link to="/analytics/performance" className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-[14px] font-semibold text-[#475569] dark:text-gray-300 hover:bg-slate-50 dark:hover:bg-gray-800/50 transition-all">
             Performance
          </Link>
          <Link to="/analytics/mistakes" className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-[14px] font-semibold text-[#475569] dark:text-gray-300 hover:bg-slate-50 dark:hover:bg-gray-800/50 transition-all">
             Review Mistakes
          </Link>

          <div className="mt-8 mb-4 border-t border-slate-100 dark:border-gray-800 mx-4"></div>
          
          <Link to="/resources" className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-[14px] font-semibold text-[#475569] dark:text-gray-300 hover:bg-slate-50 dark:hover:bg-gray-800/50 transition-all">
             Resources
          </Link>
          <Link to="/calendar" className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-[14px] font-semibold text-[#475569] dark:text-gray-300 hover:bg-slate-50 dark:hover:bg-gray-800/50 transition-all">
             Calendar
          </Link>
          <Link to="/settings" className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-[14px] font-semibold text-[#475569] dark:text-gray-300 hover:bg-slate-50 dark:hover:bg-gray-800/50 transition-all">
             Settings
          </Link>
          <Link to="/support" className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-[14px] font-semibold text-[#475569] dark:text-gray-300 hover:bg-slate-50 dark:hover:bg-gray-800/50 transition-all mb-8">
             Support
          </Link>
        </nav>
      </aside>

      <div className="flex flex-1 flex-col overflow-hidden h-full">
        {/* Top Navbar */}
        <header className="flex h-[88px] shrink-0 items-center justify-between bg-white dark:bg-[#0F172A] px-8 border-b border-[#E2E8F0] dark:border-gray-800 z-10 transition-colors duration-300">
          <div className="flex items-center gap-8">
             <div className="flex flex-col">
               <span className="text-[13px] font-bold text-[#1E293B] dark:text-white">Wednesday</span>
               <span className="text-[11px] text-[#94A3B8] dark:text-gray-500 font-medium">6th August, 2026</span>
             </div>
             
             <div className="bg-[#EFF6FF] dark:bg-blue-900/40 text-[#3B82F6] px-3 py-1.5 rounded-full flex items-center gap-1.5 text-xs font-bold border border-[#DBEAFE] dark:border-blue-900/30">
                🔥 14-day Streak
             </div>
          </div>

          <div className="flex-1 max-w-2xl px-12 hidden md:block">
             <div className="relative flex items-center w-full">
                <Search className="w-4 h-4 text-[#94A3B8] absolute left-4" />
                <input 
                  type="text" 
                  placeholder="Search exams, questions, resources...." 
                  className="w-full bg-[#F8FAFC] dark:bg-[#1E293B] border border-[#E2E8F0] dark:border-gray-700 rounded-full py-2.5 pl-11 pr-4 text-sm font-medium text-[#1E293B] dark:text-white focus:outline-none focus:border-[#3155C6] dark:focus:border-[#60A5FA] transition-colors placeholder:text-[#94A3B8]"
                />
             </div>
          </div>

          <div className="flex items-center gap-6">
             <button 
               onClick={() => setIsDarkMode(!isDarkMode)}
               className="text-[#64748B] dark:text-gray-400 hover:text-[#3155C6] dark:hover:text-[#60A5FA] transition-colors p-2 rounded-full bg-gray-50 dark:bg-gray-800/50"
             >
               {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
             </button>
             <button className="relative text-[#64748B] dark:text-gray-400 hover:text-[#1E293B] dark:hover:text-white transition-colors">
                <Bell className="w-5 h-5" />
                <div className="absolute -top-1 -right-1 w-2 h-2 bg-[#3155C6] dark:bg-blue-500 rounded-full border border-white dark:border-[#0F172A]"></div>
             </button>
             
             <div className="w-px h-8 bg-[#E2E8F0] dark:bg-gray-800"></div>
             
             <div className="flex items-center gap-3 cursor-pointer group">
                <div className="w-10 h-10 rounded-full overflow-hidden border border-[#E2E8F0] dark:border-gray-700">
                   <img src={`https://ui-avatars.com/api/?name=Khushi+Shetty&background=000000&color=ffffff&bold=true`} alt="Profile" className="w-full h-full object-cover" />
                </div>
                <span className="font-bold text-sm text-[#1E293B] dark:text-white group-hover:text-[#3155C6] dark:group-hover:text-[#60A5FA] transition-colors hidden sm:block">Khushi Shetty</span>
                <ChevronDown className="w-4 h-4 text-[#94A3B8]" />
             </div>
          </div>
        </header>

        {/* Scrollable Main Area Container */}
        <main className="flex-1 overflow-y-auto bg-[#F8FAFC] dark:bg-[#0B1120] relative transition-colors duration-300">
            <Outlet />
        </main>
      </div>
    </div>
  );
}

