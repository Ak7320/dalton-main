import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Coffee, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";

export function ExamBreak({ onFinishBreak }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [timeLeft, setTimeLeft] = useState(600); // 10 minutes

  useEffect(() => {
    let timer;
    if (timeLeft > 0) {
       timer = setInterval(() => {
         setTimeLeft(prev => prev - 1);
       }, 1000);
    } else {
       if (onFinishBreak) onFinishBreak();
       else navigate("/exam/submit");
    }
    return () => clearInterval(timer);
  }, [timeLeft, navigate, onFinishBreak]);

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const handleContinue = () => {
    if (onFinishBreak) onFinishBreak();
    else navigate("/exam/submit");
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#3155C6] p-6 text-white text-center">
      
      <motion.div 
         initial={{ scale: 0.9, opacity: 0 }}
         animate={{ scale: 1, opacity: 1 }}
         transition={{ type: "spring", stiffness: 200 }}
         className="bg-white text-[#1E1E1E] p-12 max-w-2xl rounded shadow-2xl flex flex-col items-center relative overflow-hidden"
      >
         <div className="absolute top-0 w-full h-8 bg-[#EDF3FC]"></div>
         <Coffee className="w-20 h-20 text-[#254CCA] mb-6 mt-4" />
         
         <h1 className="text-4xl font-extrabold mb-4 font-mono tracking-widest">{formatTime(timeLeft)}</h1>
         <h2 className="text-2xl font-bold uppercase tracking-widest mb-2">Mandatory Break</h2>
         
         <p className="text-[#555] font-medium leading-relaxed mb-8 max-w-md">
            Your testing environment is securely locked. Do not close your browser. You may resume parsing the final completion payload early if desired.
         </p>

         <div className="flex items-center gap-2 bg-[#EDF3FC] text-[#254CCA] px-6 py-2 rounded-full font-bold text-sm mb-10 w-fit">
            <ShieldCheck className="w-5 h-5"/> State Saved Securely
         </div>

         <button 
           onClick={handleContinue}
           className="bg-[#254CCA] text-white px-12 py-4 rounded font-bold uppercase tracking-wide hover:bg-[#1E1E1E] transition-colors w-full"
         >
            Finalize Submission Session
         </button>

      </motion.div>
      
    </div>
  );
}
