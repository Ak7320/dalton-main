import React from "react";
import { Search, Filter, Timer, ArrowRight } from "lucide-react";
import { PracticeSharedSidebar } from "@/components/dashboard/PracticeSharedSidebar.jsx";
import { PracticeSharedBanner } from "./PracticeSharedBanner.jsx";

export function FrqPractice() {
  const units = [
    { title: "Unit 1: Cell Structure & Function", done: 8, total: 10, perc: "80%", color: "text-green-500" },
    { title: "Unit 2: Genetics", done: 6, total: 10, perc: "60%", color: "text-orange-500" },
    { title: "Unit 3: Evolution", done: 4, total: 8, perc: "50%", color: "text-orange-500" },
    { title: "Unit 4: Ecology", done: 8, total: 10, perc: "80%", color: "text-green-500" },
    { title: "Unit 5: Skeletal System", done: 7, total: 9, perc: "78%", color: "text-green-500" },
    { title: "Unit 6: Reproduction", done: 5, total: 8, perc: "62%", color: "text-orange-500" },
  ];

  return (
    <div className="flex flex-col lg:flex-row w-full min-h-full p-8 gap-8 transition-colors duration-300 bg-[#FAFAFA] dark:bg-[#0B1120]">
      <div className="flex-1 flex flex-col max-w-[950px]">
         
         <PracticeSharedBanner activeTab="frq" />

         {/* Filters Row */}
         <div className="flex flex-wrap gap-4 mb-8">
            <div className="flex-1 min-w-[140px]">
               <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1 block">Exam</label>
               <select className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-2.5 text-sm font-bold text-slate-700 dark:text-slate-300 outline-none focus:border-blue-500">
                  <option>AP Biology</option>
                  <option>AP Chemistry</option>
               </select>
            </div>
            <div className="flex-1 min-w-[140px]">
               <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1 block">Unit</label>
               <select className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-2.5 text-sm font-bold text-slate-700 dark:text-slate-300 outline-none focus:border-blue-500">
                  <option>All Units</option>
                  <option>Unit 1</option>
               </select>
            </div>
            <div className="flex-1 min-w-[140px]">
               <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1 block">Question Type</label>
               <select className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-2.5 text-sm font-bold text-slate-700 dark:text-slate-300 outline-none focus:border-blue-500">
                  <option>All Types</option>
                  <option>Long Essay</option>
                  <option>Short Answer</option>
               </select>
            </div>
            <div className="flex-1 min-w-[140px]">
               <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1 block">Difficulty</label>
               <select className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-2.5 text-sm font-bold text-slate-700 dark:text-slate-300 outline-none focus:border-blue-500">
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

         <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-xl text-[#1E293B] dark:text-white">Practice by Unit</h3>
            <div className="relative">
               <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
               <input type="text" placeholder="Search Unit" className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-full pl-9 pr-4 py-1.5 text-sm font-medium focus:outline-none focus:border-blue-500" />
            </div>
         </div>
         
         <div className="flex flex-col md:flex-row gap-6 pb-12">
            
            {/* List */}
            <div className="flex-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm">
               {units.map((unit, i) => (
                  <div key={i} className={`flex items-center justify-between p-4 ${i !== units.length - 1 ? 'border-b border-slate-100 dark:border-slate-800' : ''} hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors`}>
                     <div className="flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-slate-300 dark:bg-slate-600"></div>
                        <span className="text-sm font-bold text-[#1E293B] dark:text-white">{unit.title}</span>
                     </div>
                     <div className="flex items-center gap-6">
                        <span className="text-xs font-bold text-slate-500">{unit.done} / {unit.total}</span>
                        <span className={`text-xs font-bold ${unit.color} w-8`}>{unit.perc}</span>
                        <button className="border border-blue-200 dark:border-blue-800 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 font-bold py-1.5 px-4 rounded-lg text-xs transition-colors">
                           Practice
                        </button>
                     </div>
                  </div>
               ))}
            </div>

            {/* Right Side Callouts within Main Area */}
            <div className="w-full md:w-[280px] flex flex-col gap-4">
               
               <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl flex-1 flex items-center justify-center p-6 shadow-sm min-h-[200px]">
                  <p className="text-blue-600 font-bold text-sm text-center">
                     (Details regarding what Practice is about)
                  </p>
               </div>

               <div className="bg-[#3155C6] rounded-2xl p-6 shadow-sm group cursor-pointer transition-all hover:bg-blue-800 flex flex-col justify-between min-h-[140px]">
                  <div className="w-10 h-10 rounded-full bg-white/20 text-white flex items-center justify-center mb-4">
                     <Timer className="w-5 h-5" />
                  </div>
                  <div>
                     <h4 className="font-bold text-base text-white mb-1">Timed Quiz</h4>
                     <p className="text-xs font-medium text-blue-200">Take a timed practice test</p>
                     <div className="flex justify-end -mt-4">
                        <ArrowRight className="w-5 h-5 text-white" />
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
