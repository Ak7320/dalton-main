import React from "react";
import { motion } from "framer-motion";
import { BookOpen, Calculator, PenTool, LayoutGrid, ArrowRight, PlayCircle, Lock } from "lucide-react";
import { Link } from "react-router-dom";

export function CoursesPage() {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } }
  };

  const courses = [
    {
       id: 1,
       title: "Advanced Algebra Mastery",
       category: "Math",
       description: "Master non-linear equations, complex numbers, and advanced polynomial division.",
       progress: 65,
       totalModules: 12,
       completedModules: 8,
       icon: <Calculator className="w-8 h-8"/>,
       color: "text-blue-600",
       bg: "bg-blue-50",
       accent: "bg-blue-600",
       status: "active"
    },
    {
       id: 2,
       title: "Reading Comprehension Engine",
       category: "Reading & Writing",
       description: "Techniques for high-speed information extraction and logical inference mapping.",
       progress: 30,
       totalModules: 10,
       completedModules: 3,
       icon: <BookOpen className="w-8 h-8"/>,
       color: "text-purple-600",
       bg: "bg-purple-50",
       accent: "bg-purple-600",
       status: "active"
    },
    {
       id: 3,
       title: "Grammar & Syntax Rules",
       category: "Reading & Writing",
       description: "Complete breakdown of standard English conventions, punctuation, and structural logic.",
       progress: 0,
       totalModules: 8,
       completedModules: 0,
       icon: <PenTool className="w-8 h-8"/>,
       color: "text-green-600",
       bg: "bg-green-50",
       accent: "bg-green-600",
       status: "active"
    },
    {
       id: 4,
       title: "Geometry Fundamentals",
       category: "Math",
       description: "Core concepts of geometric proofs, trigonometry limits, and circle theorems.",
       progress: 100,
       totalModules: 6,
       completedModules: 6,
       icon: <LayoutGrid className="w-8 h-8"/>,
       color: "text-orange-600",
       bg: "bg-orange-50",
       accent: "bg-orange-600",
       status: "completed"
    },
    {
       id: 5,
       title: "Advanced Data Analysis",
       category: "Math",
       description: "Probability, statistical modeling, and experimental design interpretation.",
       progress: 0,
       totalModules: 7,
       completedModules: 0,
       icon: <LayoutGrid className="w-8 h-8"/>,
       color: "text-gray-400",
       bg: "bg-gray-100",
       accent: "bg-gray-400",
       status: "locked"
    }
  ];

  return (
    <div className="flex flex-col w-full h-full pb-12 transition-colors duration-300">
      {/* Heavy Header */}
      <div className="w-full bg-white dark:bg-[#0F172A] border-b border-[#E5E5E5] dark:border-gray-800 px-8 lg:px-12 py-10 shrink-0 transition-colors duration-300">
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="max-w-7xl mx-auto flex flex-col gap-2">
             <h1 className="text-3xl lg:text-4xl font-extrabold text-[#1E1E1E] dark:text-white tracking-tight">Course Curriculum</h1>
             <p className="text-[#6B6B6B] dark:text-gray-400 text-lg font-medium max-w-2xl">Structured modules designed to surgically map exactly to the updated Bluebook paradigms. Target specific weaknesses identified in your diagnostic analytics.</p>
          </motion.div>
      </div>

      <div className="px-8 lg:px-12 pt-8 flex-1 max-w-7xl mx-auto w-full">
         
         {/* Filters / Tabs (Visual Only) */}
         <div className="flex gap-4 mb-8">
            <button className="bg-[#3155C6] dark:bg-blue-600 text-white px-6 py-2 rounded font-bold shadow-sm transition-colors">All Courses</button>
            <button className="bg-white dark:bg-[#1E293B] text-[#6B6B6B] dark:text-gray-300 border border-[#E5E5E5] dark:border-gray-700 px-6 py-2 rounded font-bold hover:bg-[#F0F2F5] dark:hover:bg-gray-800 transition-colors">Math Modules</button>
            <button className="bg-white dark:bg-[#1E293B] text-[#6B6B6B] dark:text-gray-300 border border-[#E5E5E5] dark:border-gray-700 px-6 py-2 rounded font-bold hover:bg-[#F0F2F5] dark:hover:bg-gray-800 transition-colors">Reading & Writing</button>
         </div>

         <motion.div 
           variants={containerVariants}
           initial="hidden"
           animate="show"
           className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
         >
            {courses.map((course) => (
               <motion.div 
                 key={course.id} 
                 variants={itemVariants}
                 className={`group flex flex-col bg-white dark:bg-[#0F172A] rounded-2xl border ${course.status === 'locked' ? 'border-[#E5E5E5] dark:border-gray-800 opacity-70' : 'border-[#E5E5E5] dark:border-gray-700'} hover:shadow-xl hover:border-[#3155C6] dark:hover:border-blue-500 transition-all overflow-hidden`}
               >
                  <div className={`h-32 w-full ${course.bg} dark:bg-opacity-10 flex items-center justify-center relative overflow-hidden transition-colors`}>
                     {course.status === 'locked' ? (
                         <div className="absolute inset-0 bg-gray-100/80 dark:bg-gray-900/80 backdrop-blur-[2px] flex items-center justify-center z-10 transition-colors">
                            <Lock className="w-10 h-10 text-gray-500 dark:text-gray-400" />
                         </div>
                     ) : null}
                     <div className={`transform transition-transform duration-500 group-hover:scale-110 ${course.color}`}>
                        {course.icon}
                     </div>
                  </div>
                  
                  <div className="flex flex-col flex-1 p-6 relative">
                     <span className="text-[#6B6B6B] dark:text-gray-400 text-xs font-bold uppercase tracking-widest mb-2">{course.category}</span>
                     <h3 className={`text-xl font-extrabold text-[#1E1E1E] dark:text-white mb-2 leading-tight ${course.status === 'locked' ? 'line-through decoration-gray-300 dark:decoration-gray-600' : ''}`}>
                        {course.title}
                     </h3>
                     <p className="text-[#6B6B6B] dark:text-gray-400 text-[15px] font-medium leading-relaxed mb-6 flex-1">
                        {course.description}
                     </p>

                     {course.status !== 'locked' && (
                        <div className="mt-auto flex flex-col gap-3">
                           <div className="flex justify-between text-sm font-bold">
                              <span className="text-[#1E1E1E] dark:text-white">{course.completedModules} of {course.totalModules} Modules</span>
                              <span className={course.color}>{course.progress}%</span>
                           </div>
                           <div className="w-full bg-[#F0F2F5] dark:bg-gray-800 h-2 rounded-full overflow-hidden transition-colors">
                              <div className={`${course.accent} h-full rounded-full transition-all duration-1000`} style={{ width: `${course.progress}%` }}></div>
                           </div>
                        </div>
                     )}

                     {course.status === 'locked' && (
                        <div className="mt-auto">
                           <button className="w-full bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400 py-3 rounded-lg font-bold flex items-center justify-center gap-2 cursor-not-allowed transition-colors">
                              Module Locked
                           </button>
                        </div>
                     )}
                     
                     {course.status === 'completed' && (
                        <div className="mt-6">
                           <Link to={`/courses/${course.id}`} className="w-full bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 py-3 rounded-lg font-bold flex items-center justify-center gap-2 hover:bg-green-100 dark:hover:bg-green-900/40 transition-colors">
                              Review Course
                           </Link>
                        </div>
                     )}

                     {course.status === 'active' && (
                        <div className="mt-6">
                           <Link to={`/courses/${course.id}`} className="w-full bg-[#3155C6] dark:bg-blue-600 text-white py-3 rounded-lg font-bold flex items-center justify-center gap-2 hover:bg-[#254CCA] dark:hover:bg-blue-700 transition-colors shadow-sm group-hover:shadow-md">
                              {course.progress > 0 ? <><PlayCircle className="w-5 h-5"/> Resume</> : "Start Syllabus"}
                           </Link>
                        </div>
                     )}
                  </div>
               </motion.div>
            ))}
         </motion.div>
      </div>
    </div>
  );
}
