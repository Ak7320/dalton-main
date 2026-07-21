import React, { useState, useEffect } from "react";
import { Bookmark, Calculator, HelpCircle, Edit3, MoreVertical, ChevronDown, Clock, ChevronRight, ChevronLeft } from "lucide-react";

export function ExamEngine() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(2); // Start at index 2 (Question 3) for demo
  const [answers, setAnswers] = useState({});
  const [reviewMarks, setReviewMarks] = useState({});
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Generate 27 mock questions
  const totalQuestions = 27;
  const questions = Array.from({ length: totalQuestions }).map((_, idx) => ({
     id: idx + 1,
     text: "Which choice completes the text with the most logical and precise word or phrase?",
     options: ["haphazard", "premeditated", "linear", "predictable"],
  }));

  const currentQ = questions[currentQuestionIndex];
  const isMarked = reviewMarks[currentQ.id] || false;
  const currentAnswer = answers[currentQ.id];

  const handleNext = () => {
     if (currentQuestionIndex < totalQuestions - 1) {
        setCurrentQuestionIndex(currentQuestionIndex + 1);
        setIsModalOpen(false);
     }
  };

  const handlePrev = () => {
     if (currentQuestionIndex > 0) {
        setCurrentQuestionIndex(currentQuestionIndex - 1);
        setIsModalOpen(false);
     }
  };

  const toggleReview = () => {
     setReviewMarks({
        ...reviewMarks,
        [currentQ.id]: !isMarked
     });
  };

  const selectOption = (optStr) => {
     setAnswers({
        ...answers,
        [currentQ.id]: optStr
     });
  };

  const goToQuestion = (idx) => {
     setCurrentQuestionIndex(idx);
     setIsModalOpen(false);
  };

  return (
    <div className="flex flex-col h-full w-full bg-white font-[sans-serif]">
       
       {/* Topmost Black Banner */}
       <div className="w-full bg-[#1A1A1A] text-white py-1 text-center text-sm font-semibold tracking-wide">
          Reading and Writing: Module 1
       </div>

       {/* Secondary White Header */}
       <header className="flex flex-row items-center justify-between px-6 py-2 border-b border-[#E2E8F0] relative shrink-0">
          <div className="flex-1">
             <button className="text-[#3155C6] font-bold text-sm flex items-center gap-1 hover:underline">
                Directions <ChevronDown className="w-4 h-4 mt-0.5" />
             </button>
          </div>
          
          <div className="flex-1 flex flex-col items-center justify-center">
             <span className="font-extrabold text-[#1E293B] text-[17px] leading-tight">32:15</span>
             <button className="text-[#3155C6] text-xs font-medium flex items-center gap-1 hover:underline">
                <Clock className="w-3 h-3" /> Hide timer
             </button>
          </div>
          
          <div className="flex-1 flex justify-end items-center gap-4 text-[#64748B]">
             <button className="w-8 h-8 rounded hover:bg-gray-100 flex items-center justify-center transition-colors"><Calculator className="w-5 h-5"/></button>
             <button className="w-8 h-8 rounded hover:bg-gray-100 flex items-center justify-center transition-colors"><HelpCircle className="w-5 h-5"/></button>
             <button className="w-8 h-8 rounded hover:bg-gray-100 flex items-center justify-center transition-colors"><Edit3 className="w-5 h-5"/></button>
             <button className="w-8 h-8 rounded hover:bg-gray-100 flex items-center justify-center transition-colors"><MoreVertical className="w-5 h-5"/></button>
          </div>
       </header>

       {/* Practice Banner */}
       <div className="w-full bg-[#1A1A5C] text-white py-0.5 px-4 text-center text-[11px] font-bold tracking-widest uppercase">
         This is a practice test
       </div>

       {/* Main Split Content */}
       <main className="flex flex-1 overflow-hidden">
          
          {/* Passage Side */}
          <div className="w-1/2 border-r-2 border-[#E2E8F0] p-10 overflow-y-auto">
             <div className="prose max-w-none text-gray-900 text-[17px] leading-[2.2] font-serif pr-4">
                 Set in a world where science fiction tropes exist as everyday realities, Charles Yu's 2010 novel <em>How to Live Safely in a Science Fictional Universe</em> traces a time traveler's quest to find his father. Because the journey at the novel's center is so ______, with the protagonist ricocheting chaotically across time, the reader often wonders whether the pair will ever be reunited.
             </div>
          </div>

          {/* Question Side */}
          <div className="w-1/2 p-10 overflow-y-auto bg-white flex flex-col">
             
             <div className="flex items-center justify-between mb-8 pb-3 border-b border-gray-100 border-dashed">
                <div className="bg-[#1E293B] text-white font-extrabold px-3 py-1 text-sm rounded-sm">
                   {currentQ.id}
                </div>
                <button 
                  onClick={toggleReview}
                  className="flex items-center gap-2 text-sm font-semibold transition-colors text-gray-500 hover:text-gray-900 group"
                >
                   <Bookmark className={`w-4 h-4 transition-colors ${isMarked ? "fill-red-600 text-red-600" : "group-hover:text-gray-900"}`} /> 
                   Mark for Review
                </button>
             </div>

             <div className="font-bold text-[#1E293B] text-lg leading-relaxed mb-6">
                {currentQ.text}
             </div>

             <div className="flex flex-col gap-3">
                {["A", "B", "C", "D"].map((letter, idx) => {
                  const optText = currentQ.options[idx];
                  const isSelected = currentAnswer === letter;
                  
                  return (
                     <button
                       key={letter}
                       onClick={() => selectOption(letter)}
                       className={`flex items-center w-full rounded-lg border-2 px-4 py-3.5 text-left transition-all ${
                         isSelected 
                           ? "border-[#1E293B] bg-white ring-1 ring-[#1E293B]" 
                           : "border-gray-200 bg-white hover:border-gray-400"
                       }`}
                     >
                       <div className={`flex items-center justify-center w-7 h-7 rounded-full border-2 mr-4 shrink-0 font-bold text-sm ${
                          isSelected 
                             ? "border-[#1E293B] text-[#1E293B]" 
                             : "border-gray-400 text-gray-500"
                       }`}>
                          {letter}
                       </div>
                       <span className={`text-[17px] ${isSelected ? "text-[#1E293B] font-semibold" : "text-gray-700"}`}>
                          {optText}
                       </span>
                     </button>
                  );
                })}
             </div>
          </div>
       </main>

       {/* Footer */}
       <footer className="border-t-2 border-dashed border-gray-300 bg-[#F8FAFC] px-6 py-4 flex flex-row items-center justify-between shrink-0 relative">
          
          <div className="w-1/3 flex items-center">
             <div className="text-gray-400 text-sm font-semibold blur-[3px] select-none">
                Student Name
             </div>
          </div>
          
          <div className="w-1/3 flex justify-center relative">
             <button 
                onClick={() => setIsModalOpen(!isModalOpen)}
                className="flex items-center justify-between gap-4 text-white font-bold bg-[#1C1C1E] rounded-md h-12 px-5 hover:bg-black transition-colors"
             >
                Question {currentQ.id} of {totalQuestions} <ChevronDown className="w-5 h-5 text-gray-400" />
             </button>

             {isModalOpen && (
               <div className="absolute bottom-full mb-4 left-1/2 transform -translate-x-1/2 w-[380px] bg-white rounded-xl shadow-[0_10px_40px_rgba(0,0,0,0.15)] border border-gray-200 overflow-visible z-50">
                  <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
                     <h3 className="font-extrabold text-gray-900 mx-auto text-sm tracking-wide">Section 1, Module 1: Reading and Writing</h3>
                  </div>
                  <div className="px-6 py-5">
                     <div className="flex items-center justify-center gap-6 mb-6 pb-5 border-b border-gray-100 text-xs text-gray-600">
                        <span className="flex items-center gap-1.5 font-bold"><div className="w-3 h-3 rounded-full border border-black relative"><div className="absolute inset-0 m-auto w-1.5 h-1.5 bg-black rounded-full"></div></div> Current</span>
                        <span className="flex items-center gap-1.5 font-bold"><div className="w-4 h-4 border border-dashed border-gray-400"></div> Unanswered</span>
                        <span className="flex items-center gap-1.5 font-bold"><Bookmark className="w-4 h-4 fill-red-600 text-red-600" /> For Review</span>
                     </div>
                     <div className="grid grid-cols-7 gap-3 mb-6">
                        {questions.map((q, i) => {
                           const qNum = q.id;
                           const isCurrent = qNum === currentQ.id;
                           const isMarkedReview = reviewMarks[qNum];
                           const isAnswered = !!answers[qNum];

                           let boxStyle = "border border-dashed border-gray-400 text-gray-500 bg-white hover:bg-gray-50";
                           if (isAnswered) boxStyle = "bg-[#3155C6] text-white border-transparent hover:bg-[#254CCA]";
                           if (isCurrent && !isAnswered) boxStyle = "border border-dashed border-gray-400 text-gray-500 bg-white";
                           
                           return (
                             <button 
                               key={qNum} 
                               onClick={() => goToQuestion(i)}
                               className={`w-9 h-9 rounded-sm flex items-center justify-center text-xs font-bold transition-all relative ${boxStyle}`}
                             >
                               {qNum}
                               {isCurrent && (
                                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full border border-black bg-white z-10">
                                     <div className="absolute inset-0 w-1.5 h-1.5 m-auto bg-black rounded-full" />
                                  </div>
                               )}
                               {isMarkedReview && (
                                  <Bookmark className="w-4 h-4 fill-red-600 text-red-600 absolute -top-1.5 -right-1.5 drop-shadow-sm scale-75 z-0" />
                               )}
                             </button>
                           )
                        })}
                     </div>
                     <div className="flex justify-center border-t border-gray-100 pt-5">
                        <button className="text-[#3155C6] font-bold text-sm bg-white border-2 border-[#3155C6] rounded-full px-8 py-2 hover:bg-blue-50 transition-colors">
                           Go to Review Page
                        </button>
                     </div>
                  </div>
                  
                  {/* Arrow Pointing to button */}
                  <div className="absolute -bottom-2.5 left-1/2 transform -translate-x-1/2 w-5 h-5 bg-white border-b border-r border-gray-200 rotate-45 z-0 shadow-[4px_4px_5px_rgba(0,0,0,0.03)]"></div>
               </div>
             )}
          </div>
          
          <div className="w-1/3 flex justify-end gap-3">
             <button 
                onClick={handlePrev}
                disabled={currentQuestionIndex === 0}
                className={`font-bold rounded-full px-8 h-12 shadow transition-colors flex items-center justify-center gap-2 ${
                  currentQuestionIndex === 0 ? "bg-gray-300 text-gray-500 cursor-not-allowed" : "bg-[#3155C6] text-white hover:bg-[#254CCA]"
                }`}
             >
                <ChevronLeft className="w-4 h-4 ml-[-4px]" /> Back
             </button>
             <button 
                onClick={handleNext}
                disabled={currentQuestionIndex === totalQuestions - 1}
                className={`font-bold rounded-full px-8 h-12 shadow transition-colors flex items-center justify-center gap-2 ${
                  currentQuestionIndex === totalQuestions - 1 ? "bg-gray-300 text-gray-500 cursor-not-allowed" : "bg-[#3155C6] text-white hover:bg-[#254CCA]"
                }`}
             >
                Next <ChevronRight className="w-4 h-4 mr-[-4px]" />
             </button>
          </div>
       </footer>
    </div>
  );
}
