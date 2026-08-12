import React, { useEffect, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { attemptService } from "../../services/attempt.service.js";

export function ExamSubmission({ attemptId: propAttemptId }) {
  const navigate = useNavigate();
  const location = useLocation();
  const attemptId = propAttemptId || location.state?.attemptId;
  const [isSubmitting, setIsSubmitting] = useState(true);

  useEffect(() => {
     // Explicitly exit fullscreen mode only when the exam is completely finished and being submitted
     if (document.fullscreenElement) {
        document.exitFullscreen().catch(err => console.warn(err));
     }

     if (attemptId) {
        attemptService.submitExam(attemptId)
          .then(() => setIsSubmitting(false))
          .catch((err) => {
             console.error("Failed to submit exam", err);
             setIsSubmitting(false);
          });
     } else {
        setIsSubmitting(false);
     }
  }, [attemptId]);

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
             {isSubmitting ? "Submitting Exam..." : "Exam Submitted Successfully"}
          </h1>
          
          <p className="text-[#333] text-[16px] md:text-lg mb-16 font-medium">
             {isSubmitting ? "Please wait while we securely lock your responses and calculate your score." : "Your responses have been securely saved and submitted."}
          </p>
          
          <motion.button 
             whileHover={{ scale: 1.05 }}
             whileTap={{ scale: 0.95 }}
             disabled={isSubmitting}
             onClick={() => navigate(attemptId ? `/exam/results/${attemptId}` : "/dashboard")}
             className={`text-white font-bold py-3 px-12 text-sm uppercase tracking-wider transition-colors ${isSubmitting ? 'bg-gray-400 cursor-not-allowed' : 'bg-[#094f54] hover:bg-[#0e6b72]'}`}
          >
             next
          </motion.button>
       </motion.div>
      
    </div>
  );
}
