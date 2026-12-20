import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, BookOpen, Brain, LineChart, Target, ShieldCheck, PlayCircle, Star, PenTool, CheckCircle, Smartphone, Moon, Sun } from "lucide-react";

export function LandingPage() {
  // Initialize dark mode from localStorage or exactly as false
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const saved = localStorage.getItem("theme");
    return saved === "dark" || (!saved && window.matchMedia("(prefers-color-scheme: dark)").matches);
  });

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [isDarkMode]);

  const containerVariants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.15 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } }
  };

  return (
    <div className="flex flex-col min-h-[100vh] w-full bg-[#FFFFFF] dark:bg-[#0B1120] text-[#1E293B] dark:text-white overflow-x-hidden font-sans transition-colors duration-300">
      
      {/* Navigation */}
      <motion.header 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 100 }}
        className="fixed top-0 left-0 w-full h-[76px] flex items-center justify-between px-6 md:px-12 z-50 bg-[#FFFFFF]/90 dark:bg-[#0B1120]/90 backdrop-blur-md shadow-sm border-b border-gray-100 dark:border-gray-800 transition-colors duration-300"
      >
         <div className="flex items-center gap-3">
            <div className="flex h-14 w-[4.25rem] items-center justify-center overflow-hidden rounded-md bg-[#E8E5E2]">
               <img src="/dalton-prep-logo.jpeg" alt="Dalton Prep logo" className="h-[5.5rem] w-auto max-w-none" />
            </div>
            <span className="font-extrabold text-[#1E293B] dark:text-white uppercase tracking-widest text-xl">
               DALTON PREP<span className="text-[#3155C6] dark:text-[#60A5FA]">.</span>
            </span>
         </div>
         <div className="flex items-center gap-6 md:gap-8">
            <button 
              onClick={() => setIsDarkMode(!isDarkMode)} 
              className="text-[#64748B] dark:text-gray-400 hover:text-[#3155C6] dark:hover:text-[#60A5FA] transition-colors p-2 rounded-full bg-gray-50 dark:bg-gray-800/50"
            >
              {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <Link to="/login" className="text-[#64748B] dark:text-gray-300 font-bold hover:text-[#3155C6] dark:hover:text-[#60A5FA] transition-colors">Login</Link>
            <Link to="/signup" className="hidden md:flex bg-[#3155C6] text-white px-7 py-2.5 rounded-full font-bold shadow hover:bg-[#254CCA] dark:hover:bg-[#1d4ed8] hover:scale-105 transition-all">
               Get Started
            </Link>
         </div>
      </motion.header>

      <main className="flex-1 w-full pt-[76px]">
         
         {/* Hero Section */}
         <section className="relative w-full max-w-7xl mx-auto px-6 md:px-12 py-20 lg:py-32 flex flex-col lg:flex-row items-center gap-16">
            {/* Background Glows for Dark Mode */}
            <div className="hidden dark:block absolute top-10 left-10 w-96 h-96 bg-blue-600/10 rounded-full blur-[100px] -z-10 pointer-events-none"></div>

            <motion.div 
              variants={containerVariants}
              initial="hidden"
              animate="show"
              className="w-full lg:w-1/2 flex flex-col gap-6 relative z-10"
            >
               
               <motion.h1 variants={itemVariants} className="text-5xl lg:text-7xl font-extrabold leading-[1.1] tracking-tight text-[#1E293B] dark:text-white">
                  Engineering your <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#3155C6] to-[#60A5FA] dark:from-[#3b82f6] dark:to-[#93c5fd]">perfect score.</span>
               </motion.h1>
               
               <motion.p variants={itemVariants} className="text-[17px] text-[#64748B] dark:text-gray-400 max-w-lg leading-relaxed font-medium">
                  Dalton Prep maps your exact weaknesses using deep diagnostic tracking. Experience a pixel-perfect digital SAT simulator driving top-tier admissions.
               </motion.p>
               
               <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 mt-6">
                  <Link to="/signup" className="flex items-center justify-center gap-2 bg-[#3155C6] dark:bg-blue-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-[#254CCA] dark:hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-500/30 transition-all w-full sm:w-auto">
                     Start Prepping Free <ArrowRight className="w-5 h-5" />
                  </Link>
                  <Link to="/login" className="flex items-center justify-center gap-2 bg-white dark:bg-[#1E293B] text-[#1E293B] dark:text-white border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 px-8 py-4 rounded-xl font-bold transition-all w-full sm:w-auto shadow-sm dark:shadow-none">
                     <PlayCircle className="w-5 h-5 text-[#3155C6] dark:text-[#60A5FA]" /> View Demo
                  </Link>
               </motion.div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="w-full lg:w-1/2 relative z-10 flex flex-col gap-6"
            >
               {/* About Us Card */}
               <div className="relative rounded-2xl bg-white dark:bg-[#1E293B] border border-gray-100 dark:border-gray-800 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.1)] dark:shadow-[0_20px_50px_-12px_rgba(0,0,0,0.5)] p-8 overflow-hidden group transition-colors">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 dark:bg-blue-900/20 rounded-full blur-3xl -z-10 translate-x-1/2 -translate-y-1/2"></div>
                  
                  <div className="flex items-center gap-3 mb-4">
                     <div className="w-10 h-10 rounded-full bg-[#EFF6FF] dark:bg-blue-900/40 text-[#3155C6] dark:text-blue-400 flex items-center justify-center">
                        <Star className="w-5 h-5 fill-current" />
                     </div>
                     <h3 className="text-xl font-black text-[#1E293B] dark:text-white">About Dalton Prep</h3>
                  </div>
                  
                  <p className="text-[#64748B] dark:text-gray-400 text-[15px] leading-relaxed font-medium mb-8 pr-4">
                     Founded by elite college admissions experts, we bridge the gap between ambition and acceptance. Our deeply analytical engine replaces traditional tutoring with precise, algorithmic growth.
                  </p>
                  
                  <div className="grid grid-cols-2 gap-4">
                     <div className="bg-[#F8FAFC] dark:bg-gray-800/50 rounded-xl p-5 border border-gray-50 dark:border-gray-700 flex flex-col items-center justify-center text-center group-hover:border-blue-100 dark:group-hover:border-blue-800 transition-colors">
                        <div className="text-3xl font-black text-[#3155C6] dark:text-blue-400 tracking-tight">98%</div>
                        <div className="text-[11px] font-bold text-[#64748B] dark:text-gray-500 uppercase tracking-wider mt-2">Target Score Rate</div>
                     </div>
                     <div className="bg-[#F8FAFC] dark:bg-gray-800/50 rounded-xl p-5 border border-gray-50 dark:border-gray-700 flex flex-col items-center justify-center text-center group-hover:border-blue-100 dark:group-hover:border-blue-800 transition-colors">
                        <div className="text-3xl font-black text-[#3155C6] dark:text-blue-400 tracking-tight">150+</div>
                        <div className="text-[11px] font-bold text-[#64748B] dark:text-gray-500 uppercase tracking-wider mt-2">Ivy League Admits</div>
                     </div>
                  </div>
               </div>

               {/* Trusted By Top Companies Card */}
               <div className="relative rounded-2xl bg-gradient-to-br from-[#3155C6] to-[#1E3A8A] dark:from-blue-800 dark:to-gray-900 shadow-[0_20px_50px_-12px_rgba(49,85,198,0.3)] dark:shadow-none p-8 overflow-hidden transition-colors">
                  <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay"></div>
                  <p className="text-xs font-bold uppercase tracking-widest text-[#EFF6FF] dark:text-blue-200 mb-6 opacity-90 text-center relative z-10">
                     Our Students Are Recruited By Top Institutions
                  </p>
                  <div className="grid grid-cols-3 gap-6 items-center text-center text-white/80 dark:text-gray-300 relative z-10">
                     <div className="font-serif text-[22px] font-bold hover:text-white transition-colors cursor-default">Harvard</div>
                     <div className="font-sans text-xl font-extrabold tracking-tight hover:text-white transition-colors cursor-default">Stanford</div>
                     <div className="font-serif text-[24px] italic font-bold hover:text-white transition-colors cursor-default">Yale</div>
                     <div className="font-sans text-2xl font-black tracking-widest hover:text-white transition-colors cursor-default">MIT</div>
                     <div className="font-serif text-lg font-bold hover:text-white transition-colors cursor-default">Princeton</div>
                     <div className="font-sans text-lg font-bold uppercase tracking-widest hover:text-white transition-colors cursor-default">UPenn</div>
                  </div>
               </div>
            </motion.div>
         </section>

         {/* What We Offer Section */}
         <section className="w-full bg-[#F8FAFC] dark:bg-[#0F172A] py-24 border-y border-gray-100 dark:border-gray-800 transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col items-center text-center gap-16 relative">
               
               <div className="hidden dark:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[500px] bg-blue-900/5 rounded-full blur-[120px] pointer-events-none -z-10"></div>

               <motion.div 
                 initial={{ opacity: 0, y: 20 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true }}
                 className="max-w-2xl"
               >
                  <span className="text-[#3155C6] dark:text-[#60A5FA] font-extrabold uppercase tracking-widest text-sm mb-3 block">What We Offer</span>
                  <h2 className="text-4xl md:text-5xl font-extrabold text-[#1E293B] dark:text-white mb-6 tracking-tight">Everything you need to conquer your exams.</h2>
                  <p className="text-[#64748B] dark:text-gray-400 text-[17px] leading-relaxed font-medium">We enforce structural cognitive pattern tracking matching exact algorithmic bounds established natively by test administrators.</p>
               </motion.div>

               <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
                  {[
                    { icon: <BookOpen className="w-8 h-8"/>, title: "Pixel-Perfect Simulator", desc: "Train directly in a 1:1 responsive layout replicating strict production constraints of the official testing app." },
                    { icon: <Brain className="w-8 h-8"/>, title: "Adaptive Difficulty Loop", desc: "Our engine automatically escalates difficulty, mirroring the adaptive logic employed in the real Digital SAT." },
                    { icon: <LineChart className="w-8 h-8"/>, title: "Deep Latent Analysis", desc: "Identify foundational conceptual flaws in geometry and reading comprehension immediately with granular reporting." }
                  ].map((feature, i) => (
                     <motion.div 
                       key={i}
                       initial={{ opacity: 0, y: 20 }}
                       whileInView={{ opacity: 1, y: 0 }}
                       viewport={{ once: true }}
                       transition={{ delay: i * 0.1 }}
                       whileHover={{ y: -8 }}
                       className="bg-white dark:bg-[#1E293B] p-10 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 text-left hover:border-[#3155C6]/30 dark:hover:border-blue-500/50 hover:shadow-xl hover:shadow-blue-500/5 dark:hover:shadow-blue-500/10 transition-all cursor-default relative overflow-hidden group"
                     >
                        <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 dark:bg-blue-900/10 rounded-tr-2xl rounded-bl-[100px] -z-10 group-hover:scale-110 transition-transform"></div>
                        <div className="w-16 h-16 bg-[#EFF6FF] dark:bg-blue-900/40 text-[#3155C6] dark:text-blue-400 rounded-2xl flex items-center justify-center mb-8">
                           {feature.icon}
                        </div>
                        <h3 className="text-xl font-extrabold text-[#1E293B] dark:text-white mb-3">{feature.title}</h3>
                        <p className="text-[#64748B] dark:text-gray-400 text-[16px] leading-relaxed font-medium">{feature.desc}</p>
                     </motion.div>
                  ))}
               </div>
            </div>
         </section>

         {/* How It Works Section */}
         <section className="w-full bg-white dark:bg-[#0B1120] py-24 transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col items-center text-center gap-16">
               <motion.div 
                 initial={{ opacity: 0, y: 20 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true }}
                 className="max-w-2xl"
               >
                  <span className="text-[#3155C6] dark:text-[#60A5FA] font-extrabold uppercase tracking-widest text-sm mb-3 block">How It Works</span>
                  <h2 className="text-4xl md:text-5xl font-extrabold text-[#1E293B] dark:text-white mb-6 tracking-tight">Four simple steps to mastery.</h2>
                  <p className="text-[#64748B] dark:text-gray-400 text-[17px] leading-relaxed font-medium">Follow our proven framework to bridge the gap between your current score and your target college requirements.</p>
               </motion.div>

               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full relative">
                  {/* Background connecting line (visible on lg screens) */}
                  <div className="hidden lg:block absolute top-[50px] left-[10%] right-[10%] h-[2px] bg-gray-100 dark:bg-gray-800 -z-10"></div>
                  
                  {[
                    { num: "01", icon: <PenTool className="w-6 h-6"/>, title: "Take Diagnostic", desc: "Complete a full-length baseline assessment to map your current aptitude." },
                    { num: "02", icon: <Star className="w-6 h-6"/>, title: "Review Insights", desc: "Analyze our deep-dive metrics to see exactly where you are losing points." },
                    { num: "03", icon: <Smartphone className="w-6 h-6"/>, title: "Practice Modules", desc: "Engage with targeted, adaptive drills designed for your specific weak spots." },
                    { num: "04", icon: <CheckCircle className="w-6 h-6"/>, title: "Achieve Target", desc: "Walk into test day with absolute confidence and a proven track record." }
                  ].map((step, i) => (
                     <motion.div 
                       key={i}
                       initial={{ opacity: 0, y: 20 }}
                       whileInView={{ opacity: 1, y: 0 }}
                       viewport={{ once: true }}
                       transition={{ delay: i * 0.15 }}
                       className="flex flex-col items-center bg-transparent"
                     >
                        <div className="w-24 h-24 bg-white dark:bg-[#1E293B] border-4 border-[#EFF6FF] dark:border-[#0B1120] rounded-full flex flex-col items-center justify-center mb-6 shadow-sm relative group transition-colors">
                           <div className="absolute inset-2 bg-[#F8FAFC] dark:bg-[#0F172A] rounded-full flex items-center justify-center text-[#3155C6] dark:text-[#60A5FA] group-hover:bg-[#3155C6] group-hover:text-white dark:group-hover:bg-blue-600 dark:group-hover:text-white transition-colors">
                              {step.icon}
                           </div>
                        </div>
                        <div className="text-sm font-extrabold text-[#3155C6] dark:text-[#60A5FA] mb-2">{step.num}</div>
                        <h3 className="text-lg font-bold text-[#1E293B] dark:text-white mb-3">{step.title}</h3>
                        <p className="text-[#64748B] dark:text-gray-400 text-[15px] leading-relaxed font-medium px-4">{step.desc}</p>
                     </motion.div>
                  ))}
               </div>
            </div>
         </section>

         {/* Footer with Copyright */}
         <footer className="w-full bg-[#0F172A] text-white pt-16 pb-8 border-t border-[#1E293B] dark:border-black transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-start gap-12 mb-12">
               <div className="flex flex-col gap-4 max-w-sm">
                  <div className="font-extrabold text-white uppercase tracking-widest text-2xl">
                     DALTON PREP<span className="text-[#3155C6] dark:text-blue-500">.</span>
                  </div>
                  <p className="text-gray-400 text-sm leading-relaxed font-medium">
                     The premier digital assessment engine engineered to push student boundaries and maximize college admissions potential.
                  </p>
               </div>
               
               <div className="grid grid-cols-2 md:grid-cols-3 gap-12">
                  <div className="flex flex-col gap-3">
                     <span className="font-bold text-gray-200 mb-2 uppercase text-sm tracking-wider">Platform</span>
                     <Link to="#" className="text-gray-400 hover:text-white transition-colors text-sm font-medium">SAT Simulator</Link>
                     <Link to="#" className="text-gray-400 hover:text-white transition-colors text-sm font-medium">AP Portal</Link>
                     <Link to="#" className="text-gray-400 hover:text-white transition-colors text-sm font-medium">Question Bank</Link>
                  </div>
                  <div className="flex flex-col gap-3">
                     <span className="font-bold text-gray-200 mb-2 uppercase text-sm tracking-wider">Company</span>
                     <Link to="#" className="text-gray-400 hover:text-white transition-colors text-sm font-medium">About Us</Link>
                     <Link to="#" className="text-gray-400 hover:text-white transition-colors text-sm font-medium">Careers</Link>
                     <Link to="#" className="text-gray-400 hover:text-white transition-colors text-sm font-medium">Contact</Link>
                  </div>
                  <div className="flex flex-col gap-3">
                     <span className="font-bold text-gray-200 mb-2 uppercase text-sm tracking-wider">Legal</span>
                     <Link to="#" className="text-gray-400 hover:text-white transition-colors text-sm font-medium">Privacy Policy</Link>
                     <Link to="#" className="text-gray-400 hover:text-white transition-colors text-sm font-medium">Terms of Service</Link>
                  </div>
               </div>
            </div>
            
            <div className="max-w-7xl mx-auto px-6 md:px-12 border-t border-gray-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
               <p className="text-gray-500 text-sm font-medium">
                  &copy; {new Date().getFullYear()} Dalton Prep Inc. All rights reserved.
               </p>
               <div className="flex gap-6">
                  <a href="#" className="text-gray-500 hover:text-white transition-colors text-sm font-medium">Twitter</a>
                  <a href="#" className="text-gray-500 hover:text-white transition-colors text-sm font-medium">LinkedIn</a>
                  <a href="#" className="text-gray-500 hover:text-white transition-colors text-sm font-medium">Instagram</a>
               </div>
            </div>
         </footer>

      </main>
    </div>
  );
}
