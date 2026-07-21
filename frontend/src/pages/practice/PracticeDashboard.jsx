import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { BookOpen, PenTool, FileText, Compass } from "lucide-react";

export function PracticeDashboard() {
  const options = [
    { label: "Full-Length Test", desc: "Simulate the Bluebook environment", path: "/exam/instructions/mock1", icon: <BookOpen className="w-8 h-8"/>, color: "text-blue-600", bg: "bg-blue-50" },
    { label: "Multiple Choice", desc: "Adaptive MCQ trainer", path: "/practice/adaptive", icon: <PenTool className="w-8 h-8"/>, color: "text-purple-600", bg: "bg-purple-50" },
    { label: "Free Response", desc: "FRQ formatting & logic builder", path: "/exam/frq/practice", icon: <FileText className="w-8 h-8"/>, color: "text-green-600", bg: "bg-green-50" },
    { label: "Custom Practice", desc: "Target explicit weak points", path: "/practice/bank", icon: <Compass className="w-8 h-8"/>, color: "text-orange-600", bg: "bg-orange-50" }
  ];

  return (
    <div className="flex flex-col items-center py-20 px-8 w-full min-h-full bg-white relative">
      
      {/* Soft Background Accents */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#EDF3FC] rounded-full blur-3xl opacity-60 pointer-events-none -translate-y-1/2 translate-x-1/4"></div>

      <motion.div 
         initial={{ opacity: 0, y: 20 }}
         animate={{ opacity: 1, y: 0 }}
         className="relative z-10 flex flex-col items-center text-center w-full max-w-4xl"
      >
         <h1 className="text-4xl md:text-5xl font-extrabold text-[#1E1E1E] mb-4 tracking-tight">
            What would you like to practice today?
         </h1>
         <p className="text-[#6B6B6B] text-lg font-medium max-w-xl mb-16">
            Select an operational mode. All data generated here is actively synced to your global predictive tracking models.
         </p>

         <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
            {options.map((opt, idx) => (
               <motion.div 
                 key={opt.label}
                 initial={{ opacity: 0, y: 20 }}
                 animate={{ opacity: 1, y: 0 }}
                 transition={{ delay: idx * 0.1 }}
                 whileHover={{ y: -5 }}
               >
                 <Link 
                   to={opt.path}
                   className="flex items-start gap-6 p-8 rounded-2xl border-2 border-[#E5E5E5] hover:border-[#3155C6] bg-white shadow-sm hover:shadow-xl transition-all h-full group text-left"
                 >
                    <div className={`${opt.bg} ${opt.color} p-4 rounded-xl shrink-0 group-hover:scale-110 transition-transform`}>
                       {opt.icon}
                    </div>
                    <div>
                       <h3 className="text-2xl font-extrabold text-[#1E1E1E] mb-2 group-hover:text-[#3155C6] transition-colors">{opt.label}</h3>
                       <p className="text-[#6B6B6B] font-medium leading-relaxed">{opt.desc}</p>
                    </div>
                 </Link>
               </motion.div>
            ))}
         </div>
      </motion.div>

    </div>
  );
}
