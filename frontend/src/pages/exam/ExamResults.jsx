import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export function ExamResults() {
  const navigate = useNavigate();

  const containerVariants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const boxVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring" } }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh)] w-full bg-[#FFFFFF] fixed inset-0 z-50 overflow-y-auto pt-24 pb-12 px-6">
      
      {/* Top Bar for Context */}
      <div className="absolute top-0 left-0 w-full h-[72px] bg-[#EDF3FC] px-6 flex justify-between items-center text-[#1E1E1E] z-10 shrink-0 border-b border-[#E5E5E5]">
        <h1 className="text-xl font-bold uppercase tracking-widest text-[#254CCA]">DALTON PREP</h1>
        <div className="flex gap-3">
           <div className="w-10 h-10 rounded-full bg-[#3155C6]"></div>
           <div className="w-10 h-10 rounded-full bg-[#3155C6]"></div>
        </div>
      </div>

      {/* Main Container mirroring 'Exam Summary' Image 5 */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="w-full max-w-[900px] bg-white p-8 md:p-12 shadow-2xl border-2 border-[#EDF3FC] flex flex-col relative"
      >
         <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            {/* Exam Details */}
            <motion.div variants={boxVariants} className="bg-[#EDF3FC] border border-[#254CCA]/20 p-6 flex flex-col items-center text-center rounded-sm text-[#1E1E1E]">
               <h3 className="font-medium mb-4 text-[16px]">Exam Details</h3>
               <div className="space-y-3 text-[14px]">
                  <p>Exam Type : Full-Length Digital SAT</p>
                  <p>Date : 15 July 2026</p>
                  <p>Started At : 09:00 AM</p>
                  <p>Submitted At : 11:12 AM</p>
                  <p>Total Time Taken : 2 hr 12 min</p>
               </div>
            </motion.div>

            {/* Attempt Summary */}
            <motion.div variants={boxVariants} className="bg-[#EDF3FC] border border-[#254CCA]/20 p-6 flex flex-col items-center text-center rounded-sm text-[#1E1E1E]">
               <h3 className="font-medium mb-4 text-[16px]">Attempt Summary</h3>
               <div className="space-y-3 text-[14px]">
                  <p>Questions Attempted : 98 / 98</p>
                  <p>Questions Skipped : 0</p>
                  <p>Questions Marked for Review : 6</p>
                  <p>Answers Changed : 18</p>
               </div>
            </motion.div>
         </div>

         {/* Section Summary */}
         <motion.div variants={boxVariants} className="bg-[#EDF3FC] p-6 flex flex-col items-center rounded-sm text-[#1E1E1E] mb-8 border border-[#254CCA]/20">
            <h3 className="font-medium mb-8 text-[16px]">Section Summary</h3>
            <div className="w-full flex flex-col md:flex-row justify-around items-center text-center gap-8 md:gap-0">
               <div className="space-y-4 text-[14px]">
                  <p>Reading & Writing</p>
                  <p>Questions : 54</p>
                  <p>Time Spent : 62 min</p>
                  <p>Status : Completed</p>
               </div>
               <div className="space-y-4 text-[14px]">
                  <p>Math</p>
                  <p>Questions : 44</p>
                  <p>Time Spent : 70 min</p>
                  <p>Status : Completed</p>
               </div>
            </div>
         </motion.div>

         <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Exam Environment */}
            <motion.div variants={boxVariants} className="bg-[#EDF3FC] p-6 flex flex-col items-center text-center rounded-sm text-[#1E1E1E] border border-[#254CCA]/20">
               <h3 className="font-medium mb-4 text-[16px]">Exam Environment</h3>
               <div className="space-y-3 text-[14px] mb-2">
                  <p>Browser : Chrome 139</p>
                  <p>Device : Windows Laptop</p>
                  <p>Connection Status : Stable</p>
                  <p>Last Auto Save : 11:11:48 AM</p>
                  <p>Submission ID : DP-2026-00048721</p>
               </div>
            </motion.div>

            {/* Next Button Anchor */}
            <div className="flex items-end justify-center pb-6">
               <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => navigate("/dashboard")}
                  className="bg-[#3155C6] text-white font-medium text-[20px] py-2 w-48 rounded-sm hover:bg-[#254CCA] transition-colors"
               >
                  next
               </motion.button>
            </div>
         </div>

      </motion.div>
    </div>
  );
}
