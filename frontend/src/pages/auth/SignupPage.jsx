import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signupSchema } from "@/validations/auth.js";
import { Input } from "@/ui/Input.jsx";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Sparkles, ArrowRight, Sun, Moon } from "lucide-react";
import { authService } from "@/services/auth.service.js";
import { useAuth } from "@/context/AuthContext.jsx";

export function SignupPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [successMsg, setSuccessMsg] = useState("");
  const { register, handleSubmit, formState: { errors, isSubmitting }, setError } = useForm({
    resolver: zodResolver(signupSchema),
  });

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

  const onSubmit = async (data) => {
    try {
      const payload = { ...data, role: "student", name: data.fullName };
      await authService.register(payload);
      setSuccessMsg("Account Created Successfully! Redirecting to login...");
      setTimeout(() => navigate("/login"), 2000);
    } catch (error) {
      setError("email", { message: error.message });
    }
  };

  return (
    <div className="flex h-screen w-screen bg-[#FFFFFF] dark:bg-[#0B1120] overflow-hidden font-sans transition-colors duration-300">
      
      {/* Dark Mode Toggle - Top Left */}
      <div className="absolute top-6 left-6 z-50">
        <button 
          onClick={() => setIsDarkMode(!isDarkMode)}
          className="text-[#64748B] dark:text-gray-400 hover:text-[#3155C6] dark:hover:text-[#60A5FA] transition-colors p-2 rounded-full bg-gray-50 dark:bg-gray-800/50 shadow-sm border border-[#E2E8F0] dark:border-gray-700"
        >
          {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
        </button>
      </div>

      {/* Left Pane - Authentication Form */}
      <div className="flex-1 flex flex-col justify-center items-center relative p-6 bg-[#FFFFFF] dark:bg-[#0B1120] overflow-y-auto transition-colors duration-300">
         <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ type: "spring", stiffness: 100, delay: 0.1 }}
            className="w-full max-w-[400px] py-12"
         >
            <div className="lg:hidden flex items-center gap-2 mb-12 text-[#3155C6] dark:text-[#60A5FA]">
               <Sparkles className="w-6 h-6" />
               <Link to="/" className="font-extrabold uppercase tracking-widest text-[#254CCA] dark:text-[#60A5FA]">DALTON PREP</Link>
            </div>

            <div className="mb-10 text-left">
               <h1 className="text-3xl font-extrabold text-[#1E1E1E] dark:text-white mb-2 tracking-tight">Create Profile</h1>
               <p className="text-[#222222] dark:text-gray-400 text-[16px] font-medium">Initialize your predictive analytics dashboard.</p>
            </div>

            {successMsg && (
              <div className="mb-6 bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 p-4 rounded-xl font-bold border border-emerald-100 dark:border-emerald-800/50 text-center text-sm shadow-sm transition-all animate-in fade-in slide-in-from-top-2">
                 {successMsg}
              </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
               <div>
                  <label className="block text-[14px] font-bold text-[#1E1E1E] dark:text-gray-300 mb-1.5 uppercase tracking-wide">Full Name</label>
                  <Input 
                    id="fullName" 
                    placeholder="Legal Name" 
                    {...register("fullName")}
                    error={errors.fullName?.message}
                    className="h-12 bg-[#FFFFFF] dark:bg-[#1E293B] border-[#E2E8F0] dark:border-gray-700 focus-visible:ring-[#3155C6] dark:focus-visible:ring-blue-500 rounded-xl text-[16px] text-[#1E1E1E] dark:text-white shadow-sm transition-all"
                  />
               </div>

               <div>
                  <label className="block text-[14px] font-bold text-[#1E1E1E] dark:text-gray-300 mb-1.5 uppercase tracking-wide">Email Address</label>
                  <Input 
                    id="email" 
                    type="email" 
                    placeholder="student@example.com" 
                    {...register("email")}
                    error={errors.email?.message}
                    className="h-12 bg-[#FFFFFF] dark:bg-[#1E293B] border-[#E2E8F0] dark:border-gray-700 focus-visible:ring-[#3155C6] dark:focus-visible:ring-blue-500 rounded-xl text-[16px] text-[#1E1E1E] dark:text-white shadow-sm transition-all"
                  />
               </div>

               <div>
                  <label className="block text-[14px] font-bold text-[#1E1E1E] dark:text-gray-300 mb-1.5 uppercase tracking-wide">Security Phrase</label>
                  <Input 
                    id="password" 
                    type="password" 
                    placeholder="Create a strong password" 
                    {...register("password")}
                    error={errors.password?.message}
                    className="h-12 bg-[#FFFFFF] dark:bg-[#1E293B] border-[#E2E8F0] dark:border-gray-700 focus-visible:ring-[#3155C6] dark:focus-visible:ring-blue-500 rounded-xl text-[16px] text-[#1E1E1E] dark:text-white shadow-sm transition-all"
                  />
               </div>

               <div>
                  <label className="block text-[14px] font-bold text-[#1E1E1E] dark:text-gray-300 mb-1.5 uppercase tracking-wide">Verify Phrase</label>
                  <Input 
                    id="confirmPassword" 
                    type="password" 
                    placeholder="Confirm your password" 
                    {...register("confirmPassword")}
                    error={errors.confirmPassword?.message}
                    className="h-12 bg-[#FFFFFF] dark:bg-[#1E293B] border-[#E2E8F0] dark:border-gray-700 focus-visible:ring-[#3155C6] dark:focus-visible:ring-blue-500 rounded-xl text-[16px] text-[#1E1E1E] dark:text-white shadow-sm transition-all"
                  />
               </div>

               <button 
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full h-12 mt-6 bg-[#3155C6] dark:bg-blue-600 text-[#FFFFFF] rounded-xl font-bold hover:bg-[#254CCA] dark:hover:bg-blue-700 transition-colors flex items-center justify-center disabled:opacity-70 disabled:cursor-not-allowed group text-[16px] shadow-lg shadow-blue-500/20"
               >
                  {isSubmitting ? "Initializing..." : (
                     <span className="flex items-center gap-2">Create Account <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" /></span>
                  )}
               </button>
            </form>

            <div className="mt-8 text-center text-[#222222] dark:text-gray-400 font-medium text-[16px]">
               Data profile active? <Link to="/login" className="text-[#3155C6] dark:text-blue-400 font-bold hover:underline">Login</Link>
            </div>
         </motion.div>
      </div>

      {/* Right Pane - Strict Blue Branding */}
      <div className="hidden lg:flex w-[45%] bg-[#3155C6] dark:bg-[#1E3A8A] relative flex-col justify-between p-12 text-[#FFFFFF] overflow-hidden transition-colors duration-300">
         <div className="absolute top-0 right-0 w-full h-full bg-[#254CCA] dark:bg-[#1E40AF] opacity-50 rounded-bl-[200px] transition-colors duration-300"></div>

         {/* Decorative Glow elements */}
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-300/20 dark:bg-blue-500/10 rounded-full blur-[80px]"></div>

         <div className="relative z-10 flex items-center justify-end gap-2 text-right">
            <Link to="/" className="font-extrabold uppercase tracking-widest text-[#FFFFFF] text-xl">DALTON PREP</Link>
         </div>

         <motion.div 
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ delay: 0.2 }}
           className="relative z-10 max-w-md self-end text-right mt-auto"
         >
            <h2 className="text-4xl font-extrabold leading-snug mb-4 text-white">
               Secure your diagnostic advantage.
            </h2>
            <p className="text-[#EDF3FC] dark:text-blue-100/80 text-[16px] font-medium leading-relaxed">
               Construct an algorithmic profile referencing precise structural SAT constraints mapped directly into Dalton's 1:1 pixel perfect Bluebook simulation engine.
            </p>
         </motion.div>
      </div>

    </div>
  );
}
