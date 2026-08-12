import React from "react";
import { useParams, Link } from "react-router-dom";
import { PlayCircle, CheckCircle2, ChevronRight, Clock, Award } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { examService } from "../../services/exam.service.js";

export function ExamDashboard() {
  const { subject } = useParams();
  
  const { data, isLoading, isError } = useQuery({
      queryKey: ["all-exams"],
      queryFn: examService.getAllExams,
  });

  const displaySubject = subject ? subject.toUpperCase() : "MOCK EXAMS";

  if (isLoading) return <div className="p-8 text-center font-bold">Loading {displaySubject} exams...</div>;
  if (isError) return <div className="p-8 text-center text-red-500 font-bold">Error loading exams!</div>;

  // Filter exams by the subject from URL (sat, ap, act)
  const tests = (data?.exams || [])
    .filter((exam) => subject ? exam.category?.toLowerCase() === subject.toLowerCase() : true)
    .map((exam) => ({
       id: exam._id,
       title: exam.title,
       type: exam.type,
       status: "Not Started", // Since getAllExams doesn't inherently return active user attempts status
       duration: exam.totalDuration ? `${Math.floor(exam.totalDuration / 60)}h ${exam.totalDuration % 60}m` : "2h 14m",
       category: exam.category
    }));

  return (
    <div className="flex flex-col w-full min-h-full p-8 gap-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-extrabold text-[#1E293B] dark:text-white">Available {displaySubject} Exams</h1>
        <p className="text-[#64748B] dark:text-gray-400 font-medium mt-1">Select an exam to begin or review your previous attempts.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {tests.map((test) => (
          <div key={test.id} className="relative bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-sm border border-[#E2E8F0] dark:border-slate-800 flex flex-col transition-all hover:border-[#3155C6] group">
             {test.status === "Completed" && (
                <div className="absolute top-6 right-6 text-green-500">
                   <CheckCircle2 className="w-6 h-6" />
                </div>
             )}
             
             <div className="mb-4">
                <span className="bg-[#F1F5F9] dark:bg-slate-800 text-[#64748B] dark:text-gray-400 text-xs font-bold px-2.5 py-1 rounded-md uppercase tracking-wider">
                   {test.type}
                </span>
             </div>
             
             <h3 className="font-extrabold text-xl text-[#1E293B] dark:text-white mb-2">{test.title}</h3>
             
             <div className="flex items-center gap-4 mb-8">
                <div className="flex items-center gap-1.5 text-sm font-medium text-[#64748B] dark:text-gray-400">
                   <Clock className="w-4 h-4 opacity-70" /> {test.duration}
                </div>
                {test.status === "Completed" && (
                   <div className="flex items-center gap-1.5 text-sm font-medium text-[#3155C6]">
                      <Award className="w-4 h-4 opacity-70" /> Score: <span className="font-bold">{test.score}</span>
                   </div>
                )}
             </div>

             {/* Status logic layout at bottom */}
             <div className="mt-auto pt-6 border-t border-[#F1F5F9] dark:border-slate-800 flex flex-col gap-4">
                 {test.status === "Completed" ? (
                   <div className="flex justify-between items-center">
                      <span className="text-sm font-bold text-green-600">Completed</span>
                      <Link to={`/exam/results/${test.id}`} className="text-sm font-bold text-[#3155C6] hover:underline flex items-center gap-1">
                         View Results <ChevronRight className="w-4 h-4" />
                      </Link>
                   </div>
                 ) : test.status === "In Progress" ? (
                   <div className="flex flex-col gap-4">
                      <div className="w-full bg-[#F1F5F9] h-2 rounded-full overflow-hidden">
                         <div className="bg-[#3155C6] h-full rounded-full" style={{ width: `${test.progress}%` }}></div>
                      </div>
                      <Link to={subject === 'ap' ? `/exam/mcq/${test.id}` : subject === 'act' ? `/act/engine/${test.id}` : `/exam/engine/${test.id}`} className="w-full bg-[#1E293B] text-white font-bold py-3 px-4 rounded-xl flex items-center justify-center gap-2 hover:bg-black transition-colors">
                         Resume Exam <PlayCircle className="w-5 h-5" />
                      </Link>
                   </div>
                 ) : (
                   <Link to={`/exam/instructions/${test.id}?type=${test.category?.toLowerCase() || 'sat'}`} className="w-full bg-[#3155C6] text-white font-bold py-3 px-4 rounded-xl flex items-center justify-center gap-2 hover:bg-[#254CCA] transition-colors shadow-sm">
                      Start Test <PlayCircle className="w-5 h-5" />
                   </Link>
                 )}
             </div>
          </div>
        ))}
      </div>
    </div>
  );
}
