import React, { useState, useEffect } from "react";
import { Search, Loader2 } from "lucide-react";
import { reviewService } from "@/services/review.service.js";

export function ReviewMistakesPage() {
  const [mistakesData, setMistakesData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMistakes = async () => {
      try {
        setLoading(true);
        const res = await reviewService.getReviewMistakes();
        if (res.success && res.mistakes) {
          setMistakesData(res.mistakes);
        }
      } catch (err) {
        console.error("Error fetching review mistakes:", err);
      } finally {
        setLoading(false);
      }
    };
    
    fetchMistakes();
  }, []);

  if (loading) {
    return (
      <div className="w-full min-h-full p-8 transition-colors duration-300 bg-[#FAFAFA] dark:bg-[#0B1120] flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
      </div>
    );
  }

  // Calculate summary metrics
  const totalMistakes = mistakesData.length;
  // Calculate unique topics to improve
  const uniqueTopics = new Set(mistakesData.map(m => m.topic).filter(Boolean));
  const topicsToImprove = uniqueTopics.size;


  return (
    <div className="w-full min-h-full p-8 transition-colors duration-300 bg-[#FAFAFA] dark:bg-[#0B1120]">
      <div className="w-full max-w-7xl mx-auto flex flex-col gap-8">
         
         {/* Custom Full Width Banner */}
         <div className="w-full bg-gradient-to-r from-[#F6C2C5] via-[#E46F78] to-[#BC2B37] dark:from-[#D19093] dark:via-[#A43B44] dark:to-[#7E1A23] rounded-3xl p-10 relative overflow-hidden flex flex-col shadow-sm">
            
            <div className="relative z-10 text-[#1E293B] dark:text-gray-100 flex-1">
               <h2 className="text-4xl font-extrabold mb-1 tracking-tight text-white dark:text-gray-100">Review</h2>
               <p className="text-sm font-medium text-white/90 mb-12">
                  Learn from your mistakes and avoid them in your next attempt.
               </p>
               
               <div className="flex divide-x divide-white/40">
                  <div className="pr-8 flex flex-col items-center justify-center text-white">
                     <p className="font-extrabold text-xl">{totalMistakes}</p>
                     <p className="text-[9px] font-bold uppercase tracking-wider">Total Mistakes</p>
                  </div>
                  <div className="px-8 flex flex-col items-center justify-center text-white">
                     <p className="font-extrabold text-xl">+15%</p>
                     <p className="text-[9px] font-bold uppercase tracking-wider">Accuracy After Review</p>
                  </div>
                  <div className="px-8 flex flex-col items-center justify-center text-white">
                     <p className="font-extrabold text-xl">{totalMistakes}</p>
                     <p className="text-[9px] font-bold uppercase tracking-wider">Mistakes this Week</p>
                  </div>
                  <div className="pl-8 flex flex-col items-center justify-center text-white">
                     <p className="font-extrabold text-xl">{topicsToImprove}</p>
                     <p className="text-[9px] font-bold uppercase tracking-wider">Topics to Improve</p>
                  </div>
               </div>
            </div>

            {/* Simple Graphic Mockup placed similarly to image */}
            <div className="absolute right-10 bottom-0 pointer-events-none hidden md:block w-72 h-48 bg-white/20 rounded-t-3xl backdrop-blur-sm border-t-8 border-x-8 border-white">
               <div className="w-full h-full relative">
                  <div className="absolute top-6 left-6 w-8 h-8 rounded-full bg-red-400 flex items-center justify-center text-white font-bold text-xs">x</div>
                  <div className="absolute top-16 left-6 w-8 h-8 rounded-full bg-red-400 flex items-center justify-center text-white font-bold text-xs">x</div>
                  <div className="absolute top-26 left-6 w-8 h-8 rounded-full bg-red-400 flex items-center justify-center text-white font-bold text-xs">x</div>
                  <div className="absolute top-6 left-20 w-32 h-2 bg-slate-200 rounded"></div>
                  <div className="absolute top-10 left-20 w-24 h-2 bg-slate-200 rounded"></div>
                  <div className="absolute top-16 left-20 w-32 h-2 bg-slate-200 rounded"></div>
                  <div className="absolute top-20 left-20 w-20 h-2 bg-slate-200 rounded"></div>
                  <div className="absolute top-26 left-20 w-32 h-2 bg-slate-200 rounded"></div>
                  <div className="absolute top-30 left-20 w-28 h-2 bg-slate-200 rounded"></div>
                  <div className="absolute -bottom-8 right-10 w-32 h-32 rounded-full border-8 border-red-500 bg-white/50 backdrop-blur shadow-2xl"></div>
               </div>
            </div>
         </div>

         {/* Data Table Area */}
         <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden overflow-x-auto shadow-sm">
            <table className="w-full text-left text-xs text-slate-700 dark:text-slate-300 font-medium whitespace-nowrap">
               <thead className="bg-[#E2E8F0] dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold border-b border-slate-300 dark:border-slate-700">
                  <tr>
                     <th className="px-4 py-3 border-r border-slate-300 dark:border-slate-700">Type</th>
                     <th className="px-4 py-3 border-r border-slate-300 dark:border-slate-700 text-center">Q.No.</th>
                     <th className="px-4 py-3 border-r border-slate-300 dark:border-slate-700 w-[200px] whitespace-normal">Question Insight</th>
                     <th className="px-4 py-3 border-r border-slate-300 dark:border-slate-700">Subject</th>
                     <th className="px-4 py-3 border-r border-slate-300 dark:border-slate-700">Topic</th>
                     <th className="px-4 py-3 border-r border-slate-300 dark:border-slate-700">Subtopic</th>
                     <th className="px-4 py-3 border-r border-slate-300 dark:border-slate-700 min-w-[120px]">Result</th>
                     <th className="px-4 py-3 border-r border-slate-300 dark:border-slate-700 whitespace-normal w-24 leading-tight">Accuracy<br/><span className="text-[9px] font-normal font-sans">(High / Medium / Low)</span></th>
                     <th className="px-4 py-3 border-r border-slate-300 dark:border-slate-700">Time Taken</th>
                     <th className="px-4 py-3 border-r border-slate-300 dark:border-slate-700 whitespace-normal w-24 leading-tight">Time Status<br/><span className="text-[9px] font-normal font-sans">(Fast / Optimal / Slow)</span></th>
                     <th className="px-4 py-3 border-r border-slate-300 dark:border-slate-700">Difficulty</th>
                     <th className="px-4 py-3 border-r border-slate-300 dark:border-slate-700 text-center">Marks</th>
                     <th className="px-4 py-3 border-r border-slate-300 dark:border-slate-700 text-center">Flagged</th>
                     <th className="px-4 py-3 border-r border-slate-300 dark:border-slate-700 text-center">Bookmark</th>
                     <th className="px-4 py-3 text-center">Action</th>
                  </tr>
               </thead>
               <tbody>
                  {mistakesData.length > 0 ? mistakesData.map((row, i) => (
                     <tr key={row._id || i} className="border-b last:border-b-0 border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                        <td className="px-4 py-4 border-r border-slate-200 dark:border-slate-700 font-bold capitalize">{row.type || "mcq"}</td>
                        <td className="px-4 py-4 border-r border-slate-200 dark:border-slate-700 text-center font-bold">{i + 1}</td>
                        <td className="px-4 py-4 border-r border-slate-200 dark:border-slate-700 whitespace-normal leading-tight font-bold">{row.solution || "No insight available"}</td>
                        <td className="px-4 py-4 border-r border-slate-200 dark:border-slate-700">{row.subject || "-"}</td>
                        <td className="px-4 py-4 border-r border-slate-200 dark:border-slate-700">{row.topic || "-"}</td>
                        <td className="px-4 py-4 border-r border-slate-200 dark:border-slate-700">{row.subtopic || "-"}</td>
                        <td className="px-4 py-4 border-r border-slate-200 dark:border-slate-700">
                           <span className="font-bold text-red-500">❌ Incorrect</span>
                        </td>
                        <td className="px-4 py-4 border-r border-slate-200 dark:border-slate-700 font-bold">-</td>
                        <td className="px-4 py-4 border-r border-slate-200 dark:border-slate-700">-</td>
                        <td className="px-4 py-4 border-r border-slate-200 dark:border-slate-700 font-bold">-</td>
                        <td className="px-4 py-4 border-r border-slate-200 dark:border-slate-700 font-bold">{row.difficulty || "-"}</td>
                        <td className="px-4 py-4 border-r border-slate-200 dark:border-slate-700 text-center font-bold">0</td>
                        <td className="px-4 py-4 border-r border-slate-200 dark:border-slate-700 text-center"></td>
                        <td className="px-4 py-4 border-r border-slate-200 dark:border-slate-700 text-center"></td>
                        <td className="px-4 py-4 text-center">
                           <button className="text-blue-600 font-bold hover:underline">Review</button>
                        </td>
                     </tr>
                  )) : (
                     <tr>
                        <td colSpan="15" className="px-4 py-8 text-center text-slate-500">No mistakes found. Great job!</td>
                     </tr>
                  )}
                  {/* Fill empty space if table is short to match design height roughly */}
                  {[...Array(3)].map((_, i) => (
                      <tr key={`empty-${i}`} className="border-b last:border-b-0 border-slate-200 dark:border-slate-700">
                        <td className="px-4 py-6 border-r border-slate-200 dark:border-slate-700"></td>
                        <td className="px-4 py-6 border-r border-slate-200 dark:border-slate-700"></td>
                        <td className="px-4 py-6 border-r border-slate-200 dark:border-slate-700"></td>
                        <td className="px-4 py-6 border-r border-slate-200 dark:border-slate-700"></td>
                        <td className="px-4 py-6 border-r border-slate-200 dark:border-slate-700"></td>
                        <td className="px-4 py-6 border-r border-slate-200 dark:border-slate-700"></td>
                        <td className="px-4 py-6 border-r border-slate-200 dark:border-slate-700"></td>
                        <td className="px-4 py-6 border-r border-slate-200 dark:border-slate-700"></td>
                        <td className="px-4 py-6 border-r border-slate-200 dark:border-slate-700"></td>
                        <td className="px-4 py-6 border-r border-slate-200 dark:border-slate-700"></td>
                        <td className="px-4 py-6 border-r border-slate-200 dark:border-slate-700"></td>
                        <td className="px-4 py-6 border-r border-slate-200 dark:border-slate-700"></td>
                        <td className="px-4 py-6 border-r border-slate-200 dark:border-slate-700"></td>
                        <td className="px-4 py-6 border-r border-slate-200 dark:border-slate-700"></td>
                        <td className="px-4 py-6"></td>
                      </tr>
                  ))}
               </tbody>
            </table>
         </div>

      </div>
    </div>
  );
}
