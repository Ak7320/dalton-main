import React, { useState, useEffect } from "react";
import { Outlet, Link, useLocation, useNavigate } from "react-router-dom";
import { LayoutDashboard, Users, FileText, Database, Settings, LogOut, Upload, Sun, Moon, Search, Bell, ChevronDown } from "lucide-react";
import { useAuth } from "@/context/AuthContext.jsx";

export function AdminLayout() {
  const location = useLocation();
  const path = location.pathname;
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [showDropdown, setShowDropdown] = useState(false);
  const userName = user?.name || "Admin";

  const getNavLinkClass = (targetPath) => {
    const isActive = path === targetPath || (targetPath !== "/admin" && path.startsWith(targetPath));
       
    return `flex items-center gap-3 px-4 py-3 rounded-xl text-[14px] font-bold transition-all ${
      isActive 
        ? "bg-[#3155C6] dark:bg-blue-600 text-white shadow-md shadow-blue-500/20" 
        : "text-[#475569] dark:text-gray-400 hover:bg-slate-50 dark:hover:bg-gray-800/50 hover:text-[#1E293B] dark:hover:text-white"
    }`;
  };

  const handleLogout = async () => {
    await logout();
    navigate("/", { replace: true });
  };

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

  // If user is not admin, they shouldn't be here in real scenarios, assuming ProtectedRoute handles it

  return (
    <div className="flex h-screen w-screen bg-[#F8FAFC] dark:bg-[#0B1120] text-[#1E1E1E] dark:text-gray-100 font-sans overflow-hidden transition-colors duration-300">
      
      {/* Sidebar */}
      <aside className="w-[200px] lg:w-[260px] flex-col bg-white dark:bg-[#0F172A] text-[#475569] dark:text-gray-400 hidden md:flex h-full shrink-0 border-r border-[#E2E8F0] dark:border-gray-800 z-20 transition-colors duration-300">
        <div className="p-8 pb-8 flex items-center gap-3">
           <div className="w-10 h-10 bg-red-600 dark:bg-red-700 rounded-full flex items-center justify-center shrink-0">
             <div className="w-4 h-4 bg-white dark:bg-gray-100 rounded-lg"></div>
           </div>
           <div>
             <h1 className="text-xl font-extrabold text-[#1E293B] dark:text-white leading-none tracking-tight">Dalton Admin.</h1>
             <p className="text-[10px] font-bold text-red-500 tracking-widest mt-1 uppercase">Admin Portal</p>
           </div>
        </div>
        
        <nav className="flex flex-col gap-1 px-4 py-2 flex-1 overflow-y-auto no-scrollbar">
          <Link to="/admin" className={getNavLinkClass("/admin")}>
             <LayoutDashboard className="w-5 h-5"/> Dashboard
          </Link>

          <div className="mt-6 mb-2 ml-4">
            <p className="text-[11px] font-bold text-[#94A3B8] dark:text-gray-500 tracking-widest uppercase">Management</p>
          </div>
          <Link to="/admin/users" className={getNavLinkClass("/admin/users")}>
             <Users className="w-5 h-5"/> Users
          </Link>
          <Link to="/admin/exams" className={getNavLinkClass("/admin/exams")}>
             <FileText className="w-5 h-5"/> Exams
          </Link>
          <Link to="/admin/questions" className={getNavLinkClass("/admin/questions")}>
             <Database className="w-5 h-5"/> Question Bank
          </Link>

          <div className="mt-6 mb-2 ml-4">
            <p className="text-[11px] font-bold text-[#94A3B8] dark:text-gray-500 tracking-widest uppercase">Data & Uploads</p>
          </div>
          <Link to="/admin/upload" className={getNavLinkClass("/admin/upload")}>
             <Upload className="w-5 h-5"/> Bulk Upload
          </Link>

          <div className="mt-8 mb-4 border-t border-slate-100 dark:border-gray-800 mx-4"></div>
          
          <Link to="/admin/settings" className={getNavLinkClass("/admin/settings")}>
             <Settings className="w-5 h-5"/> Settings
          </Link>
        </nav>
      </aside>

      <div className="flex flex-1 flex-col overflow-hidden h-full">
        {/* Top Navbar */}
        <header className="flex h-[88px] shrink-0 items-center justify-between bg-white dark:bg-[#0F172A] px-8 border-b border-[#E2E8F0] dark:border-gray-800 z-10 transition-colors duration-300">
          <div className="flex items-center gap-8">
             <div className="flex flex-col">
               <span className="text-[13px] font-bold text-[#1E293B] dark:text-white">Admin Controls</span>
               <span className="text-[11px] text-[#94A3B8] dark:text-gray-500 font-medium">Manage the Dalton Platform</span>
             </div>
          </div>

          <div className="flex items-center gap-6">
             <button 
               onClick={() => setIsDarkMode(!isDarkMode)}
               className="text-[#64748B] dark:text-gray-400 hover:text-[#3155C6] dark:hover:text-[#60A5FA] transition-colors p-2 rounded-full bg-gray-50 dark:bg-gray-800/50"
             >
               {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
             </button>
             
             <div className="w-px h-8 bg-[#E2E8F0] dark:bg-gray-800"></div>
             
             <div className="relative">
                 <div className="flex items-center gap-3 cursor-pointer group" onClick={() => setShowDropdown(!showDropdown)}>
                    <div className="w-10 h-10 rounded-full overflow-hidden border border-[#E2E8F0] dark:border-gray-700 bg-red-100 flex items-center justify-center text-red-600 font-bold">
                       AD
                    </div>
                    <span className="font-bold text-sm text-[#1E293B] dark:text-white group-hover:text-red-500 transition-colors hidden sm:block">Admin</span>
                    <ChevronDown className={`w-4 h-4 text-[#94A3B8] transition-transform ${showDropdown ? 'rotate-180' : ''}`} />
                 </div>
                 
                 {showDropdown && (
                    <div className="absolute top-12 right-0 w-48 bg-white dark:bg-[#1E293B] rounded-xl shadow-lg border border-[#E2E8F0] dark:border-gray-700 py-1 z-50">
                        <button 
                            onClick={handleLogout}
                            className="w-full text-left px-4 py-2 text-sm font-semibold text-red-600 dark:text-red-400 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2"
                        >
                            <LogOut className="w-4 h-4" />
                            Log out
                        </button>
                    </div>
                 )}
             </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto bg-[#F8FAFC] dark:bg-[#0B1120] relative transition-colors duration-300">
            <Outlet />
        </main>
      </div>
    </div>
  );
}
