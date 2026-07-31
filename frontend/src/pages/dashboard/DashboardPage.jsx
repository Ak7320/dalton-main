import React from "react";
import { Link } from "react-router-dom";
import { Play, ArrowUpRight, Flame, BookOpen, Clock, CheckCircle2, ChevronRight, Calendar as CalendarIcon, Target, MessageSquare } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { examService } from "@/services/exam.service.js";
import { useAuth } from "@/context/AuthContext.jsx";

export function DashboardPage() {
   const { user } = useAuth();
   const { data, isLoading, isError } = useQuery({
      queryKey: ["all-exams"],
      queryFn: examService.getAllExams,
   });
   if (isLoading) return <div className="p-8 text-center font-bold">Loading your dashboard...</div>;
   if (isError) return <div className="p-8 text-center text-red-500 font-bold">Error loading exams!</div>;

   return (
      <div className="flex flex-col lg:flex-row w-full min-h-full p-8 gap-8 bg-[#FAFAFA] dark:bg-gray-950 transition-colors duration-300">

         {/* Main Content Column */}
         <div className="flex-1 flex flex-col gap-8 max-w-[950px]">

            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
               <div>
                  <h1 className="text-3xl font-extrabold text-[#1E293B] dark:text-white flex items-center gap-2">
                     Good Afternoon, {user?.name ? user.name.split(" ")[0] : "Student"} <span role="img" aria-label="wave">👋</span>
                  </h1>
                  <p className="text-[#64748B] dark:text-gray-400 font-medium mt-1">
                     <span className="text-red-500 font-bold">67 days</span> until your AP Exams. Let's keep the momentum.
                  </p>
               </div>
               <div>
                  <div className="bg-blue-50/80 dark:bg-blue-900/20 text-[#3B82F6] font-bold px-4 py-2 rounded-full flex items-center gap-2 border border-blue-100 dark:border-blue-800/30">
                     <Flame className="w-4 h-4 text-orange-400 fill-orange-400" />
                     14-day streak
                  </div>
               </div>
            </div>

            {/* Continue Last Test Banner */}
            <div className="bg-[#F4F8FC] dark:bg-slate-900 rounded-3xl p-8 relative overflow-hidden flex flex-col border border-blue-100/50 dark:border-slate-800">

               <div className="flex justify-between items-start mb-6">
                  <div>
                     <p className="text-blue-600 dark:text-blue-400 font-bold text-xs tracking-wider uppercase mb-3">Continue Last Test</p>
                     <h2 className="text-2xl font-extrabold text-[#1E293B] dark:text-white mb-3">AP Biology Practice Test #3</h2>
                     <div className="flex items-center gap-4 text-sm font-medium text-slate-500 dark:text-slate-400">
                        <span className="flex items-center gap-1.5"><BookOpen className="w-4 h-4" /> FRQ Section</span>
                        <span className="w-1.5 h-1.5 rounded-full bg-slate-300 dark:bg-slate-600"></span>
                        <span>Question 4 of 6</span>
                        <span className="w-1.5 h-1.5 rounded-full bg-slate-300 dark:bg-slate-600"></span>
                        <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" /> 12 min remaining</span>
                     </div>
                  </div>
                  <button className="bg-[#1D4ED8] hover:bg-blue-800 text-white font-semibold py-3 px-6 rounded-xl flex items-center gap-2 transition-colors shadow-sm">
                     <Play className="w-4 h-4 fill-current" />
                     Resume Exam
                  </button>
               </div>

               <div className="flex items-end justify-between mt-4">
                  <div className="w-[60%]">
                     <div className="flex justify-between text-xs font-bold text-slate-500 dark:text-slate-400 mb-2">
                        <span>Progress</span>
                        <span className="text-slate-800 dark:text-slate-200">72%</span>
                     </div>
                     <div className="w-full bg-blue-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                        <div className="bg-[#1D4ED8] dark:bg-blue-500 w-[72%] h-full rounded-full"></div>
                     </div>
                  </div>

                  <Link to="/exam/details" className="text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 font-medium text-sm transition-colors">
                     View details &rarr;
                  </Link>
               </div>
            </div>

            {/* Exam Portals */}
            <div>
               <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-[#1E293B] dark:text-white">Exam Portals</h3>
                  <Link to="/courses" className="text-blue-600 dark:text-blue-400 font-bold text-sm flex items-center gap-1 hover:underline">
                     Browse all <ArrowUpRight className="w-4 h-4" />
                  </Link>
               </div>

               <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {/* SAT */}
                  <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col hover:border-blue-200 dark:hover:border-blue-800 transition-colors">
                     <div className="flex justify-between items-start mb-6">
                        <div className="w-10 h-10 rounded-full bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 font-bold flex items-center justify-center text-sm">
                           SAT
                        </div>
                        <ArrowUpRight className="w-4 h-4 text-slate-400" />
                     </div>
                     <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">Last: Test #4</p>
                     <div className="flex justify-between items-end mb-2">
                        <span className="text-2xl font-extrabold text-[#1E293B] dark:text-white">82%</span>
                        <span className="text-[10px] font-bold text-slate-400 uppercase">Progress</span>
                     </div>
                     <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full mb-4">
                        <div className="bg-blue-600 w-[82%] h-full rounded-full"></div>
                     </div>
                     <Link to="/exam/sat" className="mt-auto text-blue-600 text-sm font-bold text-center hover:underline">
                        Continue &rarr;
                     </Link>
                  </div>

                  {/* AP */}
                  <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col hover:border-blue-200 dark:hover:border-blue-800 transition-colors">
                     <div className="flex justify-between items-start mb-6">
                        <div className="w-10 h-10 rounded-full bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 font-bold flex items-center justify-center text-sm">
                           AP
                        </div>
                        <ArrowUpRight className="w-4 h-4 text-slate-400" />
                     </div>
                     <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">Last: Biology Mock</p>
                     <div className="flex justify-between items-end mb-2">
                        <span className="text-2xl font-extrabold text-[#1E293B] dark:text-white">74%</span>
                        <span className="text-[10px] font-bold text-slate-400 uppercase">Progress</span>
                     </div>
                     <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full mb-4">
                        <div className="bg-blue-600 w-[74%] h-full rounded-full"></div>
                     </div>
                     <Link to="/exam/ap" className="mt-auto text-blue-600 text-sm font-bold text-center hover:underline">
                        Continue &rarr;
                     </Link>
                  </div>

                  {/* ACT */}
                  <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col hover:border-orange-200 dark:hover:border-orange-800 transition-colors">
                     <div className="flex justify-between items-start mb-6">
                        <div className="w-10 h-10 rounded-full bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 font-bold flex items-center justify-center text-sm">
                           ACT
                        </div>
                        <ArrowUpRight className="w-4 h-4 text-slate-400" />
                     </div>
                     <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">Last: Practice #2</p>
                     <div className="flex justify-between items-end mb-2">
                        <span className="text-2xl font-extrabold text-[#1E293B] dark:text-white">68%</span>
                        <span className="text-[10px] font-bold text-slate-400 uppercase">Progress</span>
                     </div>
                     <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full mb-4">
                        <div className="bg-orange-500 w-[68%] h-full rounded-full"></div>
                     </div>
                     <Link to="/exam/act" className="mt-auto text-blue-600 text-sm font-bold text-center hover:underline">
                        Continue &rarr;
                     </Link>
                  </div>

                  {/* PSAT */}
                  <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col hover:border-orange-200 dark:hover:border-orange-800 transition-colors">
                     <div className="flex justify-between items-start mb-6">
                        <div className="w-10 h-10 rounded-full bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 font-bold flex items-center justify-center text-sm">
                           PSAT
                        </div>
                        <ArrowUpRight className="w-4 h-4 text-slate-400" />
                     </div>
                     <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">Last: Diagnostic</p>
                     <div className="flex justify-between items-end mb-2">
                        <span className="text-2xl font-extrabold text-[#1E293B] dark:text-white">55%</span>
                        <span className="text-[10px] font-bold text-slate-400 uppercase">Progress</span>
                     </div>
                     <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full mb-4">
                        <div className="bg-orange-500 w-[55%] h-full rounded-full"></div>
                     </div>
                     <Link to="/exam/psat" className="mt-auto text-blue-600 text-sm font-bold text-center hover:underline">
                        Continue &rarr;
                     </Link>
                  </div>
               </div>
            </div>

            {/* Bottom Split Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

               {/* Upcoming Exams */}
               <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm">
                  <div className="flex items-center justify-between mb-6">
                     <h3 className="text-lg font-bold text-[#1E293B] dark:text-white">Upcoming Exams</h3>
                     <Link to="/schedule" className="text-blue-600 dark:text-blue-400 font-bold text-sm flex items-center gap-1 hover:underline">
                        Schedule <ArrowUpRight className="w-4 h-4" />
                     </Link>
                  </div>

                  <div className="flex flex-col gap-4">
                     {data?.exams?.length === 0 ? (
                        <p className="text-slate-500">No exams available right now.</p>
                     ) : (
                        data?.exams?.map((exam) => (
                           <div key={exam._id} className="flex items-center gap-4 mb-2">
                              <div className="bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-xl p-3 flex flex-col items-center justify-center min-w-[60px]">
                                 <span className="text-[10px] font-bold uppercase tracking-wider">{exam.category}</span>
                              </div>
                              <div className="flex-1">
                                 <h4 className="font-bold text-[#1E293B] dark:text-white text-base">{exam.title}</h4>
                                 <p className="text-sm font-medium text-slate-500">{exam.type}</p>
                              </div>
                              <Link to={`/exam/instructions/${exam._id}?type=${exam.category?.toLowerCase() || 'sat'}`} className="border border-slate-200 dark:border-slate-700 hover:border-blue-500 dark:hover:border-blue-500 text-blue-600 dark:text-blue-400 font-bold py-1.5 px-4 rounded-full text-sm transition-colors rounded-xl">
                                 Start
                              </Link>
                           </div>
                        ))
                     )}
                  </div>

               </div>

               {/* AI Recommended Practice */}
               <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm">
                  <div className="flex items-center justify-between mb-6">
                     <h3 className="text-lg font-bold text-[#1E293B] dark:text-white">AI Recommended Practice</h3>
                     <Link to="/practice" className="text-blue-600 dark:text-blue-400 font-bold text-sm flex items-center gap-1 hover:underline">
                        See all <ArrowUpRight className="w-4 h-4" />
                     </Link>
                  </div>

                  <div className="flex flex-col gap-4">
                     <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center text-blue-600 dark:text-blue-400">
                           <Target className="w-5 h-5" />
                        </div>
                        <div className="flex-1">
                           <h4 className="font-bold text-[#1E293B] dark:text-white text-base">Improve Genetics Accuracy</h4>
                           <p className="text-sm font-medium text-slate-500">12 targeted MCQs, ~20 min</p>
                        </div>
                        <div className="bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 font-bold text-xs py-1 px-2 rounded-md">
                           +8%
                        </div>
                     </div>
                     <div className="w-full h-px bg-slate-100 dark:bg-slate-800"></div>
                     <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center text-blue-600 dark:text-blue-400">
                           <MessageSquare className="w-5 h-5" />
                        </div>
                        <div className="flex-1">
                           <h4 className="font-bold text-[#1E293B] dark:text-white text-base">Practice Integration FRQs</h4>
                           <p className="text-sm font-medium text-slate-500">2 FRQs, ~35 min</p>
                        </div>
                        <div className="bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 font-bold text-xs py-1 px-2 rounded-md">
                           +5%
                        </div>
                     </div>
                  </div>

               </div>

            </div>

         </div>

         {/* Right Sidebar */}
         <div className="w-full lg:w-[320px] flex flex-col gap-6 shrink-0">

            {/* Profile Card */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col transition-colors">
               <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 bg-[#1D4ED8] rounded-full flex items-center justify-center text-white font-bold text-xl shadow-sm">
                     {(user?.name || "Student").split(" ").map(n => n[0]).join("").substring(0, 2).toUpperCase()}
                  </div>
                  <div>
                     <h3 className="text-lg font-extrabold text-[#1E293B] dark:text-white">{user?.name || "Student"}</h3>
                     <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Grade 12 &middot; Class of 2026</p>
                  </div>
               </div>

               <div className="grid grid-cols-2 gap-3">
                  <div className="bg-[#F0F6FF] dark:bg-slate-800 rounded-xl p-3 flex flex-col items-center justify-center text-center">
                     <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Target SAT</p>
                     <p className="text-xl font-extrabold text-blue-700 dark:text-blue-400">1500</p>
                  </div>
                  <div className="bg-[#F0F6FF] dark:bg-slate-800 rounded-xl p-3 flex flex-col items-center justify-center text-center">
                     <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">AP Bio Goal</p>
                     <p className="text-xl font-extrabold text-blue-700 dark:text-blue-400">5</p>
                  </div>
               </div>
            </div>

            {/* This Week Calendar */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col transition-colors">
               <h3 className="font-bold text-lg text-[#1E293B] dark:text-white mb-4">This Week</h3>

               <div className="flex justify-between items-center mb-6">
                  {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, i) => (
                     <div key={i} className="flex flex-col items-center gap-2">
                        <span className="text-[10px] font-bold text-slate-400">{day}</span>
                        {i === 4 ? (
                           <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-sm shadow-md">
                              22
                           </div>
                        ) : (
                           <div className={`text-sm font-semibold ${i === 1 || i === 3 || i === 5 ? 'text-slate-800 dark:text-slate-300' : 'text-slate-400'}`}>
                              {18 + i}
                           </div>
                        )}
                        {i === 1 && <div className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1"></div>}
                        {i === 3 && <div className="w-1.5 h-1.5 rounded-full bg-orange-500 mt-1"></div>}
                        {i === 5 && <div className="w-1.5 h-1.5 rounded-full bg-red-500 mt-1"></div>}
                     </div>
                  ))}
               </div>

               <div className="flex flex-col gap-3">
                  <div className="flex items-center gap-3">
                     <div className="w-2 h-2 rounded-full bg-blue-600"></div>
                     <p className="text-sm font-bold text-slate-800 dark:text-slate-200 w-10">Mon</p>
                     <p className="text-sm font-medium text-slate-500">AP Bio Mock &mdash; 10:00 AM</p>
                  </div>
                  <div className="flex items-center gap-3">
                     <div className="w-2 h-2 rounded-full bg-orange-500"></div>
                     <p className="text-sm font-bold text-slate-800 dark:text-slate-200 w-10">Wed</p>
                     <p className="text-sm font-medium text-slate-500">Study Session &mdash; 4:00 PM</p>
                  </div>
                  <div className="flex items-center gap-3">
                     <div className="w-2 h-2 rounded-full bg-red-500"></div>
                     <p className="text-sm font-bold text-slate-800 dark:text-slate-200 w-10">Fri</p>
                     <p className="text-sm font-medium text-slate-500">SAT Practice #5</p>
                  </div>
               </div>
            </div>

            {/* Task Progress */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col transition-colors">
               <h3 className="font-bold text-lg text-[#1E293B] dark:text-white mb-6">Task Progress</h3>

               <div className="flex flex-col gap-5">
                  <div>
                     <div className="flex justify-between text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">
                        <span>AP Biology FRQs</span>
                        <span>70%</span>
                     </div>
                     <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full">
                        <div className="bg-blue-600 w-[70%] h-full rounded-full"></div>
                     </div>
                  </div>
                  <div>
                     <div className="flex justify-between text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">
                        <span>SAT Math Module</span>
                        <span>85%</span>
                     </div>
                     <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full">
                        <div className="bg-blue-600 w-[85%] h-full rounded-full"></div>
                     </div>
                  </div>
                  <div>
                     <div className="flex justify-between text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">
                        <span>AP Calculus Practice</span>
                        <span>40%</span>
                     </div>
                     <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full">
                        <div className="bg-blue-600 w-[40%] h-full rounded-full"></div>
                     </div>
                  </div>
               </div>
            </div>

            {/* Daily Goals */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col transition-colors">
               <h3 className="font-bold text-lg text-[#1E293B] dark:text-white mb-1">Daily Goals</h3>
               <div className="flex justify-between text-sm font-medium text-slate-500 mb-5">
                  <span>2 of 4 completed</span>
                  <span className="text-blue-600 font-bold">50%</span>
               </div>

               <div className="flex flex-col gap-4">
                  <div className="flex items-start gap-3">
                     <CheckCircle2 className="w-5 h-5 text-emerald-500 mt-0.5 shrink-0" />
                     <span className="text-sm font-medium text-slate-500 line-through">Complete AP Biology FRQ</span>
                  </div>
               </div>
            </div>

         </div>
      </div>
   );
}

