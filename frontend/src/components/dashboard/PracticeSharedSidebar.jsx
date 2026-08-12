import React, { useState, useEffect } from "react";
import { Flame, ShieldQuestion, Target, RefreshCw } from "lucide-react";
import { useAuth } from "../../context/AuthContext.jsx";
import { analyticsService } from "../../services/analytics.service.js";

export function PracticeSharedSidebar() {
  const { user } = useAuth();
  const userName = user?.name || "Student";
  
  const [dashboard, setDashboard] = useState(null);
  const [performance, setPerformance] = useState([]);
  const [performanceTab, setPerformanceTab] = useState('SAT');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [dashRes, perfRes] = await Promise.all([
          analyticsService.getDashboardAnalytics(),
          analyticsService.getPerformanceByExam()
        ]);
        if (dashRes.success) setDashboard(dashRes.dashboard);
        if (perfRes.success) setPerformance(perfRes.data);
      } catch (error) {
        console.error("Sidebar analytics error:", error);
      }
    };
    fetchData();
  }, []);

  const filteredPerformance = performance.filter(p => {
      const cat = (p.category || p.examTitle || '').toLowerCase();
      const type = (p.type || '').toLowerCase();
      if (performanceTab === 'Mock Exams') return cat.includes('mock') || type.includes('mock');
      if (performanceTab === 'AP') return cat.includes('ap ');
      return cat.includes('sat');
  });
  const currentPerformance = filteredPerformance.length > 0 ? filteredPerformance[0] : null;

  return (
    <div className="w-full lg:w-[320px] flex flex-col gap-6 shrink-0">
      
      {/* Profile Card */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col transition-colors">
         <div className="h-24 bg-[#1D4ED8] dark:bg-blue-700 w-full"></div>
         <div className="px-6 pb-6 pt-0 flex flex-col items-center text-center relative">
            <div className="w-24 h-24 bg-black rounded-full border-4 border-white dark:border-[#0F172A] -mt-12 mb-4 overflow-hidden shadow-sm transition-colors">
               <img src={`https://ui-avatars.com/api/?name=${encodeURIComponent(userName)}&background=000000&color=ffffff&bold=true`} alt="Profile" className="w-full h-full object-cover" />
            </div>
            <h3 className="text-xl font-extrabold text-[#1E293B] dark:text-white">{userName}</h3>
            <p className="text-slate-500 dark:text-slate-400 text-sm font-medium mt-1">Grade 10 | Class of 2025</p>
         </div>
      </div>

      {/* Your Practice Overview */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col transition-colors">
         <h3 className="font-bold text-lg text-[#1E293B] dark:text-white mb-6">Your Practice Overview</h3>
         
         <div className="flex flex-col gap-4">
            <div className="flex items-center gap-4">
               <div className="w-10 h-10 rounded-full bg-orange-50 dark:bg-orange-900/20 text-orange-500 flex items-center justify-center">
                  {/* use simple custom SVG or icon */}
                  <span className="text-lg">🔥</span> 
               </div>
               <div>
                  <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Current streak</p>
                  <p className="text-sm font-extrabold text-slate-800 dark:text-slate-200">14 Days</p>
               </div>
            </div>
            
            <div className="w-full h-px bg-slate-100 dark:bg-slate-800 ml-14 max-w-[200px]"></div>

            <div className="flex items-center gap-4">
               <div className="w-10 h-10 rounded-full bg-teal-50 dark:bg-teal-900/20 text-teal-500 flex items-center justify-center">
                  <ShieldQuestion className="w-5 h-5" />
               </div>
               <div>
                  <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Questions Solved</p>
                  <p className="text-sm font-extrabold text-slate-800 dark:text-slate-200">{dashboard?.questionsSolved || 0}</p>
               </div>
            </div>

            <div className="w-full h-px bg-slate-100 dark:bg-slate-800 ml-14 max-w-[200px]"></div>

            <div className="flex items-center gap-4">
               <div className="w-10 h-10 rounded-full bg-blue-50 dark:bg-blue-900/20 text-blue-500 flex items-center justify-center relative">
                  <Target className="w-5 h-5 absolute" />
                  <div className="absolute inset-0 border-2 border-red-200 rounded-full w-full h-full transform scale-[0.8] opacity-50"></div>
                  <div className="absolute inset-0 border-2 border-blue-200 rounded-full w-full h-full transform scale-[0.6] opacity-50"></div>
               </div>
               <div>
                  <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Accuracy</p>
                  <p className="text-sm font-extrabold text-slate-800 dark:text-slate-200">{dashboard?.accuracy || 0}%</p>
               </div>
            </div>
         </div>
      </div>

      {/* Performance Overview (Chart Widget) */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col transition-colors">
         <h3 className="font-bold text-lg text-[#1E293B] dark:text-white mb-4">Performance Overview</h3>
         
         <div className="flex gap-4 border-b border-slate-200 dark:border-slate-700 mb-6 font-bold text-[13px]">
            <button onClick={() => setPerformanceTab('SAT')} className={`${performanceTab === 'SAT' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-slate-400'} pb-2 transition-colors`}>SAT</button>
            <button onClick={() => setPerformanceTab('AP')} className={`${performanceTab === 'AP' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-slate-400'} pb-2 transition-colors`}>AP</button>
            <button onClick={() => setPerformanceTab('Mock Exams')} className={`${performanceTab === 'Mock Exams' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-slate-400'} pb-2 transition-colors`}>Mock Exams</button>
         </div>

         <div className="border border-slate-100 dark:border-slate-800 rounded-xl p-4 relative flex flex-col items-center">
             <p className="text-[10px] font-bold text-slate-500 uppercase self-start mb-4">{performanceTab} Section Scores <span className="font-normal">(Average)</span></p>
             
             {currentPerformance ? (
               <div className="flex w-full items-center justify-between px-2">
                   {/* Donut Chart */}
                   <div className="relative w-28 h-28 shrink-0 flex items-center justify-center">
                      <svg viewBox="0 0 36 36" className="w-full h-full">
                         <path className="text-slate-100 dark:text-slate-800" strokeWidth="4" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                         <path className="text-red-500" strokeWidth="4" strokeDasharray={`${Math.min(((currentPerformance?.math?.score || 0)/(currentPerformance?.math?.total || 800)) * 100, 100)}, 100`} strokeLinecap="round" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                         <path className="text-blue-600" strokeWidth="4" strokeDasharray={`${Math.min(((currentPerformance?.readingWriting?.score || 0)/(currentPerformance?.readingWriting?.total || 800)) * 100, 100)}, 100`} strokeDashoffset={`-${Math.min(((currentPerformance?.math?.score || 0)/(currentPerformance?.math?.total || 800)) * 100, 100)}`} strokeLinecap="round" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                      </svg>
                      <div className="absolute flex flex-col items-center justify-center">
                         <span className="font-extrabold text-lg text-slate-800 dark:text-slate-200">{currentPerformance?.overall?.score || 0}</span>
                         <span className="text-[8px] font-bold text-slate-400 uppercase">Total Score</span>
                      </div>
                   </div>

                   <div className="flex flex-col gap-4">
                      {performanceTab !== 'AP' ? (
                       <>
                         <div className="flex items-center gap-2">
                            <div className="w-1.5 h-1.5 bg-red-500 rounded-full mt-1"></div>
                            <div>
                               <p className="text-[10px] font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1">Math</p>
                               <p className="font-extrabold text-[#1E293B] dark:text-white text-sm leading-tight">{currentPerformance?.math?.score || 0}</p>
                               <p className="text-[8px] text-slate-400 font-medium leading-none">(200-{currentPerformance?.math?.total || 800})</p>
                            </div>
                         </div>
                         <div className="flex items-center gap-2">
                            <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-1"></div>
                            <div>
                               <p className="text-[10px] font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1">Reading & Writing</p>
                               <p className="font-extrabold text-[#1E293B] dark:text-white text-sm leading-tight">{currentPerformance?.readingWriting?.score || 0}</p>
                               <p className="text-[8px] text-slate-400 font-medium leading-none">(200-{currentPerformance?.readingWriting?.total || 800})</p>
                            </div>
                         </div>
                       </>
                      ) : (
                         <div className="flex items-center gap-2">
                            <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full mt-1"></div>
                            <div>
                               <p className="text-[10px] font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1">Composite</p>
                               <p className="font-extrabold text-[#1E293B] dark:text-white text-sm leading-tight">{currentPerformance?.percentage || 0}%</p>
                               <p className="text-[8px] text-slate-400 font-medium leading-none">Accuracy</p>
                            </div>
                         </div>
                      )}
                   </div>
               </div>
             ) : (
               <div className="flex w-full items-center justify-center p-4">
                  <p className="text-slate-500 text-xs font-medium">No performance data yet. Keep practicing!</p>
               </div>
             )}
         </div>

         <button className="w-full text-center text-blue-600 font-bold text-xs mt-4 hover:underline">
            View Detailed Analytics
         </button>
      </div>

    </div>
  );
}
