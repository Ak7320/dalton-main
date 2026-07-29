import React from "react";
import { PracticeSharedSidebar } from "@/components/dashboard/PracticeSharedSidebar.jsx";
import { AnalyticsSharedBanner } from "./AnalyticsSharedBanner.jsx";
import { ChevronDown } from "lucide-react";

export function AnalyticsPage() {
  return (
    <div className="flex flex-col lg:flex-row w-full min-h-full p-8 gap-8 transition-colors duration-300 bg-[#FAFAFA] dark:bg-[#0B1120]">
      <div className="flex-1 flex flex-col max-w-[950px]">
         
         <AnalyticsSharedBanner activeTab="performance" />

         <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-xl text-[#1E293B] dark:text-white">Your Performance Insights</h3>
            
            <div className="flex gap-4">
               <button className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg px-4 py-2 text-sm font-bold text-slate-700 dark:text-slate-300 flex items-center gap-2">
                  This Month <ChevronDown className="w-4 h-4 text-slate-400" />
               </button>
               <button className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg px-4 py-2 text-sm font-bold text-slate-700 dark:text-slate-300 flex items-center gap-2">
                  All Exams <ChevronDown className="w-4 h-4 text-slate-400" />
               </button>
            </div>
         </div>
         
         <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-12">
            
            {/* Overall Progress */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm flex flex-col">
               <h4 className="font-bold text-[#1E293B] dark:text-white text-lg">Overall Progress</h4>
               <p className="text-xs font-medium text-slate-500 mb-8">Average Scores</p>
               
               <div className="flex items-center justify-between flex-1">
                  <div className="relative w-40 h-40 flex items-center justify-center scale-110 ml-4">
                     <svg viewBox="0 0 36 36" className="w-full h-full">
                        <path className="text-slate-100 dark:text-slate-800" strokeWidth="4" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                        <path className="text-purple-600" strokeWidth="4" strokeDasharray="78, 100" strokeLinecap="round" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                     </svg>
                     <div className="absolute flex flex-col items-center justify-center">
                        <span className="font-extrabold text-3xl text-[#1E293B] dark:text-white">78%</span>
                        <span className="text-[10px] font-bold text-slate-400">+ 5% vs Last Month</span>
                     </div>
                  </div>

                  <div className="flex flex-col gap-6 w-32 pb-4">
                     <div>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Questions Solved</p>
                        <p className="font-extrabold text-[#1E293B] dark:text-white text-base">1,248</p>
                     </div>
                     <div>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Average Accuracy</p>
                        <p className="font-extrabold text-[#1E293B] dark:text-white text-base">78%</p>
                     </div>
                     <div>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Tests Taken</p>
                        <p className="font-extrabold text-[#1E293B] dark:text-white text-base">18</p>
                     </div>
                     <div>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Time Practiced</p>
                        <p className="font-extrabold text-[#1E293B] dark:text-white text-base">12h 45m</p>
                     </div>
                  </div>
               </div>
            </div>

            {/* Performance by Exam */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm flex flex-col">
               <h4 className="font-bold text-[#1E293B] dark:text-white text-lg mb-6">Performance by Exam</h4>
               
               <div className="flex gap-4 border-b border-slate-200 dark:border-slate-800 mb-8 font-bold text-[13px]">
                  <button className="text-blue-600 border-b-2 border-blue-600 pb-2 px-2">SAT</button>
                  <button className="text-slate-400 pb-2 px-2">AP</button>
                  <button className="text-slate-400 pb-2 px-2">Mock Exams</button>
               </div>

               <div className="flex flex-col gap-8 flex-1">
                  <div>
                     <div className="flex justify-between text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">
                        <span>Math</span>
                        <span className="text-slate-400 text-[11px]">760 / 800</span>
                     </div>
                     <div className="w-full bg-slate-100 dark:bg-slate-800 h-2.5 rounded-full">
                        <div className="bg-purple-600 w-[95%] h-full rounded-full"></div>
                     </div>
                  </div>

                  <div>
                     <div className="flex justify-between text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">
                        <span>Reading & Writing</span>
                        <span className="text-slate-400 text-[11px]">680 / 800</span>
                     </div>
                     <div className="w-full bg-slate-100 dark:bg-slate-800 h-2.5 rounded-full">
                        <div className="bg-blue-500 w-[85%] h-full rounded-full"></div>
                     </div>
                  </div>
                  
                  <div className="mt-auto">
                     <div className="flex items-end gap-2 text-[#1E293B] dark:text-white font-extrabold">
                        <span className="text-lg">Total <span className="font-normal text-slate-500 text-sm">(Average)</span></span>
                        <span className="ml-auto text-3xl font-extrabold text-purple-600">1420</span>
                        <span className="text-slate-400 text-sm pb-1">/ 1600</span>
                     </div>
                  </div>
               </div>
            </div>

            {/* Score Trend */}
            <div className="bg-[#EEF2F6] dark:bg-[#1E293B] border-none rounded-2xl p-6 shadow-none flex flex-col relative overflow-hidden h-[300px]">
               <div className="flex justify-between items-center mb-6 relative z-10">
                  <h4 className="font-bold text-[#1E293B] dark:text-white text-lg">Score Trend</h4>
                  <button className="bg-white dark:bg-slate-800 rounded-full px-3 py-1 text-[11px] font-bold text-slate-600 dark:text-slate-300 shadow-sm flex items-center gap-1">
                     SAT <ChevronDown className="w-3 h-3" />
                  </button>
               </div>
               
               {/* Custom SVG Line Chart */}
               <div className="flex-1 w-full relative z-10">
                  <div className="absolute inset-0">
                     <div className="h-full flex flex-col justify-between text-[11px] font-bold text-slate-400 absolute left-0 w-10 py-4">
                        <span>1600</span>
                        <span>1400</span>
                        <span>1200</span>
                        <span>1000</span>
                     </div>
                     
                     <div className="ml-12 h-full relative p-4">
                         {/* Trend line approximation */}
                         <svg className="w-full h-full overflow-visible" preserveAspectRatio="none">
                            <defs>
                              <linearGradient id="lineGrad" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.2"/>
                                <stop offset="100%" stopColor="#3B82F6" stopOpacity="0"/>
                              </linearGradient>
                            </defs>
                            <path d="M 0 120 L 30 110 L 90 90 L 150 70 L 250 15" fill="none" stroke="#2563EB" strokeWidth="2" />
                            <circle cx="0" cy="120" r="4" fill="#2563EB" />
                            <circle cx="90" cy="90" r="4" fill="#2563EB" />
                            <circle cx="150" cy="70" r="4" fill="#2563EB" />
                            <circle cx="250" cy="15" r="4" fill="#2563EB" />
                         </svg>
                     </div>

                     <div className="h-6 flex justify-between text-[11px] font-bold text-slate-700 dark:text-slate-300 absolute bottom-0 right-0 left-12">
                        <span>Mock 1</span>
                        <span>Mock 2</span>
                        <span>Mock 3</span>
                        <span className="mr-[20px]">Mock 4</span>
                     </div>
                  </div>
               </div>
            </div>

            {/* Strengths & Focus Area */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm flex flex-col h-[300px]">
               <h4 className="font-bold text-[#1E293B] dark:text-white text-lg mb-4">Strengths & Focus Area</h4>
               
               <div className="flex flex-col gap-4 flex-1">
                  
                  <div className="border border-slate-100 dark:border-slate-800 rounded-xl p-4 flex gap-3 flex-1 relative overflow-hidden">
                     <div className="w-1 absolute left-0 top-6 bottom-6 bg-green-500 rounded-r"></div>
                     <div className="flex-1 ml-2">
                        <h5 className="text-green-600 dark:text-green-500 font-bold text-sm mb-3">Strengths</h5>
                        <ul className="flex flex-col gap-2">
                           <li className="flex items-center gap-2 text-sm font-bold text-[#1E293B] dark:text-white"><div className="w-1.5 h-1.5 rounded-full bg-green-500"></div> Algebra</li>
                           <li className="flex items-center gap-2 text-sm font-bold text-[#1E293B] dark:text-white"><div className="w-1.5 h-1.5 rounded-full bg-green-500"></div> Geometry & Trigonometry</li>
                           <li className="flex items-center gap-2 text-sm font-bold text-[#1E293B] dark:text-white"><div className="w-1.5 h-1.5 rounded-full bg-green-500"></div> Standard Grammar</li>
                        </ul>
                     </div>
                  </div>

                  <div className="border border-slate-100 dark:border-slate-800 rounded-xl p-4 flex gap-3 flex-1 relative overflow-hidden">
                     <div className="w-1 absolute left-0 top-6 bottom-6 bg-red-500 rounded-r"></div>
                     <div className="flex-1 ml-2">
                        <h5 className="text-red-500 font-bold text-sm mb-3">Focus Areas</h5>
                        <ul className="flex flex-col gap-2">
                           <li className="flex items-center gap-2 text-sm font-bold text-[#1E293B] dark:text-white"><div className="w-1.5 h-1.5 rounded-full bg-red-500"></div> Statistics</li>
                           <li className="flex items-center gap-2 text-sm font-bold text-[#1E293B] dark:text-white"><div className="w-1.5 h-1.5 rounded-full bg-red-500"></div> Critical Reading</li>
                           <li className="flex items-center gap-2 text-sm font-bold text-[#1E293B] dark:text-white"><div className="w-1.5 h-1.5 rounded-full bg-red-500"></div> Test Evidence</li>
                        </ul>
                     </div>
                  </div>

               </div>
            </div>

         </div>
      </div>
      
      <PracticeSharedSidebar />
    </div>
  );
}
