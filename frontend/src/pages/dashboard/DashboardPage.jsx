import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, TrendingUp, Target, Clock, CheckCircle, BarChart2 } from "lucide-react";

export function DashboardPage() {
  return (
    <div className="flex flex-col lg:flex-row w-full min-h-full p-8 gap-8 transition-colors duration-300">
      {/* Main Content Column */}
      <div className="flex-1 flex flex-col gap-6 max-w-[900px]">
        {/* Welcome Text */}
        <div>
           <h1 className="text-3xl font-extrabold text-[#1E293B] dark:text-white flex items-center gap-2">
              Welcome Back, Khushi! <span role="img" aria-label="wave">👋</span>
           </h1>
           <p className="text-[#64748B] dark:text-gray-400 font-medium mt-1">Let's achieve your target scores together.</p>
        </div>

        {/* Hero Banner Area */}
        <div className="w-full bg-[#E8A33A] dark:bg-[#D97706] rounded-3xl p-10 relative overflow-hidden flex flex-col justify-center min-h-[260px] shadow-sm transition-colors">
           {/* Illustration Placeholder */}
           <div className="absolute right-0 bottom-0 h-[220px] w-[300px] pointer-events-none hidden md:block">
              <div className="absolute right-8 bottom-0 w-48 h-56">
                <div className="w-full h-full bg-[#FCD34D] rounded-t-full opacity-30"></div>
                <div className="absolute top-8 left-10 w-24 h-24 bg-[#FDA4AF] rounded-full border-4 border-black/80 dark:border-black/50"></div>
                <div className="absolute bottom-0 left-0 right-0 h-20 bg-[#F43F5E] rounded-t-3xl border-4 border-black/80 dark:border-black/50"></div>
              </div>
           </div>

           <div className="relative z-10 max-w-[60%]">
              <p className="text-[#1E293B] dark:text-black font-bold text-sm mb-2">Pick up where you left off</p>
              <h2 className="text-3xl font-extrabold text-[#1E293B] dark:text-black mb-6">AP Biology / Unit 3: Evolution</h2>
              
              <div className="flex items-center gap-4 mb-8">
                 <div className="flex-1 bg-black/10 h-2 rounded-full overflow-hidden max-w-[300px]">
                    <div className="bg-[#1E293B] dark:bg-black w-[62%] h-full rounded-full"></div>
                 </div>
                 <span className="text-sm font-bold text-[#1E293B] dark:text-black">62% Complete</span>
              </div>
              
              <Link to="/courses/ap-bio" className="bg-[#1E293B] dark:bg-black text-white font-bold py-3 px-6 rounded-full inline-flex items-center gap-2 hover:bg-black dark:hover:bg-gray-900 transition-colors w-fit shadow-md">
                 Continue Learning <ArrowUpRight className="w-4 h-4" />
              </Link>
           </div>
        </div>

        {/* Top Action Grid - Stats */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
           {/* Stat Card 1 */}
           <div className="bg-white dark:bg-[#0F172A] rounded-2xl p-4 shadow-sm border border-[#E2E8F0] dark:border-gray-800 flex flex-col justify-center items-center text-center transition-colors">
              <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-gray-800 mb-2"></div>
              <p className="text-[10px] text-[#64748B] dark:text-gray-400 font-bold uppercase track-wider mb-1">SAT Target Score</p>
              <p className="text-xl font-extrabold text-[#1E293B] dark:text-white">1500</p>
              <p className="text-[9px] text-[#94A3B8] dark:text-gray-500 font-bold mt-1">Your Goal</p>
           </div>
           {/* Stat Card 2 */}
           <div className="bg-white dark:bg-[#0F172A] rounded-2xl p-4 shadow-sm border border-[#E2E8F0] dark:border-gray-800 flex flex-col justify-center items-center text-center transition-colors">
              <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-gray-800 mb-2"></div>
              <p className="text-[10px] text-[#64748B] dark:text-gray-400 font-bold uppercase track-wider mb-1">SAT Average Score</p>
              <p className="text-xl font-extrabold text-[#1E293B] dark:text-white">1380</p>
              <p className="text-[9px] text-green-500 dark:text-green-400 font-bold mt-1">+ 30 pts from last test</p>
           </div>
           {/* Stat Card 3 */}
           <div className="bg-white dark:bg-[#0F172A] rounded-2xl p-4 shadow-sm border border-[#E2E8F0] dark:border-gray-800 flex flex-col justify-center items-center text-center transition-colors">
              <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-gray-800 mb-2"></div>
              <p className="text-[10px] text-[#64748B] dark:text-gray-400 font-bold uppercase track-wider mb-1">AP Target Score</p>
              <p className="text-xl font-extrabold text-[#1E293B] dark:text-white">5</p>
              <p className="text-[9px] text-[#94A3B8] dark:text-gray-500 font-bold mt-1">Your Target</p>
           </div>
           {/* Stat Card 4 */}
           <div className="bg-white dark:bg-[#0F172A] rounded-2xl p-4 shadow-sm border border-[#E2E8F0] dark:border-gray-800 flex flex-col justify-center items-center text-center transition-colors">
              <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-gray-800 mb-2"></div>
              <p className="text-[10px] text-[#64748B] dark:text-gray-400 font-bold uppercase track-wider mb-1">AP Predicted Score</p>
              <p className="text-xl font-extrabold text-[#1E293B] dark:text-white">4</p>
              <p className="text-[9px] text-green-500 dark:text-green-400 font-bold mt-1">Good Progress!</p>
           </div>
           {/* Stat Card 5 */}
           <div className="bg-white dark:bg-[#0F172A] rounded-2xl p-4 shadow-sm border border-[#E2E8F0] dark:border-gray-800 flex flex-col justify-center items-center text-center transition-colors">
              <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-gray-800 mb-2"></div>
              <p className="text-[10px] text-[#64748B] dark:text-gray-400 font-bold uppercase track-wider mb-1">Tests Completed</p>
              <p className="text-xl font-extrabold text-[#1E293B] dark:text-white">27</p>
              <p className="text-[9px] text-[#94A3B8] dark:text-gray-500 font-bold mt-1">Across all exams</p>
           </div>
        </div>

        {/* Analytics Section */}
        <div className="bg-white dark:bg-[#0F172A] rounded-2xl p-8 shadow-sm border border-[#E2E8F0] dark:border-gray-800 min-h-[300px] flex items-center justify-center transition-colors">
            <h2 className="text-2xl font-bold text-[#1E293B] dark:text-white">Analytics</h2>
        </div>

        {/* Bottom Section widgets */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
           <div className="bg-white dark:bg-[#0F172A] rounded-2xl p-8 shadow-sm border border-[#E2E8F0] dark:border-gray-800 min-h-[250px] flex items-center justify-center transition-colors">
               <h2 className="text-xl font-bold text-[#1E293B] dark:text-white">Weak Topics</h2>
           </div>
           <div className="bg-white dark:bg-[#0F172A] rounded-2xl p-8 shadow-sm border border-[#E2E8F0] dark:border-gray-800 min-h-[250px] flex items-center justify-center transition-colors">
               <h2 className="text-xl font-bold text-[#1E293B] dark:text-white">Weekly Calendar</h2>
           </div>
        </div>

      </div>

      {/* Right Sidebar */}
      <div className="w-full lg:w-[320px] flex flex-col gap-6 shrink-0">
        
        {/* Profile Card */}
        <div className="bg-white dark:bg-[#0F172A] rounded-2xl shadow-sm border border-[#E2E8F0] dark:border-gray-800 overflow-hidden flex flex-col transition-colors">
           <div className="h-24 bg-[#3155C6] dark:bg-blue-600 w-full"></div>
           <div className="px-6 pb-6 pt-0 flex flex-col items-center text-center relative">
              <div className="w-24 h-24 bg-black rounded-full border-4 border-white dark:border-[#0F172A] -mt-12 mb-4 overflow-hidden shadow-sm transition-colors">
                 <img src={`https://ui-avatars.com/api/?name=Khushi+Shetty&background=000000&color=ffffff&bold=true`} alt="Profile" className="w-full h-full object-cover" />
              </div>
              <h3 className="text-xl font-extrabold text-[#1E293B] dark:text-white">Khushi Shetty</h3>
              <p className="text-[#64748B] dark:text-gray-400 text-sm font-medium mt-1">Grade 10 | Class of 2025</p>
           </div>
        </div>

        {/* Quick Stats */}
        <div className="bg-white dark:bg-[#0F172A] rounded-2xl p-6 shadow-sm border border-[#E2E8F0] dark:border-gray-800 flex flex-col transition-colors">
           <h3 className="font-bold text-[#1E293B] dark:text-white mb-6">Quick Stats</h3>
           
           <div className="flex flex-col gap-6">
              <div className="flex items-center gap-4">
                 <div className="w-10 h-10 rounded-full bg-[#F1F5F9] dark:bg-gray-800 flex items-center justify-center text-[#64748B] dark:text-gray-400 transition-colors">
                    <Clock className="w-5 h-5 opacity-50" />
                 </div>
                 <div>
                    <p className="text-[11px] font-bold text-[#64748B] dark:text-gray-500 tracking-wide uppercase">Weekly Study Hours</p>
                    <p className="text-sm font-extrabold text-[#1E293B] dark:text-white">18.6 hrs</p>
                 </div>
              </div>
              <div className="w-full h-px bg-[#F1F5F9] dark:bg-gray-800 ml-14 max-w-[200px] transition-colors"></div>

              <div className="flex items-center gap-4">
                 <div className="w-10 h-10 rounded-full bg-[#F1F5F9] dark:bg-gray-800 flex items-center justify-center text-[#64748B] dark:text-gray-400 transition-colors">
                    <CheckCircle className="w-5 h-5 opacity-50" />
                 </div>
                 <div>
                    <p className="text-[11px] font-bold text-[#64748B] dark:text-gray-500 tracking-wide uppercase">Questions Solved</p>
                    <p className="text-sm font-extrabold text-[#1E293B] dark:text-white">1,248</p>
                 </div>
              </div>
              <div className="w-full h-px bg-[#F1F5F9] dark:bg-gray-800 ml-14 max-w-[200px] transition-colors"></div>

              <div className="flex items-center gap-4">
                 <div className="w-10 h-10 rounded-full bg-[#EFF6FF] dark:bg-blue-900/30 flex items-center justify-center text-[#3B82F6] dark:text-blue-400 transition-colors">
                    <Target className="w-5 h-5" />
                 </div>
                 <div>
                    <p className="text-[11px] font-bold text-[#64748B] dark:text-gray-500 tracking-wide uppercase">Accuracy</p>
                    <p className="text-sm font-extrabold text-[#1E293B] dark:text-white">76%</p>
                 </div>
              </div>
           </div>
        </div>

        {/* Upcoming Deadlines */}
        <div className="bg-white dark:bg-[#0F172A] rounded-2xl p-6 shadow-sm border border-[#E2E8F0] dark:border-gray-800 flex flex-col transition-colors">
           <h3 className="font-bold text-[#1E293B] dark:text-white mb-4">Upcoming Deadlines</h3>
           
           <div className="flex flex-col gap-3">
              <div className="border border-[#E2E8F0] dark:border-gray-700 rounded-xl p-4 hover:border-[#3155C6] dark:hover:border-blue-500 transition-colors cursor-pointer">
                 <p className="font-bold text-sm text-[#1E293B] dark:text-white">AP Biology Mock Test</p>
                 <p className="text-xs font-bold text-red-500 dark:text-red-400 mt-1">in 2 Days</p>
              </div>
              <div className="border border-[#E2E8F0] dark:border-gray-700 rounded-xl p-4 hover:border-[#3155C6] dark:hover:border-blue-500 transition-colors cursor-pointer">
                 <p className="font-bold text-sm text-[#1E293B] dark:text-white">AP Biology Mock Test</p>
                 <p className="text-xs font-bold text-[#3B82F6] dark:text-blue-400 mt-1">in 2 Days</p>
              </div>
           </div>
           
           <button className="mt-4 text-[#3155C6] dark:text-blue-400 font-bold text-sm hover:underline py-2">
              View All Deadlines
           </button>
        </div>

      </div>
    </div>
  );
}

