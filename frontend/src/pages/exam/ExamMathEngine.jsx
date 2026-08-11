import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Bookmark, Calculator, HelpCircle, Edit3, MoreVertical, ChevronDown, Clock, ChevronRight, ChevronLeft, X, MinusCircle, User, Zap, LogOut, MapPin, BookText, Percent } from "lucide-react";
import { useAuth } from "../../context/AuthContext.jsx";
import { useQuery } from "@tanstack/react-query";
import { questionService } from "../../services/question.service.js";
import { attemptService } from "../../services/attempt.service.js";

export function ExamMathEngine({ moduleConfig, onFinishModule, onToggleCalculator, attemptId, examId, sectionId }) {
  const { user } = useAuth();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0); 
  const [answers, setAnswers] = useState({});
  const [reviewMarks, setReviewMarks] = useState({});
  const [isTimerHidden, setIsTimerHidden] = useState(false);
  const [timeLeft, setTimeLeft] = useState(moduleConfig ? moduleConfig.time * 60 : 35 * 60);

  useEffect(() => {
    let timer;
    if (timeLeft > 0) {
       timer = setInterval(() => { setTimeLeft(prev => prev - 1); }, 1000);
    } else {
       if (onFinishModule) onFinishModule();
    }
    return () => clearInterval(timer);
  }, [timeLeft, onFinishModule]);

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };
  const [isMoreMenuOpen, setIsMoreMenuOpen] = useState(false);
  const [isExitModalOpen, setIsExitModalOpen] = useState(false);
  const [isExitChecked, setIsExitChecked] = useState(false);
  const [exitReason, setExitReason] = useState("");
  const navigate = useNavigate();

  const totalQuestions = moduleConfig ? moduleConfig.questions : 22;
  
  // Real API Fetch with React Query
  const { data: realQuestionsArray, isLoading: isFetchingQuestions } = useQuery({
     queryKey: ["questions", examId, sectionId],
     queryFn: () => questionService.getQuestionsBySection(examId, sectionId),
     enabled: !!examId && !!sectionId
  });
  
  // Mix real questions with fallback mock ones
  const mappedApiQuestions = realQuestionsArray?.questions?.map((q, idx) => ({
     _id: q._id,
     id: idx + 1,
     text: q.question || q.text,
     passage: q.passage || "",
     options: q.options
  })) || [];

  const useMock = mappedApiQuestions.length === 0;

  const mockLength = moduleConfig ? moduleConfig.questions : 22;
  const questions = useMock ? Array.from({ length: mockLength }).map((_, idx) => ({
     _id: `mock-math-${idx}`,
     id: idx + 1,
     text: "In the xy-plane, a line with equation 2y = 4.5 passes through the point (b, 2b - 6). What is the value of b?",
     options: [
        "7/4", 
        "13/4", 
        "33/8", 
        "11/4"
     ],
  })) : mappedApiQuestions;

  const currentQ = questions[currentQuestionIndex] || questions[0];
  const isMarked = reviewMarks[currentQ?.id] || false;
  const currentAnswer = answers[currentQ?.id];

  if (isFetchingQuestions) {
     return <div className="h-screen w-full flex items-center justify-center bg-white"><div className="w-8 h-8 rounded-full border-4 border-gray-300 border-t-[#3155C6] animate-spin"></div></div>;
  }

  const handleNext = () => {
     if (currentQuestionIndex < questions.length - 1) {
        setCurrentQuestionIndex(currentQuestionIndex + 1);
     }
  };

  const handlePrev = () => {
     if (currentQuestionIndex > 0) {
        setCurrentQuestionIndex(currentQuestionIndex - 1);
     }
  };

  const toggleReview = async () => {
     const newMarkedState = !isMarked;
     setReviewMarks({ ...reviewMarks, [currentQ.id]: newMarkedState });

     if (!useMock && currentQ._id && attemptId) {
        try {
           const optionIndex = currentQ.options.findIndex(opt => opt === answers[currentQ.id]) || 0;
           await attemptService.saveAnswer(attemptId, {
              questionId: currentQ._id,
              selectedAnswer: optionIndex >= 0 ? optionIndex : 0,
              markedForReview: newMarkedState
           });
        } catch (error) {
           console.error("Failed to update review mark", error);
        }
     }
  };

  const selectOption = async (optStr) => {
     setAnswers({ ...answers, [currentQ.id]: optStr });

     if (!useMock && currentQ._id && attemptId) {
        try {
           const optionIndex = currentQ.options.findIndex(opt => opt === optStr);
           await attemptService.saveAnswer(attemptId, {
              questionId: currentQ._id,
              selectedAnswer: optionIndex >= 0 ? optionIndex : ["A", "B", "C", "D"].indexOf(optStr),
              markedForReview: !!reviewMarks[currentQ.id]
           });
        } catch (error) {
           console.error("Failed to auto-save answer", error);
        }
     }
  };

  const handleExitSubmit = () => {
     if (onFinishModule) onFinishModule();
     else navigate("/dashboard"); 
  };

  return (
    <div className="flex flex-col h-full w-full bg-white font-[sans-serif]">
       {/* Topmost Black Banner */}
       <div className="w-full bg-[#1A1A1A] text-white py-1 flex justify-between px-6 text-sm font-semibold tracking-wide">
          <span>{moduleConfig ? moduleConfig.title.split(":")[0] : "Section 2"}</span>
          <span>{moduleConfig ? moduleConfig.title.split(":")[1].trim() : "Math: Module 1"}</span>
          <span></span>
       </div>

       {/* Header */}
       <header className="flex flex-row items-center justify-between px-6 py-2 border-b border-gray-300 relative shrink-0">
          <div className="flex-1">
             <button className="text-[#3155C6] font-bold text-[13px] flex items-center gap-1 hover:underline">
                Directions <ChevronDown className="w-4 h-4 mt-0.5" />
             </button>
          </div>
          
          <div className="flex-1 flex flex-col items-center justify-center min-h-[44px]">
             {isTimerHidden ? (
                <div className="h-[25px] flex items-center justify-center">
                   <Clock className="w-5 h-5 text-gray-500" />
                </div>
             ) : (
                <span className="font-extrabold text-[#1E293B] text-[17px] leading-tight h-[25px] flex items-center justify-center">
                   {formatTime(timeLeft)}
                </span>
             )}
             <button onClick={() => setIsTimerHidden(!isTimerHidden)} className="text-[#3155C6] text-[11px] font-bold flex items-center gap-1 border border-gray-300 rounded-full px-3 py-0.5 mt-0.5 hover:bg-gray-50">
                {isTimerHidden ? "Show timer" : "Hide"}
             </button>
          </div>
          
          <div className="flex-1 flex justify-end items-center gap-6 text-[#64748B]">
             <div className="relative">
                <button onClick={() => setIsMoreMenuOpen(!isMoreMenuOpen)} className="flex flex-col items-center justify-center text-gray-800 hover:text-[#3155C6] transition-colors">
                   <MoreVertical className="w-5 h-5"/>
                   <span className="text-[10px] font-bold mt-1">More</span>
                </button>
                {isMoreMenuOpen && (
                   <>
                      <div className="fixed inset-0 z-40" onClick={() => setIsMoreMenuOpen(false)}></div>
                      <div className="absolute right-0 top-full mt-2 w-64 bg-white border border-gray-200 shadow-xl rounded-md z-50 flex flex-col overflow-hidden text-sm">
                        <button className="w-full text-left px-5 py-3 flex items-center gap-3 text-gray-800 hover:bg-gray-50 border-b border-gray-100" onClick={() => { setIsMoreMenuOpen(false); }}>
                           <HelpCircle className="w-4 h-4"/> Help
                        </button>
                        <button onClick={() => { setIsExitModalOpen(true); setIsMoreMenuOpen(false); }} className="w-full text-left px-5 py-3 flex items-center gap-3 text-gray-800 hover:bg-gray-50">
                           <LogOut className="w-4 h-4"/> Exit the Exam
                        </button>
                      </div>
                   </>
                )}
             </div>
          </div>
       </header>

       {/* Math Top Bar Navigation */}
       <div className="w-full bg-[#1A1A5C] text-white py-3 px-8 flex justify-between items-center text-sm shadow-sm select-none shrink-0 border-b-4 border-blue-900/50">
           <div className="flex items-center gap-6">
              <button 
                 onClick={handlePrev} 
                 disabled={currentQuestionIndex === 0} 
                 className={`flex items-center gap-2 font-bold transition-colors ${currentQuestionIndex === 0 ? "text-slate-400 cursor-not-allowed" : "text-white hover:text-blue-200"}`}
              >
                  <ChevronLeft className="w-5 h-5" /> Prev
              </button>
              <div className="font-extrabold text-[#93C5FD] tracking-wide text-[15px]">
                  Question {currentQ.id} of {questions.length}
              </div>
              <button 
                 onClick={handleNext} 
                 disabled={currentQuestionIndex === questions.length - 1} 
                 className={`flex items-center gap-2 font-bold transition-colors ${currentQuestionIndex === questions.length - 1 ? "text-slate-400 cursor-not-allowed" : "text-white hover:text-blue-200"}`}
              >
                  Next <ChevronRight className="w-5 h-5" />
              </button>
           </div>
           
           <button 
             onClick={toggleReview}
             className="flex items-center gap-2 text-sm font-extrabold transition-colors text-white hover:text-red-100 group px-4 py-1.5 border border-white/20 rounded hover:bg-white/10"
           >
             {isMarked ? (
                <Bookmark className="w-4 h-4 fill-red-500 text-red-500 relative z-10" /> 
             ) : (
                <Bookmark className="w-4 h-4 relative z-10" /> 
             )}
              Mark for Review
           </button>
       </div>

       {/* Main Math Content Area (Full Width) */}
       <main className="flex-1 bg-white relative flex flex-col p-8 lg:px-24 mx-auto w-full max-w-[1100px] overflow-y-auto min-h-0">
           
           {/* Floating Tools on the right */}
           <div className="absolute right-8 lg:right-24 top-8 flex flex-col gap-4 z-10">
               <button className="flex flex-col items-center justify-center p-3 w-28 bg-[#F8FAFC] border border-gray-200 shadow-sm rounded-lg hover:border-[#3155C6] group transition-all text-sm font-semibold text-gray-700">
                   <BookText className="w-6 h-6 mb-2 text-[#3155C6] group-hover:scale-110 transition-transform"/>
                   Reference
               </button>
               <button onClick={onToggleCalculator} className="flex flex-col items-center justify-center p-3 w-28 bg-[#F8FAFC] border border-gray-200 shadow-sm rounded-lg hover:border-[#3155C6] group transition-all text-sm font-semibold text-gray-700">
                   <Calculator className="w-6 h-6 mb-2 text-[#3155C6] group-hover:scale-110 transition-transform"/>
                   Calculator
               </button>
           </div>

           {/* Question Display Area */}
           <div className="w-full max-w-[700px] pt-8">
               
               <div className="flex gap-4">
                  <div className="w-10 h-10 mt-1 rounded bg-[#1A1A5C] text-white flex items-center justify-center font-bold text-lg shrink-0">
                     {currentQ.id}
                  </div>
                  
                  <div className="flex flex-col gap-8 w-full">
                     <p className="text-[19px] leading-relaxed text-gray-900 font-serif">
                        {currentQ.text}
                     </p>
                     
                     <div className="flex flex-col gap-4 mt-4 max-w-[450px]">
                        {["A", "B", "C", "D"].map((letter, idx) => {
                           const optText = currentQ.options[idx];
                           const isSelected = currentAnswer === letter;
                           return (
                              <button
                                 key={letter}
                                 onClick={() => selectOption(letter)}
                                 className={`flex items-center rounded-xl border px-5 py-4 text-left transition-all relative ${
                                   isSelected 
                                     ? "border-[#3155C6] bg-blue-50/50 shadow-[0_0_0_1.5px_#3155C6]" 
                                     : "border-gray-300 bg-white hover:border-gray-400"
                                 } outline-none cursor-pointer group`}
                              >
                                 <div className={`flex items-center justify-center w-8 h-8 rounded-full border mr-5 shrink-0 font-bold text-[15px] ${
                                    isSelected 
                                       ? "border-[#3155C6] text-[#3155C6]" 
                                       : "border-gray-400 text-gray-600 bg-transparent"
                                 } relative group-hover:border-gray-500`}>
                                    {letter}
                                 </div>
                                 <span className={`text-[17px] ${isSelected ? "text-gray-900 font-bold" : "text-gray-800"}`}>
                                    {optText}
                                 </span>
                              </button>
                           );
                        })}
                     </div>
                  </div>
               </div>

           </div>

       </main>

       {/* Math Footer Palette */}
       <footer className="border-t-2 border-gray-300 bg-white px-8 py-5 flex items-center justify-between shrink-0 shadow-[0_-4px_12px_rgba(0,0,0,0.03)] z-30">
          <div className="flex gap-1 overflow-x-auto flex-nowrap pr-8 max-w-[60vw] pb-2 custom-scrollbar">
             {questions.map((q, i) => {
                const isAnswered = !!answers[q.id];
                const isCurrent = currentQuestionIndex === i;
                const isReview = !!reviewMarks[q.id];
                
                return (
                   <button 
                      key={q.id}
                      onClick={() => setCurrentQuestionIndex(i)} 
                      className={`relative w-10 h-10 shrink-0 flex items-center justify-center font-extrabold text-[15px] mx-0.5 rounded cursor-pointer ${
                         isCurrent 
                           ? "border-2 border-black" 
                           : "border-[1.5px] border-dashed border-gray-400 hover:border-gray-600"
                      } ${isAnswered ? "bg-[#3155C6] text-white border-solid border-[#3155C6] !border-2" : "text-[#3155C6] bg-transparent"}`}
                   >
                      {currentQ.id === q.id && !isAnswered && <MapPin className="absolute -top-[20px] left-1/2 -translate-x-1/2 w-4 h-4 text-gray-900 fill-none" />}
                      {isReview && <Bookmark className="absolute -top-[6px] -right-[5px] w-3.5 h-3.5 fill-[#AF2A2E] text-[#AF2A2E] bg-white rounded-full p-[1px] shadow-sm z-10" />}
                      {q.id}
                   </button>
                );
             })}
          </div>
          
          <button 
            onClick={() => {
                if (currentQuestionIndex === questions.length - 1) {
                    if (onFinishModule) onFinishModule();
                    else navigate("/dashboard");
                } else {
                    handleNext();
                }
            }} 
            className="font-bold rounded-full px-12 h-10 shadow transition-colors flex items-center justify-center gap-2 bg-[#3155C6] text-white hover:bg-[#254CCA] shrink-0 text-[15px]"
          >
             {currentQuestionIndex === questions.length - 1 ? "Finish Module" : "Next"}
          </button>
       </footer>

       {/* Exit Exam Modal Overlay (Same implementation) */}
       {isExitModalOpen && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center bg-black/50 p-4" onClick={(e) => { if(e.target === e.currentTarget) setIsExitModalOpen(false); }}>
             <div className="bg-white rounded-lg shadow-2xl w-full max-w-[500px] flex flex-col p-8 relative">
                <button onClick={() => setIsExitModalOpen(false)} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 p-2"><X className="w-5 h-5" /></button>
                <h3 className="text-[22px] font-normal text-gray-800 tracking-tight mb-4">Do You Want to Exit the Exam?</h3>
                <label className="flex items-start gap-4 mb-6 cursor-pointer">
                   <input type="checkbox" className="" checked={isExitChecked} onChange={(e) => setIsExitChecked(e.target.checked)} />
                   <span className="font-bold text-gray-900 text-[15px]">I want to exit</span>
                </label>
                <button onClick={handleExitSubmit} disabled={!isExitChecked} className={`px-8 py-2.5 rounded text-[15px] font-bold ${isExitChecked ? 'bg-[#AF2A2E] text-white' : 'bg-[#F1F5F9] text-gray-400 cursor-not-allowed'}`}>Exit</button>
             </div>
          </div>
       )}
    </div>
  );
}
