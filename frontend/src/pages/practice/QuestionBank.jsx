import React from "react";
import { Link } from "react-router-dom";
import { Filter, Shuffle, Target, RotateCcw, Bookmark } from "lucide-react";
import { PracticeSharedSidebar } from "@/components/dashboard/PracticeSharedSidebar.jsx";
import { PracticeSharedBanner } from "./PracticeSharedBanner.jsx";

export function QuestionBank() {
  return (
    <div className="flex flex-col lg:flex-row w-full min-h-full p-8 gap-8 transition-colors duration-300 bg-[#FAFAFA] dark:bg-[#0B1120]">
      <div className="flex-1 flex flex-col max-w-[950px]">
         
         <PracticeSharedBanner activeTab="bank" />

         {/* Filters Row */}
         <div className="flex flex-wrap gap-4 mb-8">
            <div className="flex-1 min-w-[140px]">
               <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1 block">Exam</label>
               <select className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-2.5 text-sm font-bold text-slate-700 dark:text-slate-300 outline-none focus:border-blue-500">
                  <option>All</option>
                  <option>SAT</option>
                  <option>AP</option>
               </select>
            </div>
            <div className="flex-1 min-w-[140px]">
               <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1 block">Subject</label>
               <select className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-2.5 text-sm font-bold text-slate-700 dark:text-slate-300 outline-none focus:border-blue-500">
                  <option>All</option>
                  <option>Math</option>
                  <option>Biology</option>
               </select>
            </div>
            <div className="flex-1 min-w-[140px]">
               <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1 block">Topic</label>
               <select className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-2.5 text-sm font-bold text-slate-700 dark:text-slate-300 outline-none focus:border-blue-500">
                  <option>All</option>
                  <option>Evolution</option>
                  <option>Algebra</option>
               </select>
            </div>
            <div className="flex-1 min-w-[140px]">
               <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1 block">Difficulty</label>
               <select className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-2.5 text-sm font-bold text-slate-700 dark:text-slate-300 outline-none focus:border-blue-500">
                  <option>All</option>
                  <option>Easy</option>
                  <option>Medium</option>
                  <option>Hard</option>
               </select>
            </div>
            <div className="flex items-end">
               <button className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-slate-300 rounded-xl px-6 py-2.5 text-sm font-bold text-slate-700 dark:text-slate-300 flex items-center gap-2 transition-colors">
                  <Filter className="w-4 h-4" /> Filters
               </button>
            </div>
         </div>

         {/* Quick Start Title */}
         <h3 className="font-bold text-xl text-[#1E293B] dark:text-white mb-4">Quick Start</h3>
         
         <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm group cursor-pointer transition-all hover:border-blue-300">
               <div className="w-10 h-10 rounded-full bg-blue-50 dark:bg-blue-900/20 text-blue-600 flex items-center justify-center mb-4">
                  <Shuffle className="w-5 h-5" />
               </div>
               <h4 className="font-bold text-sm text-[#1E293B] dark:text-white mb-1">Random Practice</h4>
               <p className="text-xs font-medium text-slate-500 mb-4">Mixed questions from all topics</p>
               <span className="text-slate-400 group-hover:text-blue-600 transition-colors">&rarr;</span>
            </div>
            
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm group cursor-pointer transition-all hover:border-red-300">
               <div className="w-10 h-10 rounded-full bg-red-50 dark:bg-red-900/20 text-red-500 flex items-center justify-center mb-4">
                  <Target className="w-5 h-5" />
               </div>
               <h4 className="font-bold text-sm text-[#1E293B] dark:text-white mb-1">Weak Topics</h4>
               <p className="text-xs font-medium text-slate-500 mb-4">Focus on your weak areas</p>
               <span className="text-slate-400 group-hover:text-red-500 transition-colors">&rarr;</span>
            </div>

            <div className="bg-[#3155C6] rounded-2xl p-5 shadow-sm group cursor-pointer transition-all hover:bg-blue-800">
               <div className="w-10 h-10 rounded-full bg-white/20 text-white flex items-center justify-center mb-4">
                  <RotateCcw className="w-5 h-5" />
               </div>
               <h4 className="font-bold text-sm text-white mb-1">Recent Mistakes</h4>
               <p className="text-xs font-medium text-blue-200 mb-4">Practice your incorrects</p>
               <span className="text-blue-200 group-hover:text-white transition-colors">&rarr;</span>
            </div>

            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm group cursor-pointer transition-all hover:border-blue-300">
               <div className="w-10 h-10 rounded-full bg-blue-50 dark:bg-blue-900/20 text-blue-600 flex items-center justify-center mb-4">
                  <Bookmark className="w-5 h-5" />
               </div>
               <h4 className="font-bold text-sm text-[#1E293B] dark:text-white mb-1">Bookmarks</h4>
               <p className="text-xs font-medium text-slate-500 mb-4">Practice your saved questions</p>
               <span className="text-slate-400 group-hover:text-blue-600 transition-colors">&rarr;</span>
            </div>
         </div>

         {/* Browse By Exam */}
         <h3 className="font-bold text-xl text-[#1E293B] dark:text-white mb-4">Browse by Exam</h3>
         
         <div className="flex flex-col gap-4 pb-12">
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 flex items-center gap-4 hover:border-purple-300 cursor-pointer shadow-sm transition-colors">
               <div className="w-12 h-12 rounded-xl bg-[#8B5CF6] text-white flex items-center justify-center font-extrabold text-sm shrink-0">
                  SAT
               </div>
               <div className="flex-1">
                  <h4 className="font-bold text-[#1E293B] dark:text-white text-base">SAT Question Bank</h4>
                  <p className="text-sm font-medium text-slate-500">Reading, Writing & Math</p>
               </div>
               <div className="text-sm font-bold text-slate-400 mr-2">1,250 Questions</div>
               <span className="text-slate-300">&gt;</span>
            </div>

            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 flex items-center gap-4 hover:border-slate-400 cursor-pointer shadow-sm transition-colors">
               <div className="w-12 h-12 rounded-xl bg-[#64748B] text-white flex items-center justify-center font-extrabold text-sm shrink-0">
                  AP
               </div>
               <div className="flex-1">
                  <h4 className="font-bold text-[#1E293B] dark:text-white text-base">AP Question Bank</h4>
                  <p className="text-sm font-medium text-slate-500">All Units</p>
               </div>
               <div className="text-sm font-bold text-slate-400 mr-2">980 Questions</div>
               <span className="text-slate-300">&gt;</span>
            </div>

            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 flex items-center gap-4 hover:border-blue-400 cursor-pointer shadow-sm transition-colors">
               <div className="w-12 h-12 rounded-xl bg-[#0EA5E9] text-white flex items-center justify-center font-extrabold text-sm shrink-0">
                  ACT
               </div>
               <div className="flex-1">
                  <h4 className="font-bold text-[#1E293B] dark:text-white text-base">ACT Question Bank</h4>
                  <p className="text-sm font-medium text-slate-500">English, Math, Reading, Science</p>
               </div>
               <div className="text-sm font-bold text-slate-400 mr-2">860 Questions</div>
               <span className="text-slate-300">&gt;</span>
            </div>
         </div>
      </div>
      
      <PracticeSharedSidebar />
    </div>
  );
}
