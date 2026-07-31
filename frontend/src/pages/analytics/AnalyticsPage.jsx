import React, { useState, useEffect } from "react";
import { PracticeSharedSidebar } from "@/components/dashboard/PracticeSharedSidebar.jsx";
import { AnalyticsSharedBanner } from "./AnalyticsSharedBanner.jsx";
import { ChevronDown, Loader2 } from "lucide-react";
import { analyticsService } from "@/services/analytics.service.js";

export function AnalyticsPage() {
   const [data, setData] = useState({
      dashboard: null,
      performance: [],
      trend: [],
      strengths: [],
      focusAreas: []
   });
   const [loading, setLoading] = useState(true);

   const [performanceTab, setPerformanceTab] = useState('SAT');
   const [trendTab, setTrendTab] = useState('SAT');
   const [showTrendDropdown, setShowTrendDropdown] = useState(false);

   useEffect(() => {
      const fetchAnalytics = async () => {
         try {
            setLoading(true);
            const [dashRes, perfRes, trendRes, strRes] = await Promise.all([
               analyticsService.getDashboardAnalytics(),
               analyticsService.getPerformanceByExam(),
               analyticsService.getScoreTrend(),
               analyticsService.getStrengths()
            ]);

            setData({
               dashboard: dashRes.success ? dashRes.dashboard : null,
               performance: perfRes.success ? perfRes.data : [],
               trend: trendRes.success ? trendRes.trend : [],
               strengths: strRes.success ? strRes.strengths : [],
               focusAreas: strRes.success ? strRes.focusAreas : []
            });
         } catch (err) {
            console.error("Error fetching analytics:", err);
         } finally {
            setLoading(false);
         }
      };

      fetchAnalytics();
   }, []);

   if (loading) {
      return (
         <div className="flex flex-col lg:flex-row w-full min-h-full p-8 gap-8 transition-colors duration-300 bg-[#FAFAFA] dark:bg-[#0B1120] items-center justify-center">
            <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
         </div>
      );
   }

   const { dashboard, performance, trend, strengths, focusAreas } = data;

   const filteredPerformance = performance.filter(p => {
      const cat = (p.category || p.examTitle || '').toLowerCase();
      const type = (p.type || '').toLowerCase();
      if (performanceTab === 'Mock Exams') return cat.includes('mock') || type.includes('mock');
      if (performanceTab === 'AP') return cat.includes('ap ');
      return cat.includes('sat');
   });
   const currentPerformance = filteredPerformance.length > 0 ? filteredPerformance[0] : null;

   const filteredTrend = trend.filter(t => {
      const cat = (t.category || t.exam || '').toLowerCase();
      if (trendTab === 'Mock Exams') return cat.includes('mock');
      if (trendTab === 'AP') return cat.includes('ap ');
      if (trendTab === 'ACT') return cat.includes('act');
      return cat.includes('sat');
   });

   // Chart computation
   const chartPoints = filteredTrend && filteredTrend.length > 0 ? filteredTrend.map((t, idx, arr) => {
      const x = arr.length > 1 ? (idx / (arr.length - 1)) * 250 : 125;
      const clampedScore = Math.max(1000, Math.min(1600, t.score || 1000));
      const y = ((1600 - clampedScore) / 600) * 120;
      return { x, y, label: t.exam || `Exam ${idx + 1}` };
   }) : [];

   const pathD = chartPoints.length > 0
      ? `M ${chartPoints.map(p => `${p.x} ${p.y}`).join(" L ")}`
      : "";

   return (
      <div className="flex flex-col lg:flex-row w-full min-h-full p-8 gap-8 transition-colors duration-300 bg-[#FAFAFA] dark:bg-[#0B1120]">
         <div className="flex-1 flex flex-col max-w-[950px]">

            <AnalyticsSharedBanner activeTab="performance" />

            <div className="flex justify-between items-center mb-6">
               <h3 className="font-bold text-xl text-[#1E293B] dark:text-white">Your Performance Insights</h3>

               <div className="flex gap-4">
                  <button className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg px-4 py-2 text-sm font-bold text-slate-700 dark:text-slate-300 flex items-center gap-2">
                     This Month <ChevronDown className="w-4 h-4 text-slate-400" />
                  </button>
                  <button className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg px-4 py-2 text-sm font-bold text-slate-700 dark:text-slate-300 flex items-center gap-2">
                     All Exams <ChevronDown className="w-4 h-4 text-slate-400" />
                  </button>
               </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-12">

               {/* Overall Progress */}
               <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm flex flex-col">
                  <h4 className="font-bold text-[#1E293B] dark:text-white text-lg">Overall Progress</h4>
                  <p className="text-xs font-medium text-slate-500 mb-8">Average Scores</p>

                  <div className="flex items-center justify-between flex-1">
                     <div className="relative w-40 h-40 flex items-center justify-center scale-110 ml-4">
                        <svg viewBox="0 0 36 36" className="w-full h-full">
                           <path className="text-slate-100 dark:text-slate-800" strokeWidth="4" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                           <path className="text-purple-600" strokeWidth="4" strokeDasharray={`${dashboard?.accuracy || 0}, 100`} strokeLinecap="round" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                        </svg>
                        <div className="absolute flex flex-col items-center justify-center">
                           <span className="font-extrabold text-3xl text-[#1E293B] dark:text-white">{dashboard?.accuracy || 0}%</span>
                           <span className="text-[10px] font-bold text-slate-400">+ 0% vs Last Month</span>
                        </div>
                     </div>

                     <div className="flex flex-col gap-6 w-32 pb-4">
                        <div>
                           <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Questions Solved</p>
                           <p className="font-extrabold text-[#1E293B] dark:text-white text-base">{dashboard?.questionsSolved || 0}</p>
                        </div>
                        <div>
                           <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Average Accuracy</p>
                           <p className="font-extrabold text-[#1E293B] dark:text-white text-base">{dashboard?.accuracy || 0}%</p>
                        </div>
                        <div>
                           <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Tests Taken</p>
                           <p className="font-extrabold text-[#1E293B] dark:text-white text-base">{dashboard?.testsTaken || 0}</p>
                        </div>
                        <div>
                           <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Average Score</p>
                           <p className="font-extrabold text-[#1E293B] dark:text-white text-base">{dashboard?.averageScore || 0}</p>
                        </div>
                     </div>
                  </div>
               </div>

               {/* Performance by Exam */}
               <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm flex flex-col">
                  <h4 className="font-bold text-[#1E293B] dark:text-white text-lg mb-6">Performance by Exam</h4>

                  <div className="flex gap-4 border-b border-slate-200 dark:border-slate-800 mb-8 font-bold text-[13px]">
                     <button onClick={() => setPerformanceTab('SAT')} className={`${performanceTab === 'SAT' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-slate-400'} pb-2 px-2 transition-colors`}>SAT</button>
                     <button onClick={() => setPerformanceTab('AP')} className={`${performanceTab === 'AP' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-slate-400'} pb-2 px-2 transition-colors`}>AP</button>
                     <button onClick={() => setPerformanceTab('Mock Exams')} className={`${performanceTab === 'Mock Exams' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-slate-400'} pb-2 px-2 transition-colors`}>Mock Exams</button>
                  </div>

                  <div className="flex flex-col gap-8 flex-1">
                     {currentPerformance ? (
                        <>
                           <div>
                              <div className="flex justify-between text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">
                                 <span>Math</span>
                                 <span className="text-slate-400 text-[11px]">{currentPerformance?.math?.score || 0} / {currentPerformance?.math?.total || 800}</span>
                              </div>
                              <div className="w-full bg-slate-100 dark:bg-slate-800 h-2.5 rounded-full">
                                 <div className="bg-purple-600 h-full rounded-full" style={{ width: `${Math.min(((currentPerformance?.math?.score || 0) / (currentPerformance?.math?.total || 800)) * 100, 100)}%` }}></div>
                              </div>
                           </div>

                           <div>
                              <div className="flex justify-between text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">
                                 <span>Reading & Writing</span>
                                 <span className="text-slate-400 text-[11px]">{currentPerformance?.readingWriting?.score || 0} / {currentPerformance?.readingWriting?.total || 800}</span>
                              </div>
                              <div className="w-full bg-slate-100 dark:bg-slate-800 h-2.5 rounded-full">
                                 <div className="bg-blue-500 h-full rounded-full" style={{ width: `${Math.min(((currentPerformance?.readingWriting?.score || 0) / (currentPerformance?.readingWriting?.total || 800)) * 100, 100)}%` }}></div>
                              </div>
                           </div>

                           <div className="mt-auto">
                              <div className="flex items-end gap-2 text-[#1E293B] dark:text-white font-extrabold">
                                 <span className="text-lg">Total <span className="font-normal text-slate-500 text-sm">(Overall)</span></span>
                                 <span className="ml-auto text-3xl font-extrabold text-purple-600">{currentPerformance?.overall?.score || 0}</span>
                                 <span className="text-slate-400 text-sm pb-1">/ {currentPerformance?.overall?.total || 1600}</span>
                              </div>
                           </div>
                        </>
                     ) : (
                        <div className="flex items-center justify-center h-full text-sm text-slate-500 font-medium">No exam performance data available.</div>
                     )}
                  </div>
               </div>

               {/* Score Trend */}
               <div className="bg-[#EEF2F6] dark:bg-[#1E293B] border-none rounded-2xl p-6 shadow-none flex flex-col relative overflow-hidden h-[300px]">
                  <div className="flex justify-between items-center mb-6 relative z-50">
                     <h4 className="font-bold text-[#1E293B] dark:text-white text-lg">Score Trend</h4>
                     <div className="relative">
                        <button onClick={() => setShowTrendDropdown(!showTrendDropdown)} className="bg-white dark:bg-slate-800 rounded-full px-3 py-1 text-[11px] font-bold text-slate-600 dark:text-slate-300 shadow-sm flex items-center gap-1">
                           {trendTab} <ChevronDown className="w-3 h-3" />
                        </button>
                        {showTrendDropdown && (
                           <div className="absolute right-0 mt-2 w-32 bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-100 dark:border-slate-700 overflow-hidden z-[100]">
                              {['SAT', 'AP', 'ACT', 'Mock Exams'].map(t => (
                                 <button key={t} onClick={() => { setTrendTab(t); setShowTrendDropdown(false); }} className={`w-full text-left px-4 py-2 text-xs font-bold hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors ${trendTab === t ? 'text-blue-600' : 'text-slate-700 dark:text-slate-300'}`}>
                                    {t}
                                 </button>
                              ))}
                           </div>
                        )}
                     </div>
                  </div>

                  {/* Custom SVG Line Chart */}
                  <div className="flex-1 w-full relative z-10">
                     <div className="absolute inset-0">
                        <div className="h-full flex flex-col justify-between text-[11px] font-bold text-slate-400 absolute left-0 w-10 py-4">
                           <span>1600</span>
                           <span>1400</span>
                           <span>1200</span>
                           <span>1000</span>
                        </div>

                        <div className="ml-12 h-full relative p-4">
                           {chartPoints.length > 0 ? (
                              <svg className="w-full h-full overflow-visible" preserveAspectRatio="none">
                                 <defs>
                                    <linearGradient id="lineGrad" x1="0" y1="0" x2="0" y2="1">
                                       <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.2" />
                                       <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
                                    </linearGradient>
                                 </defs>
                                 <path d={pathD} fill="none" stroke="#2563EB" strokeWidth="2" />
                                 {chartPoints.map((p, i) => (
                                    <circle key={i} cx={p.x} cy={p.y} r="4" fill="#2563EB" />
                                 ))}
                              </svg>
                           ) : (
                              <div className="w-full h-full flex items-center justify-center text-sm font-medium text-slate-500">
                                 No trend data yet. Complete an exam to see your progress!
                              </div>
                           )}
                        </div>

                        {chartPoints.length > 0 && (
                           <div className="h-6 flex justify-between text-[11px] font-bold text-slate-700 dark:text-slate-300 absolute bottom-0 right-0 left-12 w-[calc(100%-3rem)] pr-5">
                              {chartPoints.map((p, i) => (
                                 <span key={i}>{p.label.substring(0, 10)}</span>
                              ))}
                           </div>
                        )}
                     </div>
                  </div>
               </div>

               {/* Strengths & Focus Area */}
               <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm flex flex-col h-[300px]">
                  <h4 className="font-bold text-[#1E293B] dark:text-white text-lg mb-4">Strengths & Focus Area</h4>

                  <div className="flex flex-col gap-4 flex-1">

                     <div className="border border-slate-100 dark:border-slate-800 rounded-xl p-4 flex gap-3 flex-1 relative overflow-hidden">
                        <div className="w-1 absolute left-0 top-6 bottom-6 bg-green-500 rounded-r"></div>
                        <div className="flex-1 ml-2">
                           <h5 className="text-green-600 dark:text-green-500 font-bold text-sm mb-3">Strengths</h5>
                           <ul className="flex flex-col gap-2">
                              {strengths?.slice(0, 3).map((item, i) => (
                                 <li key={i} className="flex items-center gap-2 text-sm font-bold text-[#1E293B] dark:text-white"><div className="w-1.5 h-1.5 rounded-full bg-green-500"></div> {item.topic} <span className="ml-auto text-xs text-slate-400">{item.accuracy}%</span></li>
                              ))}
                              {strengths?.length === 0 && <li className="text-xs text-slate-500 font-medium">No strengths identified yet.</li>}
                           </ul>
                        </div>
                     </div>

                     <div className="border border-slate-100 dark:border-slate-800 rounded-xl p-4 flex gap-3 flex-1 relative overflow-hidden">
                        <div className="w-1 absolute left-0 top-6 bottom-6 bg-red-500 rounded-r"></div>
                        <div className="flex-1 ml-2">
                           <h5 className="text-red-500 font-bold text-sm mb-3">Focus Areas</h5>
                           <ul className="flex flex-col gap-2">
                              {focusAreas?.slice(0, 3).map((item, i) => (
                                 <li key={i} className="flex items-center gap-2 text-sm font-bold text-[#1E293B] dark:text-white"><div className="w-1.5 h-1.5 rounded-full bg-red-500"></div> {item.topic} <span className="ml-auto text-xs text-slate-400">{item.accuracy}%</span></li>
                              ))}
                              {focusAreas?.length === 0 && <li className="text-xs text-slate-500 font-medium">No focus areas identified yet.</li>}
                           </ul>
                        </div>
                     </div>

                  </div>
               </div>

            </div>
         </div>

         <PracticeSharedSidebar />
      </div>
   );
}
