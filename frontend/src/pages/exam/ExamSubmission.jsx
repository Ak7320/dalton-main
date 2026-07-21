import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export function ExamSubmission() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh)] w-full bg-[#115E59] fixed inset-0 z-50">
      
      {/* Top Bar for Context */}
      <div className="absolute top-0 left-0 w-full p-6 flex justify-between items-center text-white">
        <h1 className="text-xl font-bold uppercase tracking-widest text-[#dbeff0]">DALTON PREP</h1>
        <div className="flex gap-2">
           <div className="w-8 h-8 rounded-full bg-[#35878d]"></div>
           <div className="w-8 h-8 rounded-full bg-[#35878d]"></div>
        </div>
      </div>

      {/* Main Submission Card matching Image 3 precisely */}
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
        className="w-full max-w-[600px] bg-white p-12 py-20 rounded-sm shadow-2xl flex flex-col items-center text-center relative"
      >
         <h1 className="text-3xl md:text-4xl font-bold text-[#094f54] mb-4">
            Exam Submitted Successfully
         </h1>
         
         <p className="text-[#333] text-[16px] md:text-lg mb-16 font-medium">
            Your responses have been securely saved and submitted.
         </p>
         
         <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate("/exam/results/1")}
            className="bg-[#094f54] text-white font-bold py-3 px-12 text-sm uppercase tracking-wider hover:bg-[#0e6b72] transition-colors"
         >
            next
         </motion.button>
      </motion.div>
      
    </div>
  );
}
