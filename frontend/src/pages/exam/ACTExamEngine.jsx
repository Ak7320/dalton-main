import React, { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { questionService } from "../../services/question.service.js";
import { attemptService } from "../../services/attempt.service.js";
import { Wrench, MonitorSmartphone, Bookmark, ChevronLeft, ChevronRight, Clock, EyeOff } from "lucide-react";

export function ACTExamEngine({ sectionName, onFinishModule, moduleConfig, onToggleCalculator, attemptId, examId, sectionId }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [reviewMarks, setReviewMarks] = useState({});
  const [timeLeft, setTimeLeft] = useState(moduleConfig.time * 60);
  const [hideTime, setHideTime] = useState(false);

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
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    if (h > 0) return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
    return `00:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const { data: realQuestionsArray, isLoading } = useQuery({
     queryKey: ["act-questions", examId, sectionId],
     queryFn: () => questionService.getQuestionsBySection(examId, sectionId),
     enabled: !!examId && !!sectionId
  });

  const mappedApiQuestions = realQuestionsArray?.questions?.map((q, idx) => ({
     _id: q._id,
     id: idx + 1,
     text: q.question || q.text,
     passage: q.passage || "",
     options: q.options
  })) || [];

  const useMock = mappedApiQuestions.length === 0;
  
  const mockLength = moduleConfig.questions;
  const questions = useMock ? Array.from({ length: mockLength }).map((_, idx) => ({
     _id: `mock-act-${idx}`,
     id: idx + 1,
     text: "The narrator of the passage characterizes the time trial in Houston as:",
     passage: "LITERARY NARRATIVE: This passage is adapted from the essay \"Rough Water\" by David McGlynn (©2008 by David McGlynn).\n\nOne of my best races could hardly be called a race at all. I was a senior in high school, gunning to qualify for the USA Junior Nationals. The previous summer I had missed the cut by less than a second in the mile, and just the day before, at my high school regional meet, I had come within three-tenths of a second in the 500-yard freestyle. The qualification time was 4:39.69; I swam a 4:39.95. The next day, Sunday, I drove with my mother to the far side of Houston where a time trial was being held—an informal, unadvertised event thrown together at the last minute.",
     options: [
        "one long sprint in which swimmers attempted to improve their times.",
        "a meet advertised as a way to qualify for the Junior Nationals.",
        "a regional meet that featured only the 500-yard freestyle and 1,000-yard freestyle.",
        "an informal swimming event put together at the last minute."
     ],
  })) : mappedApiQuestions;

  const currentQ = questions[currentIndex] || questions[0];
  const isMarked = reviewMarks[currentQ?.id] || false;
  const currentAnswer = answers[currentQ?.id];

  if (isLoading) {
     return <div className="h-screen w-full flex items-center justify-center bg-[#f4f4f4]"><div className="w-8 h-8 rounded-full border-4 border-gray-300 border-t-[#00386b] animate-spin"></div></div>;
  }

  const toggleReview = async () => {
    const newState = !isMarked;
    setReviewMarks({...reviewMarks, [currentQ.id]: newState});
    if (!useMock && currentQ._id && attemptId) {
       const optionIndex = currentQ.options.indexOf(currentAnswer) !== -1 ? currentQ.options.indexOf(currentAnswer) : 0;
       try {
           await attemptService.saveAnswer(attemptId, { questionId: currentQ._id, selectedAnswer: optionIndex, markedForReview: newState });
       } catch (e) {}
    }
  };

  const selectOption = async (optStr) => {
    setAnswers({...answers, [currentQ.id]: optStr});
    if (!useMock && currentQ._id && attemptId) {
       const optionIndex = currentQ.options.indexOf(optStr);
       try {
           await attemptService.saveAnswer(attemptId, { questionId: currentQ._id, selectedAnswer: optionIndex, markedForReview: isMarked });
       } catch (e) {}
    }
  };

  const calcAnswered = () => Object.keys(answers).length;

  return (
    <div className="flex flex-col h-screen w-full bg-[#E5E5E5] font-sans selection:bg-[#00386b] selection:text-white overflow-hidden">
      
      {/* Top OS-level header simulation */}
      <div className="w-full bg-[#1A1A1A] py-1 px-4 text-gray-400 text-xs flex justify-between tracking-widest uppercase">
          <span>ACT Exam</span>
      </div>

      {/* Main ACT Blue Header */}
      <header className="w-full bg-[#0D2D50] text-[#DCE7F3] h-16 flex items-center justify-between px-6 shrink-0 shadow-md z-20">
         <div className="flex items-center">
            <h1 className="text-4xl font-extrabold tracking-tighter text-white mr-16" style={{fontFamily: "Arial Black", letterSpacing: "-0.05em"}}>
               ACT<span className="text-[12px] font-normal align-top leading-[10px] ml-1">®</span>
            </h1>

            <div className="flex items-center gap-8 font-bold text-sm">
               <button onClick={onToggleCalculator} className="flex items-center gap-2 hover:text-white group">
                  <Wrench className="w-4 h-4 group-hover:text-white text-gray-300"/> 
                  TOOLS <span className="text-[10px]">▼</span>
               </button>
               <button className="flex items-center gap-2 hover:text-white group">
                  <MonitorSmartphone className="w-4 h-4 group-hover:text-white text-gray-300"/> 
                  CONTRAST <span className="text-[10px]">▼</span>
               </button>
            </div>
         </div>

         <div className="flex items-center gap-6 font-bold text-sm tracking-wide">
            <div className="text-gray-300 text-xs border-r border-gray-600 pr-6">
                ANSWERED <span className="text-white ml-2 text-sm">{calcAnswered()} of {questions.length}</span>
            </div>
            <div className="flex items-center gap-3">
               <span className="text-gray-300 text-xs text-right">TOTAL TIME LEFT<br/>
                  <span className="text-white text-base">
                     {!hideTime ? formatTime(timeLeft) : "--:--:--"}
                  </span>
               </span>
               <button onClick={() => setHideTime(!hideTime)} className="ml-2 hover:bg-white/10 p-1.5 rounded transition">
                  <EyeOff className="w-5 h-5 text-gray-300"/>
               </button>
            </div>
         </div>
      </header>

      {/* Sub Header for Item selection */}
      <div className="w-full bg-white h-12 flex items-center justify-between px-6 border-b-2 border-gray-200 shrink-0 z-10 shadow-[0_2px_10px_rgba(0,0,0,0.02)]">
         <button className="border border-yellow-700 bg-yellow-50 text-yellow-900 font-bold px-3 py-1 flex items-center text-[15px]">
            Item {currentQ.id}
         </button>
         
         <button onClick={toggleReview} className={`flex items-center gap-2 font-bold text-sm ${isMarked ? 'text-red-600' : 'text-gray-500 hover:text-gray-800'}`}>
            <Bookmark className={`w-4 h-4 ${isMarked ? 'fill-red-600' : ''}`}/> FLAG
         </button>
      </div>

      {/* Main Split Content */}
      <main className="flex-1 flex overflow-hidden max-w-[1400px] w-full mx-auto relative mt-2 bg-white shadow-sm border border-gray-200">
         
         {/* Left Side: Passage */}
         {moduleConfig.hasPassage && (
            <div className="w-1/2 h-full overflow-y-auto border-r-[12px] border-gray-200 p-8 pt-6 relative" style={{ scrollbarWidth: 'thin' }}>
                <h2 className="text-3xl font-medium text-gray-900 mb-6 font-serif tracking-tight">Passage</h2>
                <div className="text-[15px] leading-relaxed text-black font-serif whitespace-pre-wrap">
                   {currentQ.passage || "No passage provided for this question."}
                </div>
            </div>
         )}
         
         {/* Right Side: Question */}
         <div className={`${moduleConfig.hasPassage ? 'w-1/2' : 'w-full max-w-[800px] mx-auto'} h-full overflow-y-auto p-10 pt-8`}>
             <h2 className="text-2xl text-gray-700 font-sans mb-6 font-medium">Question {currentQ.id} of {questions.length}</h2>
             
             <p className="text-[16px] text-gray-900 mb-8 font-sans leading-relaxed">
                {currentQ.text}
             </p>
             
             <div className="flex flex-col gap-5 pl-2">
                {["A", "B", "C", "D"].map((letter, i) => {
                   const optText = currentQ.options[i];
                   const isSelected = currentAnswer === optText;
                   return (
                      <label key={i} className="flex items-start gap-4 cursor-pointer group pb-1">
                         <div className="mt-[2px]">
                            <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${isSelected ? 'border-gray-800' : 'border-gray-500 group-hover:border-gray-800'}`}>
                               {isSelected && <div className="w-2.5 h-2.5 rounded-full bg-gray-800"></div>}
                            </div>
                         </div>
                         <span className="text-[15px] text-gray-900 leading-snug pt-0.5">{optText}</span>
                      </label>
                   );
                })}
             </div>
         </div>
      </main>

      {/* Footer Navigation */}
      <footer className="w-full bg-white h-16 flex items-center justify-end px-10 border-t border-gray-200 shrink-0 shadow-[0_-2px_8px_rgba(0,0,0,0.02)]">
         <div className="flex items-center gap-8 font-extrabold text-[#7A7A7A] text-[15px]">
            <button 
               onClick={() => setCurrentIndex(Math.max(0, currentIndex - 1))}
               className={`flex items-center gap-1 ${currentIndex === 0 ? 'opacity-30 cursor-not-allowed' : 'hover:text-black transition-colors'}`}
            >
               <ChevronLeft className="w-4 h-4 stroke-[3px]"/> PREV
            </button>
            <button 
               onClick={() => {
                  if (currentIndex === questions.length - 1) {
                     if (onFinishModule) onFinishModule();
                  } else {
                     setCurrentIndex(currentIndex + 1);
                  }
               }}
               className="flex items-center gap-1 hover:text-black transition-colors"
            >
               NEXT <ChevronRight className="w-4 h-4 stroke-[3px]"/>
            </button>
         </div>
      </footer>
      
    </div>
  );
}
