import React from "react";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { ShieldAlert, Clock, BookOpen, AlertCircle } from "lucide-react";
import { motion } from "framer-motion";
import { attemptService } from "../../services/attempt.service.js";

export function ExamInstructions() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const examType = searchParams.get("type") || "sat";

  const handleStart = async () => {
    try {
      // Dynamically determine Browser
      let browserInfo = "Unknown";
      if (navigator.userAgent.indexOf("Chrome") !== -1) browserInfo = "Chrome";
      else if (navigator.userAgent.indexOf("Safari") !== -1) browserInfo = "Safari";
      else if (navigator.userAgent.indexOf("Firefox") !== -1) browserInfo = "Firefox";
      else if (navigator.userAgent.indexOf("Edge") !== -1) browserInfo = "Edge";
      
      // Dynamically determine Device
      const deviceInfo = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) ? 'Mobile' : 'Desktop';

      const { attempt } = await attemptService.startExam({ 
          examId: id, 
          browser: browserInfo, 
          device: deviceInfo, 
          connectionStatus: navigator.onLine ? "Online" : "Offline" 
      });
      
      const attemptId = attempt._id;
      
      if (examType.toLowerCase() === "ap") {
         navigate(`/exam/mcq/${attemptId}`);
      } else if (examType.toLowerCase() === "act") {
         navigate(`/act/engine/${attemptId}`);
      } else {
         navigate(`/exam/engine/${attemptId}`);
      }
    } catch (error) {
      console.error("Failed to start exam:", error);
      alert("Error starting exam. Please try again.");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#F8FAFC] p-6 relative overflow-hidden">
      <div className="absolute top-0 w-full h-[300px] bg-[#3155C6] z-0"></div>

      <motion.div 
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 100 }}
        className="relative z-10 w-full max-w-4xl bg-white rounded-3xl shadow-2xl border border-[#E2E8F0] flex flex-col max-h-[92vh] overflow-hidden"
      >
        <div className="bg-[#1E293B] text-white p-8 sm:p-10 text-center flex flex-col items-center relative shrink-0 overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
            <ShieldAlert className="w-12 h-12 mb-3 text-[#3155C6]" />
            <h1 className="text-2xl sm:text-3xl font-bold uppercase tracking-widest">{examType.toUpperCase()} Examination Rules</h1>
            <p className="mt-2 text-gray-400 font-medium max-w-lg text-sm sm:text-base">Please read all structural constraints before proceeding to ensure a secure testing environment.</p>
        </div>

        <div className="p-8 sm:p-10 space-y-8 flex-1 overflow-y-auto">
            <div className="flex items-start gap-4">
               <div className="bg-[#EFF6FF] p-3 rounded-lg shrink-0">
                  <Clock className="w-6 h-6 text-[#3155C6]" />
               </div>
               <div>
                  <h3 className="text-xl font-bold text-[#1E293B]">Timing Regulations</h3>
                  <p className="text-[#64748B] mt-1 leading-relaxed">The active section interfaces are strictly timed. The timer cannot be paused manually. Break blocks occur strictly according to the designated testing sequence.</p>
               </div>
            </div>

            <div className="flex items-start gap-4">
               <div className="bg-[#EFF6FF] p-3 rounded-lg shrink-0">
                  <BookOpen className="w-6 h-6 text-[#3155C6]" />
               </div>
               <div>
                  <h3 className="text-xl font-bold text-[#1E293B]">Testing Sequence</h3>
                  <p className="text-[#64748B] mt-1 leading-relaxed">
                     {examType.toLowerCase() === 'ap' 
                        ? "1. Multiple Choice (MCQ) Interface.\n2. Free Response (FRQ) Interface.\n3. Mandatory Rest Period.\n4. Final Submission." 
                        : "1. Reading & Writing Module 1 & 2.\n2. Math Module 1 & 2.\n3. Break Periods in between."}
                  </p>
               </div>
            </div>

            <div className="flex items-start gap-4 p-5 rounded-2xl border border-red-200 bg-red-50 mt-4">
               <AlertCircle className="w-6 h-6 text-red-500 shrink-0 mt-0.5" />
               <div>
                  <h3 className="text-lg font-bold text-red-900">Academic Integrity Required</h3>
                  <p className="text-red-700 mt-1">By proceeding, you agree that you will not copy, paste, or interact with external resources. High-fidelity browser tracking is active.</p>
               </div>
            </div>
        </div>
        
        {/* Fixed Bottom Action Bar */}
        <div className="p-6 px-10 bg-white border-t border-gray-100 shrink-0 flex justify-end gap-4 shadow-[0_-4px_10px_rgba(0,0,0,0.02)] relative z-20">
           <button onClick={() => navigate(-1)} className="text-[#64748B] font-bold px-8 py-4 hover:bg-gray-50 rounded-xl transition-colors">
              Go Back
           </button>
           <button 
              onClick={handleStart}
              className="bg-[#3155C6] text-white font-bold text-lg px-12 py-4 rounded-xl shadow-lg shadow-blue-500/20 hover:bg-[#254CCA] transition-all hover:scale-[1.02]"
           >
              I Agree, Start Exam
           </button>
        </div>
      </motion.div>
    </div>
  );
}
