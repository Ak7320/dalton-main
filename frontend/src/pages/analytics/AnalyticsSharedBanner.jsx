import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Target, TrendingUp, CheckCircle, Flame } from "lucide-react";
import { analyticsService } from "../../services/analytics.service.js";
import { reviewService } from "../../services/review.service.js";

export function AnalyticsSharedBanner({ activeTab }) {
  const [dashboard, setDashboard] = useState(null);
  const [mistakes, setMistakes] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [dashRes, revRes] = await Promise.all([
          analyticsService.getDashboardAnalytics(),
          reviewService.getReviewMistakes()
        ]);
        if (dashRes.success) setDashboard(dashRes.dashboard);
        if (revRes.success) setMistakes(revRes.mistakes);
      } catch (error) {
        console.error("Banner error:", error);
      }
    };
    fetchData();
  }, [activeTab]);

  // Calculate unique topics to improve
  const uniqueTopics = new Set(mistakes.map(m => m.topic).filter(Boolean));
  const topicsToImprove = uniqueTopics.size;

  return (
    <>
      <div className="w-full bg-[#D8B4FE] dark:bg-[#9333EA] rounded-3xl p-8 relative overflow-hidden flex flex-col justify-center min-h-[200px] shadow-sm mb-6 transition-colors">
         {/* Illustration Mockup (Image 4/5 style) */}
         <div className="absolute right-10 bottom-0 w-[400px] h-[200px] hidden lg:block overflow-hidden">
            <div className="w-full h-full relative">
               <div className="absolute top-10 right-10 w-32 h-40 bg-white/20 rounded-xl backdrop-blur-md"></div>
               <div className="absolute top-14 right-14 w-24 h-32 bg-white rounded-lg shadow-lg flex flex-col p-2 gap-2">
                  <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
                     <TrendingUp className="w-4 h-4 text-blue-600" />
                  </div>
                  <div className="flex-1 rounded bg-slate-50 relative overflow-hidden">
                     <span className="absolute bottom-0 left-2 w-2 h-10 bg-blue-400"></span>
                     <span className="absolute bottom-0 left-6 w-2 h-16 bg-purple-500"></span>
                     <span className="absolute bottom-0 left-10 w-2 h-12 bg-orange-400"></span>
                  </div>
               </div>
               <div className="absolute bottom-8 right-32 w-16 h-16 rounded-full bg-purple-200 border-4 border-white flex items-center justify-center">
                  <Target className="w-8 h-8 text-purple-600" />
               </div>
            </div>
         </div>

         <div className="relative z-10 text-[#1E293B] dark:text-white max-w-[60%]">
            <h2 className="text-3xl font-extrabold mb-1">
               {activeTab === 'performance' ? 'Performance Overview.' : 'Review Mistakes.'}
            </h2>
            <p className="text-sm font-medium opacity-80 mb-8">
               {activeTab === 'performance' ? 'Track your progress, understand your strengths and focus on what matters!' : 'Learn from your mistakes and avoid them in your next attempt.'}
            </p>
            
            {activeTab === 'performance' ? (
               <div className="flex bg-white/20 dark:bg-black/20 rounded-2xl w-fit divide-x divide-white/20 backdrop-blur-sm">
                  <div className="px-6 py-3">
                     <p className="font-extrabold text-xl">{dashboard?.questionsSolved || 0}</p>
                     <p className="text-[10px] font-bold uppercase tracking-wider opacity-80">Questions Solved</p>
                  </div>
                  <div className="px-6 py-3">
                     <p className="font-extrabold text-xl">{dashboard?.accuracy || 0}%</p>
                     <p className="text-[10px] font-bold uppercase tracking-wider opacity-80">Average Accuracy</p>
                  </div>
                  <div className="px-6 py-3">
                     <p className="font-extrabold text-xl">{dashboard?.testsTaken || 0}</p>
                     <p className="text-[10px] font-bold uppercase tracking-wider opacity-80">Tests Taken</p>
                  </div>
                  <div className="px-6 py-3 bg-purple-500/20 rounded-r-2xl">
                     <p className="font-extrabold text-xl flex items-center gap-1"><Flame className="w-4 h-4" /> 14 Days</p>
                     <p className="text-[10px] font-bold uppercase tracking-wider opacity-80 text-purple-900 dark:text-purple-200">Study Streak</p>
                  </div>
               </div>
            ) : (
               <div className="flex bg-white/20 dark:bg-black/20 rounded-2xl w-fit divide-x divide-white/20 backdrop-blur-sm">
                  <div className="px-6 py-3">
                     <p className="font-extrabold text-xl">{mistakes.length}</p>
                     <p className="text-[10px] font-bold uppercase tracking-wider opacity-80">Total Mistakes</p>
                  </div>
                  <div className="px-6 py-3">
                     <p className="font-extrabold text-xl">+15%</p>
                     <p className="text-[10px] font-bold uppercase tracking-wider opacity-80">Accuracy After Review</p>
                  </div>
                  <div className="px-6 py-3">
                     <p className="font-extrabold text-xl text-red-700 dark:text-red-300">{mistakes.length}</p>
                     <p className="text-[10px] font-bold uppercase tracking-wider opacity-80 text-red-900 dark:text-red-200">Mistakes this Week</p>
                  </div>
                  <div className="px-6 py-3 bg-red-500/20 rounded-r-2xl">
                     <p className="font-extrabold text-xl text-red-700 dark:text-red-300">{topicsToImprove}</p>
                     <p className="text-[10px] font-bold uppercase tracking-wider opacity-80 text-red-900 dark:text-red-200">Topics to Improve</p>
                  </div>
               </div>
            )}
         </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-200 dark:border-slate-800 mb-8 font-bold text-sm">
         <Link to="/analytics/performance" className={`py-3 px-6 ${activeTab === 'performance' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-300'}`}>
            Performance
         </Link>
         <Link to="/analytics/mistakes" className={`py-3 px-6 ${activeTab === 'mistakes' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-300'}`}>
            Review Mistakes
         </Link>
      </div>
    </>
  );
}
