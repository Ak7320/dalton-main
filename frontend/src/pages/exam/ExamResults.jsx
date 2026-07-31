import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { Calendar, Clock, Monitor, Target, CheckCircle2, AlertTriangle, ArrowRight, Award } from "lucide-react";
import { attemptService } from "../../services/attempt.service.js";

export function ExamResults() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { data: resultData, isLoading } = useQuery({
     queryKey: ["attempt-result", id],
     queryFn: () => attemptService.getResult(id),
     enabled: !!id,
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const boxVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 70, damping: 20 } }
  };

  if (isLoading) {
     return (
        <div className="min-h-screen flex items-center justify-center bg-[#F8FAFC]">
           <div className="flex flex-col items-center gap-6">
              <div className="w-12 h-12 border-4 border-gray-300 border-t-[#3155C6] rounded-full animate-spin"></div>
              <h2 className="text-xl font-bold text-gray-800 tracking-wide">Calculating results...</h2>
           </div>
        </div>
     );
  }

  const res = resultData?.result || {};
  const attempt = resultData?.attempt || {};
  const exam = resultData?.exam || {};
  const env = resultData?.environment || {};

  const totalAttempted = (res.correct || 0) + (res.wrong || 0);
  const totalQuestions = totalAttempted + (res.skipped || 0);

  const formatTime = (seconds) => {
     if (!seconds) return "0 min";
     const h = Math.floor(seconds / 3600);
     const m = Math.floor((seconds % 3600) / 60);
     const s = seconds % 60;
     if (h > 0) return `${h} hr ${m} min`;
     return `${m} min ${s} sec`;
  };

  return (
    <div className="flex flex-col min-h-[calc(100vh)] w-full bg-[#FAFAFA] dark:bg-gray-950 font-sans transition-colors duration-300 pt-20 pb-16 px-6">
      
      {/* Top Bar Navigation */}
      <div className="absolute top-0 left-0 w-full h-16 bg-white dark:bg-[#1E293B] shadow-sm flex justify-between items-center px-8 z-10 border-b border-[#E2E8F0] dark:border-gray-800">
        <h1 className="text-lg font-extrabold uppercase tracking-widest text-[#254CCA] dark:text-[#60A5FA]">DALTON PREP</h1>
        <div className="flex items-center gap-4 text-sm font-bold text-gray-500">
           <span className="bg-[#EFF6FF] dark:bg-blue-900/30 text-[#3155C6] dark:text-[#60A5FA] px-3 py-1 rounded-full">Score Available</span>
        </div>
      </div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="w-full max-w-[1000px] mx-auto mt-6"
      >
         
         <div className="text-center mb-10">
            <h2 className="text-3xl font-extrabold text-[#1E293B] dark:text-white tracking-tight mb-3">Exam Submission Summary</h2>
            <p className="text-[#64748B] dark:text-gray-400 font-medium">Your attempt has been recorded securely. Here is your raw data.</p>
         </div>

         {/* Grid Layout for Cards */}
         <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            
            {/* Exam Details Card */}
            <motion.div variants={boxVariants} className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-[#E2E8F0] dark:border-slate-800 shadow-sm relative overflow-hidden flex flex-col justify-between hover:border-blue-200 dark:hover:border-blue-800 transition-all">
               <div className="absolute -right-10 -top-10 w-40 h-40 bg-blue-100 dark:bg-blue-900/20 rounded-full blur-3xl"></div>
               <div>
                  <div className="flex items-center gap-3 mb-6">
                     <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center text-[#3155C6] dark:text-blue-400">
                        <Calendar className="w-5 h-5"/>
                     </div>
                     <h3 className="font-bold text-lg text-[#1E293B] dark:text-white">Exam Details</h3>
                  </div>
                  
                  <div className="space-y-4">
                     <div className="flex justify-between items-center pb-3 border-b border-gray-100 dark:border-gray-800">
                        <span className="text-[#64748B] dark:text-gray-400 font-medium text-sm">Exam Type</span>
                        <span className="font-bold text-[#1E293B] dark:text-gray-200 text-sm">
                           {exam.title || "Standard Exam"} ({exam.type || 'N/A'})
                        </span>
                     </div>
                     <div className="flex justify-between items-center pb-3 border-b border-gray-100 dark:border-gray-800">
                        <span className="text-[#64748B] dark:text-gray-400 font-medium text-sm">Date</span>
                        <span className="font-bold text-[#1E293B] dark:text-gray-200 text-sm text-right">
                           {attempt.startedAt ? new Intl.DateTimeFormat('en-GB', { day: '2-digit', month: 'long', year: 'numeric' }).format(new Date(attempt.startedAt)) : "N/A"}
                        </span>
                     </div>
                     <div className="flex justify-between items-center pb-3 border-b border-gray-100 dark:border-gray-800">
                        <span className="text-[#64748B] dark:text-gray-400 font-medium text-sm">Started At</span>
                        <span className="font-bold text-[#1E293B] dark:text-gray-200 text-sm">
                           {attempt.startedAt ? new Intl.DateTimeFormat('en-US', { hour: '2-digit', minute: '2-digit', hour12: true }).format(new Date(attempt.startedAt)) : "N/A"}
                        </span>
                     </div>
                     <div className="flex justify-between items-center pb-3 border-b border-gray-100 dark:border-gray-800">
                        <span className="text-[#64748B] dark:text-gray-400 font-medium text-sm">Submitted At</span>
                        <span className="font-bold text-[#1E293B] dark:text-gray-200 text-sm">
                           {attempt.submittedAt ? new Intl.DateTimeFormat('en-US', { hour: '2-digit', minute: '2-digit', hour12: true }).format(new Date(attempt.submittedAt)) : "N/A"}
                        </span>
                     </div>
                     <div className="flex justify-between items-center">
                        <span className="text-[#64748B] dark:text-gray-400 font-medium text-sm">Total Time Taken</span>
                        <span className="font-bold text-[#3155C6] dark:text-blue-400 text-sm flex items-center gap-1">
                           <Clock className="w-3.5 h-3.5"/>
                           {formatTime(attempt.timeTaken)}
                        </span>
                     </div>
                  </div>
               </div>
            </motion.div>

            {/* Attempt Summary Card */}
            <motion.div variants={boxVariants} className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-[#E2E8F0] dark:border-slate-800 shadow-sm relative overflow-hidden flex flex-col justify-between hover:border-emerald-200 dark:hover:border-emerald-800/50 transition-all">
               <div>
                  <div className="flex items-center gap-3 mb-6">
                     <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-900/20 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                        <Target className="w-5 h-5"/>
                     </div>
                     <h3 className="font-bold text-lg text-[#1E293B] dark:text-white">Attempt Summary</h3>
                  </div>
                  
                  <div className="flex flex-col gap-4">
                     <div className="flex justify-between items-center bg-gray-50 dark:bg-slate-800/50 p-3 rounded-lg border border-gray-100 dark:border-gray-800">
                        <span className="text-[#64748B] dark:text-gray-400 font-bold text-sm">Questions Attempted</span>
                        <span className="font-extrabold text-[#1E293B] dark:text-gray-200 text-sm bg-white dark:bg-slate-800 px-3 py-1 rounded shadow-sm border border-gray-100 dark:border-gray-700">
                           {totalAttempted} / {totalQuestions}
                        </span>
                     </div>
                     <div className="flex justify-between items-center p-3 rounded-lg">
                        <span className="text-[#64748B] dark:text-gray-400 font-medium text-sm">Questions Skipped</span>
                        <span className="font-bold text-[#1E293B] dark:text-gray-200 text-sm bg-gray-100 dark:bg-slate-800 px-3 py-1 rounded">
                           {res.skipped || 0}
                        </span>
                     </div>
                     <div className="flex justify-between items-center p-3 rounded-lg">
                        <span className="text-[#64748B] dark:text-gray-400 font-medium text-sm">Marked for Review</span>
                        <span className="font-bold text-red-600 dark:text-red-400 text-sm bg-red-50 dark:bg-red-900/20 px-3 py-1 rounded flex items-center gap-1.5">
                           <AlertTriangle className="w-3.5 h-3.5"/> {attempt.markedForReview || 0}
                        </span>
                     </div>
                     <div className="flex justify-between items-center p-3 rounded-lg border-t border-gray-100 dark:border-gray-800 mt-2">
                        <span className="text-[#64748B] dark:text-gray-400 font-medium text-sm flex items-center gap-2">
                           <Award className="w-4 h-4 text-[#3155C6] dark:text-blue-400"/> Projected Accuracy
                        </span>
                        <span className="font-extrabold text-emerald-600 dark:text-emerald-400 text-lg">
                           {res.accuracy}%
                        </span>
                     </div>
                  </div>
               </div>
            </motion.div>
         </div>

         <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10 w-full mb-10">
            {/* Exam Environment */}
            <motion.div variants={boxVariants} className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-[#E2E8F0] dark:border-slate-800 shadow-sm flex flex-col justify-between">
               <div>
                  <div className="flex items-center gap-3 mb-6">
                     <div className="w-10 h-10 rounded-xl bg-orange-50 dark:bg-orange-900/20 flex items-center justify-center text-orange-600 dark:text-orange-400">
                        <Monitor className="w-5 h-5"/>
                     </div>
                     <h3 className="font-bold text-lg text-[#1E293B] dark:text-white">Exam Environment</h3>
                  </div>
                  
                  <div className="space-y-4">
                     <div className="flex justify-between items-center pb-3 border-b border-gray-100 dark:border-gray-800">
                        <span className="text-[#64748B] dark:text-gray-400 font-medium text-sm">Browser</span>
                        <span className="font-bold text-[#1E293B] dark:text-gray-200 text-sm">{env.browser || "Unknown"}</span>
                     </div>
                     <div className="flex justify-between items-center pb-3 border-b border-gray-100 dark:border-gray-800">
                        <span className="text-[#64748B] dark:text-gray-400 font-medium text-sm">Device</span>
                        <span className="font-bold text-[#1E293B] dark:text-gray-200 text-sm">{env.device || "Unknown"}</span>
                     </div>
                     <div className="flex justify-between items-center pb-3 border-b border-gray-100 dark:border-gray-800">
                        <span className="text-[#64748B] dark:text-gray-400 font-medium text-sm">Connection Status</span>
                        <span className="font-bold text-emerald-600 dark:text-emerald-400 text-sm flex items-center gap-1.5">
                           <CheckCircle2 className="w-3.5 h-3.5"/> {env.connectionStatus || "Online"}
                        </span>
                     </div>
                     <div className="flex justify-between items-center pb-3 border-b border-gray-100 dark:border-gray-800">
                        <span className="text-[#64748B] dark:text-gray-400 font-medium text-sm">Last Auto Save</span>
                        <span className="font-bold text-gray-500 dark:text-gray-400 text-sm bg-gray-100 dark:bg-gray-800 px-2 py-0.5 rounded">
                           {attempt.lastAutoSave ? new Intl.DateTimeFormat('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true }).format(new Date(attempt.lastAutoSave)) : "N/A"}
                        </span>
                     </div>
                     <div className="flex justify-between items-center">
                        <span className="text-[#64748B] dark:text-gray-400 font-medium text-sm">Submission ID</span>
                        <span className="font-bold text-[#1E293B] dark:text-gray-200 text-xs tracking-wider font-mono">
                           {attempt.submissionId || "N/A"}
                        </span>
                     </div>
                  </div>
               </div>
            </motion.div>

            {/* Final Action Area */}
            <motion.div variants={boxVariants} className="bg-gradient-to-br from-[#3155C6] to-[#1E3A8A] rounded-3xl p-8 shadow-lg shadow-blue-900/20 flex flex-col justify-center items-center text-center relative overflow-hidden">
               <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2"></div>
               <div className="absolute bottom-0 left-0 w-40 h-40 bg-blue-300/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
               
               <div className="relative z-10 w-full h-full flex flex-col justify-center gap-6">
                  <h3 className="text-white font-extrabold text-2xl tracking-wide">Analysis Complete</h3>
                  <p className="text-blue-100 font-medium text-sm mb-4">Your detailed performance report, score calculations, and conceptual breakdown are ready to view.</p>
                  
                  <button 
                     onClick={() => navigate("/dashboard")}
                     className="w-full bg-white text-[#1E3A8A] font-extrabold text-[15px] py-4 rounded-xl hover:bg-gray-50 transition-all flex items-center justify-center gap-2 shadow-xl hover:shadow-2xl hover:scale-[1.02]"
                  >
                     Return to Dashboard <ArrowRight className="w-5 h-5"/>
                  </button>
               </div>
            </motion.div>
         </div>

      </motion.div>
    </div>
  );
}
