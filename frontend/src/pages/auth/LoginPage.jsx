import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema } from "@/validations/auth.js";
import { Input } from "@/ui/Input.jsx";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Sparkles, ArrowRight, Sun, Moon } from "lucide-react";
import { authService } from "@/services/auth.service.js";
import { useAuth } from "@/context/AuthContext.jsx";
import { useGoogleLogin } from '@react-oauth/google';

export function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const { register, handleSubmit, formState: { errors, isSubmitting }, setError } = useForm({
    resolver: zodResolver(loginSchema),
  });

  const googleLoginFlow = useGoogleLogin({
    flow: 'auth-code',
    onSuccess: async (codeResponse) => {
      try {
        const user = await authService.googleLogin({ code: codeResponse.code });
        login(user);
        navigate(user?.isAdmin ? "/admin" : "/dashboard");
      } catch (error) {
        setError("email", { message: "Google SSO failed." });
      }
    },
    onError: errorResponse => console.log(errorResponse),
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
      const user = await authService.login(data);
      login(user);
      if (user?.isAdmin) {
        navigate("/admin");
      } else {
        navigate("/dashboard");
      }
    } catch (error) {
      setError("email", { message: error.message });
      setError("password", { message: error.message });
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

      {/* Left Pane - Auth Interface */}
      <div className="flex-1 flex flex-col justify-center items-center relative p-6 bg-[#FFFFFF] dark:bg-[#0B1120] transition-colors duration-300">
         <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ type: "spring", stiffness: 100, delay: 0.1 }}
            className="w-full max-w-[400px]"
         >
            <div className="lg:hidden flex items-center gap-2 mb-12 text-[#3155C6] dark:text-[#60A5FA]">
               <Sparkles className="w-6 h-6" />
               <Link to="/" className="font-extrabold uppercase tracking-widest text-[#254CCA] dark:text-[#60A5FA]">DALTON PREP</Link>
            </div>

            <div className="mb-10 text-left">
               <h1 className="text-3xl font-extrabold text-[#1E1E1E] dark:text-white mb-2 tracking-tight">Login</h1>
               <p className="text-[#222222] dark:text-gray-400 text-[16px] font-medium">Access your personalized dashboard.</p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
               <div>
                  <label className="block text-[14px] font-bold text-[#1E1E1E] dark:text-gray-300 mb-1.5 uppercase tracking-wide">Email Target</label>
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
                  <div className="flex items-center justify-between mb-1.5">
                     <label className="block text-[14px] font-bold text-[#1E1E1E] dark:text-gray-300 uppercase tracking-wide">Password Token</label>
                     <Link to="/forgot-password" className="text-[14px] font-bold text-[#3155C6] dark:text-blue-400 hover:underline">Reset?</Link>
                  </div>
                  <Input 
                    id="password" 
                    type="password" 
                    placeholder="••••••••" 
                    {...register("password")}
                    error={errors.password?.message}
                    className="h-12 bg-[#FFFFFF] dark:bg-[#1E293B] border-[#E2E8F0] dark:border-gray-700 focus-visible:ring-[#3155C6] dark:focus-visible:ring-blue-500 rounded-xl text-[16px] text-[#1E1E1E] dark:text-white shadow-sm transition-all"
                  />
               </div>

               <button 
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full h-12 mt-6 bg-[#3155C6] dark:bg-blue-600 text-white rounded-xl font-bold hover:bg-[#254CCA] dark:hover:bg-blue-700 transition-colors flex items-center justify-center disabled:opacity-70 disabled:cursor-not-allowed group text-[16px] shadow-lg shadow-blue-500/20"
               >
                  {isSubmitting ? "Authenticating..." : (
                     <span className="flex items-center gap-2">Login Securely <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" /></span>
                  )}
               </button>

               <div className="flex items-center gap-4 my-6">
                  <div className="flex-1 h-px bg-gray-200 dark:bg-gray-800"></div>
                  <span className="text-gray-400 dark:text-gray-500 text-sm font-semibold uppercase tracking-wider">Or</span>
                  <div className="flex-1 h-px bg-gray-200 dark:bg-gray-800"></div>
               </div>

               <button 
                  type="button"
                  onClick={() => googleLoginFlow()}
                  className="w-full h-12 bg-white dark:bg-[#1E293B] border border-gray-300 dark:border-gray-700 text-[#1E1E1E] dark:text-white rounded-xl font-bold hover:bg-gray-50 dark:hover:bg-gray-800 transition-all flex items-center justify-center gap-3 shadow-sm"
               >
                  <svg viewBox="0 0 24 24" width="20" height="20" xmlns="http://www.w3.org/2000/svg">
                    <g transform="matrix(1, 0, 0, 1, 27.009001, -39.238998)">
                      <path fill="#4285F4" d="M -3.264 51.509 C -3.264 50.719 -3.334 49.969 -3.454 49.239 L -14.754 49.239 L -14.754 53.749 L -8.284 53.749 C -8.574 55.229 -9.424 56.479 -10.684 57.329 L -10.684 60.329 L -6.824 60.329 C -4.564 58.239 -3.264 55.159 -3.264 51.509 Z"/>
                      <path fill="#34A853" d="M -14.754 63.239 C -11.514 63.239 -8.804 62.159 -6.824 60.329 L -10.684 57.329 C -11.764 58.049 -13.134 58.489 -14.754 58.489 C -17.884 58.489 -20.534 56.369 -21.484 53.529 L -25.464 53.529 L -25.464 56.619 C -23.494 60.539 -19.444 63.239 -14.754 63.239 Z"/>
                      <path fill="#FBBC05" d="M -21.484 53.529 C -21.734 52.809 -21.864 52.039 -21.864 51.239 C -21.864 50.439 -21.724 49.669 -21.484 48.949 L -21.484 45.859 L -25.464 45.859 C -26.284 47.479 -26.754 49.299 -26.754 51.239 C -26.754 53.179 -26.284 54.999 -25.464 56.619 L -21.484 53.529 Z"/>
                      <path fill="#EA4335" d="M -14.754 43.989 C -12.984 43.989 -11.404 44.599 -10.154 45.789 L -6.734 42.369 C -8.804 40.429 -11.514 39.239 -14.754 39.239 C -19.444 39.239 -23.494 41.939 -25.464 45.859 L -21.484 48.949 C -20.534 46.109 -17.884 43.989 -14.754 43.989 Z"/>
                    </g>
                  </svg>
                  Login with Google
               </button>
            </form>

            <div className="mt-8 text-center text-[#222222] dark:text-gray-400 font-medium text-[16px]">
               No account? <Link to="/signup" className="text-[#3155C6] dark:text-blue-400 font-bold hover:underline">Create Profile</Link>
            </div>
         </motion.div>
      </div>

      {/* Right Pane - Strict Blue Branding */}
      <div className="hidden lg:flex w-[45%] bg-[#254CCA] dark:bg-[#1E3A8A] relative flex-col justify-between p-12 text-[#FFFFFF] overflow-hidden transition-colors duration-300">
         <div className="absolute top-0 right-0 w-full h-full bg-[#3155C6] dark:bg-[#1E40AF] opacity-30 rounded-bl-[100px] transition-colors duration-300"></div>

         {/* Decorative Glow elements */}
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-400/20 dark:bg-blue-500/10 rounded-full blur-[80px]"></div>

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
               Precision tracking matching strict algorithmic constraints.
            </h2>
            <p className="text-[#EDF3FC] dark:text-blue-100/80 text-[16px] font-medium leading-relaxed">
               Secure login portal referencing precise 1500+ diagnostic score tracking tools mapped robustly over your analytics vectors natively.
            </p>
         </motion.div>
      </div>

    </div>
  );
}
