import React from "react";
import { Link, useLocation } from "react-router-dom";

export function PracticeSharedBanner({ activeTab }) {
  return (
    <>
      <div className="mb-6">
         <h1 className="text-3xl font-extrabold text-[#1E293B] dark:text-white mb-1">Let's Practice!</h1>
         <p className="text-slate-500 font-medium">Sharpen your skills with focused practice.</p>
      </div>

      <div className="w-full bg-[#3155C6] rounded-3xl p-8 relative overflow-hidden flex flex-col justify-center min-h-[220px] shadow-sm mb-6">
         {/* Illustration Mockup */}
         <div className="absolute right-0 bottom-0 h-[240px] w-full pointer-events-none md:block hidden opacity-80 mix-blend-screen bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
         
         <div className="absolute right-10 bottom-0 w-[400px] h-[220px] hidden lg:block overflow-hidden rounded-br-3xl">
            {/* Simple CSS illustration */}
            <div className="w-full h-full relative">
               <div className="absolute bottom-0 right-10 w-24 h-16 bg-blue-300 rounded-lg transform rotate-[-10deg]"></div>
               <div className="absolute bottom-0 right-4 w-32 h-20 bg-orange-500 rounded-lg transform rotate-3"></div>
               <div className="absolute bottom-10 right-28 w-20 h-28 bg-white/20 rounded-xl backdrop-blur-md"></div>
               <div className="absolute bottom-4 left-10 w-24 h-6 bg-white rounded flex flex-col gap-1 p-1">
                 <div className="w-full h-1/3 bg-blue-200"></div>
                 <div className="w-full h-1/3 bg-green-200"></div>
               </div>
            </div>
         </div>

         <div className="relative z-10 text-white max-w-[60%]">
            <p className="text-blue-200 font-bold text-xs uppercase tracking-wider mb-2">Today's Practice Goals</p>
            <h2 className="text-3xl font-extrabold mb-10">25 Questions</h2>
            
            <div className="flex items-center gap-12">
               <div>
                  <p className="text-[10px] text-blue-200 uppercase font-bold tracking-wider mb-1">Completed</p>
                  <p className="text-lg font-extrabold">18 Questions</p>
               </div>
               <div>
                  <p className="text-[10px] text-blue-200 uppercase font-bold tracking-wider mb-1">Accuracy</p>
                  <p className="text-lg font-extrabold">78%</p>
               </div>
            </div>
         </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-200 dark:border-slate-800 mb-8 font-bold text-sm">
         <Link to="/practice/questions" className={`py-3 px-6 ${activeTab === 'bank' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-300'}`}>
            Question Bank
         </Link>
         <Link to="/practice/frq" className={`py-3 px-6 ${activeTab === 'frq' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-300'}`}>
            FRQ Practice
         </Link>
         <Link to="/practice/mcq" className={`py-3 px-6 ${activeTab === 'mcq' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-300'}`}>
            MCQ Practice
         </Link>
      </div>
    </>
  );
}
