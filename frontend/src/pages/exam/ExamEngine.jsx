import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Bookmark, Calculator, HelpCircle, Edit3, MoreVertical, ChevronDown, Clock, ChevronRight, ChevronLeft, X, MinusCircle, User, Zap, LogOut, MapPin } from "lucide-react";
import { useAuth } from "../../context/AuthContext.jsx";
import { useQuery } from "@tanstack/react-query";
import { questionService } from "../../services/question.service.js";
import { attemptService } from "../../services/attempt.service.js";

export function ExamEngine({ moduleConfig, onFinishModule, attemptId, examId, sectionId }) {
  const { user } = useAuth();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0); 
  const [answers, setAnswers] = useState({});
  const [reviewMarks, setReviewMarks] = useState({});
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isTimerHidden, setIsTimerHidden] = useState(false);
  const [timeLeft, setTimeLeft] = useState(moduleConfig ? moduleConfig.time * 60 : 32 * 60);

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
  
  // New State for requested features
  const [struckOptions, setStruckOptions] = useState({});
  const [isMoreMenuOpen, setIsMoreMenuOpen] = useState(false);
  const [isHelpOpen, setIsHelpOpen] = useState(false);
  const [expandedHelpItem, setExpandedHelpItem] = useState('zoom');
  const [isAnnotateOpen, setIsAnnotateOpen] = useState(false);
  const [isExitModalOpen, setIsExitModalOpen] = useState(false);
  const [isExitChecked, setIsExitChecked] = useState(false);
  const [exitReason, setExitReason] = useState("");
  const navigate = useNavigate();

  const handleExitSubmit = () => {
     if (onFinishModule) onFinishModule();
     else navigate("/dashboard"); 
  };

  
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
  
  const mockLength = moduleConfig ? moduleConfig.questions : 27;
  const questions = useMock ? Array.from({ length: mockLength }).map((_, idx) => ({
     _id: `mock-${idx}`,
     id: idx + 1,
     text: "Which of the following contrasts is most developed in the first stanza (lines 1-6)?",
     passage: "James Monroe Whitfield’s poem “The North Star” was published in 1853. It was written for The North Star, a nineteenth-century antislavery newspaper. The North Star was founded and edited by African American abolitionist Frederick Douglass, who had escaped enslavement in Maryland by fleeing to the North.\n\nThe fugitive lifts up his eye\nTo where thy rays illume the sky.\nThat steady, calm, unchanging light,\nThrough dreary wilds and trackless dells,\nDirects his weary steps aright\nTo the bright land where freedom dwells;\nAnd spreads, with sympathizing breast,\nHer aegis over the oppressed;",
     options: [
        "Solitude and society", 
        "Sanctity and irreverence", 
        "Freedom and conformity", 
        "Dark and light"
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
        setIsModalOpen(false);
     }
  };

  const handlePrev = () => {
     if (currentQuestionIndex > 0) {
        setCurrentQuestionIndex(currentQuestionIndex - 1);
        setIsModalOpen(false);
     }
  };

  const toggleReview = async () => {
     const newMarkedState = !isMarked;
     setReviewMarks({
        ...reviewMarks,
        [currentQ.id]: newMarkedState
     });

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
     setAnswers({
        ...answers,
        [currentQ.id]: optStr
     });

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

  const toggleStrike = (e, optStr) => {
     e.stopPropagation(); 
     const currentStruck = struckOptions[currentQ.id] || [];
     if (currentStruck.includes(optStr)) {
        setStruckOptions({...struckOptions, [currentQ.id]: currentStruck.filter(o => o !== optStr)});
     } else {
        setStruckOptions({...struckOptions, [currentQ.id]: [...currentStruck, optStr]});
     }
  };

  const goToQuestion = (idx) => {
     setCurrentQuestionIndex(idx);
     setIsModalOpen(false);
  };

  return (
    <div className="flex flex-col h-full w-full bg-white font-[sans-serif]">
       
       {/* Topmost Black Banner */}
       <div className="w-full bg-[#1A1A1A] text-white py-1 text-center text-sm font-semibold tracking-wide flex justify-between px-6">
          <span>{moduleConfig ? moduleConfig.title.split(":")[0] : "Section 1"}</span>
          <span>{moduleConfig ? moduleConfig.title.split(":")[1].trim() : "Reading and Writing: Module 1"}</span>
          <span></span>
       </div>

       {/* Secondary White Header */}
       <header className="flex flex-row items-center justify-between px-6 py-2 border-b border-[#E2E8F0] relative shrink-0">
          <div className="flex-1">
             <button className="text-[#3155C6] font-bold text-sm flex items-center gap-1 hover:underline">
                Directions <ChevronDown className="w-4 h-4 mt-0.5" />
             </button>
          </div>
          
          <div className="flex-1 flex flex-col items-center justify-center min-h-[44px]">
             {isTimerHidden ? (
                <div className="h-[25px] flex items-center justify-center">
                   <Clock className="w-5 h-5 text-gray-400" />
                </div>
             ) : (
                <span className="font-extrabold text-[#1E293B] text-[17px] leading-tight h-[25px] flex items-center justify-center">
                   {formatTime(timeLeft)}
                </span>
             )}
             <button 
               onClick={() => setIsTimerHidden(!isTimerHidden)}
               className="text-[#3155C6] text-[11px] font-bold flex items-center gap-1 border border-gray-300 rounded-full px-3 py-0.5 mt-0.5 hover:bg-gray-50"
             >
                {isTimerHidden ? "Show timer" : "Hide"}
             </button>
          </div>
          
          <div className="flex-1 flex justify-end items-center gap-6 text-[#64748B]">
             <button 
                onClick={() => setIsAnnotateOpen(!isAnnotateOpen)} 
                className="flex flex-col items-center justify-center text-gray-800 hover:text-[#3155C6] transition-colors"
             >
                <Edit3 className="w-5 h-5"/>
                <span className="text-[10px] font-bold mt-1">Annotate</span>
             </button>
             
             <div className="relative">
                <button 
                   onClick={() => setIsMoreMenuOpen(!isMoreMenuOpen)} 
                   className="flex flex-col items-center justify-center text-gray-800 hover:text-[#3155C6] transition-colors"
                >
                   <MoreVertical className="w-5 h-5"/>
                   <span className="text-[10px] font-bold mt-1">More</span>
                </button>
                
                {/* More Dropdown */}
                {isMoreMenuOpen && (
                   <>
                      <div className="fixed inset-0 z-40" onClick={() => setIsMoreMenuOpen(false)}></div>
                      <div className="absolute right-0 top-full mt-2 w-64 bg-white border border-gray-200 shadow-xl rounded-md z-50 flex flex-col overflow-hidden text-sm">
                        <button className="w-full text-left px-5 py-3 flex items-center gap-3 text-gray-800 hover:bg-gray-50 border-b border-gray-100" onClick={() => { setIsHelpOpen(true); setIsMoreMenuOpen(false); }}>
                           <HelpCircle className="w-4 h-4"/> Help
                        </button>
                        <button className="w-full text-left px-5 py-3 flex items-center gap-3 text-gray-800 hover:bg-gray-50 border-b border-gray-100">
                           <Calculator className="w-4 h-4"/> Shortcuts
                        </button>
                        <button className="w-full text-left px-5 py-3 flex items-center gap-3 text-gray-800 hover:bg-gray-50 border-b border-gray-100">
                           <User className="w-4 h-4"/> Assistive Technology
                        </button>
                        <button className="w-full text-left px-5 py-3 flex items-center gap-3 text-gray-800 hover:bg-gray-50 border-b border-gray-100">
                           <Zap className="w-4 h-4"/> Unscheduled Break
                        </button>
                        <button 
                           onClick={() => { setIsExitModalOpen(true); setIsMoreMenuOpen(false); }}
                           className="w-full text-left px-5 py-3 flex items-center gap-3 text-gray-800 hover:bg-gray-50">
                           <LogOut className="w-4 h-4"/> Exit the Exam
                        </button>
                      </div>
                   </>
                )}
             </div>
          </div>
       </header>

       {/* Practice Banner */}
       <div className="w-full bg-[#1A1A5C] text-white py-0.5 px-4 text-center text-[11px] font-bold tracking-widest uppercase">
         This is a practice test
       </div>

       {/* Main Split Content */}
       <main className="flex flex-1 overflow-hidden relative">
          
          {/* Passage Side */}
          <div className="w-1/2 border-r-2 border-gray-300 relative flex flex-col pt-12 pb-4 bg-white shadow-[inset_-4px_0_12px_rgba(0,0,0,0.02)]">
             <div className="px-12 overflow-y-auto flex-1 scroll-smooth" style={{ scrollbarWidth: 'thin' }}>
                 <div className="text-gray-900 text-[17px] leading-relaxed font-sans pr-4 pb-8 whitespace-pre-wrap">
                     {currentQ.passage || "No reading passage provided for this question."}
                 </div>
             </div>
             
             {/* Annotation Pop-up Bottom Overlay */}
             {isAnnotateOpen && (
                <div className="absolute bottom-0 left-0 right-0 bg-[#2D2926] shadow-xl z-20 flex flex-col border-t border-gray-300">
                   <div className="flex justify-between items-center text-white px-4 py-2 border-b border-gray-600 text-xs font-bold">
                      <span>New Annotation: “That steady, calm, unchanging light,... Directs his weary steps aright”</span>
                      <button onClick={() => setIsAnnotateOpen(false)} className="flex items-center gap-1 hover:text-gray-300">CLOSE <X className="w-4 h-4" /></button>
                   </div>
                   <div className="bg-[#F8F9FA] p-4 flex flex-col gap-4">
                      <div className="flex items-center gap-6 text-sm font-bold text-gray-800">
                         <div className="flex items-center gap-2">
                            Highlight Color: 
                            <div className="w-6 h-6 rounded-full bg-[#FFE58A] border-2 border-black inline-block"></div>
                         </div>
                         <div className="flex items-center gap-2">
                            Underline style: 
                            <div className="w-6 h-6 rounded border border-black flex items-center justify-center underline decoration-dashed font-bold">U</div>
                         </div>
                      </div>
                      
                      <textarea 
                         className="w-full h-24 border border-gray-300 rounded bg-white p-2 text-sm focus:outline-none focus:border-blue-400 resize-none"
                         placeholder="Type your notes here..."
                      ></textarea>
                      
                      <div className="flex gap-4">
                         <button className="bg-[#3155C6] hover:bg-blue-700 text-white font-bold py-2 px-8 rounded-full text-sm shadow">Save</button>
                         <button onClick={() => setIsAnnotateOpen(false)} className="bg-transparent text-gray-800 font-bold py-2 px-4 rounded-full text-sm">Cancel</button>
                      </div>
                   </div>
                </div>
             )}
          </div>

          {/* Question Side */}
          <div className="w-1/2 p-10 overflow-y-auto bg-white flex flex-col relative z-0">
             
             <div className="flex items-center justify-between mb-8 pb-3 border-b border-gray-400 border-dashed relative">
                <div className="flex gap-2 items-center">
                   <div className="bg-[#1E293B] text-white font-extrabold px-3 py-1 text-sm rounded-sm z-10 relative">
                      {currentQ.id}
                   </div>
                   <button 
                     onClick={toggleReview}
                     className="flex items-center gap-2 text-sm font-semibold transition-colors text-gray-600 hover:text-gray-900 group"
                   >
                     {isMarked ? (
                        <Bookmark className="w-4 h-4 fill-red-600 text-red-600 relative z-10" /> 
                     ) : (
                        <Bookmark className="w-4 h-4 relative z-10" /> 
                     )}
                      Mark for Review
                   </button>
                </div>
             </div>

             <div className="font-medium text-[#1E293B] text-lg leading-relaxed mb-6">
                {currentQ.text}
             </div>

             <div className="flex flex-col gap-5 mt-2">
                {["A", "B", "C", "D"].map((letter, idx) => {
                  const optText = currentQ.options[idx];
                  const currentStruckList = struckOptions[currentQ.id] || [];
                  const isStruck = currentStruckList.includes(letter);
                  const isSelected = currentAnswer === letter;
                  
                  return (
                     <div key={letter} className="flex relative items-center justify-between gap-4">
                        <button
                          onClick={() => selectOption(letter)}
                          className={`flex items-center flex-1 rounded-xl border px-4 py-3 text-left transition-all relative ${
                            isSelected 
                              ? "border-[#3155C6] bg-blue-50/50 shadow-[0_0_0_1px_#3155C6]" 
                              : "border-gray-300 bg-white hover:border-gray-400"
                          } outline-none ${isStruck ? 'opacity-50 grayscale pointer-events-none' : ''}`}
                        >
                          <div className={`flex items-center justify-center w-8 h-8 rounded-full border mr-4 shrink-0 font-bold text-sm ${
                             isSelected 
                                ? "border-[#3155C6] text-white bg-[#3155C6]" 
                                : "border-gray-500 text-gray-600 bg-white"
                          } relative`}>
                             {letter}
                          </div>
                          
                          <span className={`text-[16px] relative z-0 ${isSelected ? "text-gray-900 font-semibold" : "text-gray-700"}`}>
                             {optText}
                             {/* Strikethrough line over the text */}
                             {isStruck && <div className="absolute inset-x-[-12px] top-1/2 h-[1.5px] bg-gray-500 -mt-px select-none pointer-events-none"></div>}
                          </span>
                        </button>
                        
                        {/* Strikethrough Toggle Button on the Right */}
                        <div className="shrink-0 w-12 flex justify-center cursor-pointer select-none" onClick={(e) => toggleStrike(e, letter)}>
                           {isStruck ? (
                              <span className="text-gray-600 font-bold text-sm underline hover:text-black">Undo</span>
                           ) : (
                              <div className="relative flex items-center justify-center w-7 h-7 rounded-full border border-gray-400 text-gray-500 font-bold text-xs hover:bg-gray-100">
                                 {letter}
                                 <div className="absolute inset-x-[-4px] top-1/2 h-[1.5px] bg-gray-500 -mt-px pointer-events-none transform -rotate-12"></div>
                              </div>
                           )}
                        </div>
                     </div>
                  );
                })}
             </div>
          </div>
       </main>

       {/* Footer */}
       <footer className="border-t-2 border-dashed border-gray-400 bg-white px-6 py-4 flex flex-row items-center justify-between shrink-0 relative z-30">
          
          <div className="w-1/3 flex items-center">
             <div className="text-gray-800 text-lg font-bold">
                {user?.name || "Bhavana"}
             </div>
          </div>
          
          <div className="w-1/3 flex justify-center relative">
             <button 
                onClick={() => setIsModalOpen(!isModalOpen)}
                className="flex items-center justify-between gap-3 text-white font-bold bg-[#1C1C1E] rounded-md h-10 px-4 hover:bg-black transition-colors"
             >
                Question {currentQ.id} of {questions.length} <ChevronDown className="w-5 h-5 text-gray-400" />
             </button>

             {isModalOpen && (
                <div className="absolute bottom-full mb-4 left-1/2 transform -translate-x-1/2 w-[460px] bg-white rounded-xl shadow-[0_10px_40px_rgba(0,0,0,0.15)] border border-gray-200 overflow-visible z-50">
                   <div className="flex items-start justify-between px-6 pt-5 pb-4 border-b border-gray-200">
                      <h3 className="font-extrabold text-gray-900 text-center w-full text-[17px] leading-snug pr-4 shrink-0">
                         Section 1, Module 1: Reading and Writing<br/>Questions
                      </h3>
                      <button onClick={() => setIsModalOpen(false)} className="text-gray-500 hover:text-gray-900 absolute right-4 top-4">
                         <X className="w-5 h-5" />
                      </button>
                   </div>
                   
                   <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-center gap-8 text-sm text-gray-700">
                      <span className="flex items-center gap-2">
                         <MapPin className="w-4 h-4 fill-none" /> Current
                      </span>
                      <span className="flex items-center gap-2">
                         <div className="w-[18px] h-[18px] border-[1.5px] border-dashed border-gray-500 rounded-[2px]"></div> Unanswered
                      </span>
                      <span className="flex items-center gap-2">
                         <Bookmark className="w-[18px] h-[18px] fill-[#AF2A2E] text-[#AF2A2E]" /> For Review
                      </span>
                   </div>

                   <div className="px-8 py-8 pt-10">
                      <div className="grid grid-cols-10 gap-x-2 gap-y-4 mb-4">
                         {questions.map((q, i) => {
                            const isAnswered = !!answers[q.id];
                            const isCurrent = currentQuestionIndex === i;
                            const isReview = !!reviewMarks[q.id];
                            
                            return (
                               <div key={q.id} className="relative flex justify-center mt-1">
                                  {isCurrent && (
                                     <MapPin className="absolute -top-[22px] left-1/2 -translate-x-1/2 w-4 h-4 text-gray-900 fill-none" />
                                  )}
                                  
                                  {isReview && (
                                     <Bookmark className={`absolute -top-[8px] -right-[6px] w-[14px] h-[14px] fill-[#AF2A2E] text-[#AF2A2E] z-10`} />
                                  )}
                                  
                                  <button 
                                     onClick={() => goToQuestion(i)} 
                                     className={`w-7 h-8 flex items-center justify-center font-bold text-[15px] select-none ${
                                        isAnswered 
                                          ? "bg-[#3155C6] text-white rounded-[2px]" 
                                          : "bg-transparent text-[#3155C6] border-[1.5px] border-dashed border-gray-500 rounded-[2px]"
                                     }`}
                                  >
                                     {q.id}
                                  </button>
                               </div>
                            );
                         })}
                      </div>
                      
                      <div className="flex justify-center mt-8 mb-2">
                         <button className="text-[#3155C6] font-bold text-[15px] border-[2px] border-[#3155C6] rounded-full px-8 py-1.5 hover:bg-blue-50 transition-colors">
                            Go to Review Page
                         </button>
                      </div>
                   </div>
                   
                   <div className="absolute -bottom-2.5 left-1/2 transform -translate-x-1/2 w-5 h-5 bg-white border-b border-r border-gray-200 rotate-45 z-0"></div>
                </div>
             )}
          </div>
          
          <div className="w-1/3 flex justify-end gap-3">
              <button 
                 onClick={() => {
                     if (currentQuestionIndex === questions.length - 1) {
                         if (onFinishModule) onFinishModule();
                     } else {
                         handleNext();
                     }
                 }}
                 className="font-bold rounded-full px-8 h-10 shadow transition-colors flex items-center justify-center gap-2 bg-[#3155C6] text-white hover:bg-[#254CCA]"
              >
                 {currentQuestionIndex === questions.length - 1 ? "Finish Module" : "Next"}
              </button>
          </div>
       </footer>

       {/* Help Modal Overlay */}
       {isHelpOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4" onClick={(e) => { if(e.target === e.currentTarget) setIsHelpOpen(false); }}>
             <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl flex flex-col max-h-[90vh] relative overflow-hidden animate-in fade-in zoom-in duration-200">
                <div className="flex justify-between items-end px-8 pt-8 pb-4 border-b border-gray-200">
                   <h3 className="text-3xl font-extrabold text-gray-900">Help</h3>
                   <div className="flex items-center gap-4">
                      <div className="flex items-center gap-2 text-xs font-bold text-gray-800 tracking-wide mr-2">
                         <span className="hover:underline cursor-pointer">Expand</span> 
                         <span className="hover:underline cursor-pointer">Collapse</span>
                      </div>
                      <button onClick={() => setIsHelpOpen(false)} className="hover:bg-gray-100 p-1 rounded-full"><X className="w-6 h-6 text-gray-800" /></button>
                   </div>
                </div>
                
                <div className="px-8 py-4 flex flex-col gap-4 overflow-y-auto">
                   
                   {/* Zoom In/Out Accordion */}
                   <div className="border-b border-gray-200">
                     <button onClick={() => setExpandedHelpItem(expandedHelpItem === 'zoom' ? null : 'zoom')} className="w-full py-4 flex justify-between items-center text-left hover:bg-gray-50 px-2 rounded">
                        <span className="font-semibold text-lg text-gray-700">Zoom In/Out</span>
                        <span className="text-2xl font-normal text-gray-400">{expandedHelpItem === 'zoom' ? '−' : '+'}</span>
                     </button>
                     {expandedHelpItem === 'zoom' && (
                        <div className="pb-4 px-2 text-gray-700 leading-relaxed max-w-lg space-y-4 text-[15px]">
                           <div className="bg-gray-50 border border-gray-100 rounded p-4">
                              <p className="font-medium mb-3">Use keyboard shortcuts to zoom in or out on laptops and pinch to zoom on tablets.</p>
                              <p>Windows and Chromebooks: <strong className="text-black">Control + Plus (+)</strong> to zoom in and <strong className="text-black">Control + Minus (-)</strong> to zoom out.</p>
                           </div>
                           <div className="bg-gray-50 border border-gray-100 rounded p-4">
                              <p>Mac: <strong className="text-black">Command + Plus (+)</strong> to zoom in and <strong className="text-black">Command + Minus (-)</strong> to zoom out.</p>
                           </div>
                        </div>
                     )}
                   </div>
                   
                   {/* Testing Timers Accordion */}
                   <div className="border-b border-gray-200">
                     <button onClick={() => setExpandedHelpItem(expandedHelpItem === 'timers' ? null : 'timers')} className="w-full py-4 flex justify-between items-center text-left hover:bg-gray-50 px-2 rounded">
                        <span className="font-semibold text-lg text-gray-700">Testing Timers</span>
                        <span className="text-2xl font-normal text-gray-400">{expandedHelpItem === 'timers' ? '−' : '+'}</span>
                     </button>
                   </div>

                   {/* Annotation Tool Accordion */}
                   <div className="border-b border-gray-200">
                     <button onClick={() => setExpandedHelpItem(expandedHelpItem === 'Annotation' ? null : 'Annotation')} className="w-full py-4 flex justify-between items-center text-left hover:bg-gray-50 px-2 rounded">
                        <span className="font-semibold text-lg text-gray-700">Annotation Tool</span>
                        <span className="text-2xl font-normal text-gray-400">{expandedHelpItem === 'Annotation' ? '−' : '+'}</span>
                     </button>
                   </div>

                   {/* Question Menu Accordion */}
                   <div className="border-b border-gray-200">
                     <button onClick={() => setExpandedHelpItem(expandedHelpItem === 'Question' ? null : 'Question')} className="w-full py-4 flex justify-between items-center text-left hover:bg-gray-50 px-2 rounded">
                        <span className="font-semibold text-lg text-gray-700">Question Menu</span>
                        <span className="text-2xl font-normal text-gray-400">{expandedHelpItem === 'Question' ? '−' : '+'}</span>
                     </button>
                     {expandedHelpItem === 'Question' && (
                        <div className="pb-4 px-2 text-gray-700 leading-relaxed max-w-lg space-y-4 text-[15px]">
                           <div className="bg-gray-50 border border-gray-100 rounded p-4">
                              <p>At the bottom of each testing screen, you'll find a menu that allows you to navigate to any question in the section. You'll see which questions you've answered, which you haven't, and any that you've marked for review.</p>
                           </div>
                        </div>
                     )}
                   </div>

                   {/* No Penalty ... Accordion */}
                   <div className="border-b border-gray-200">
                     <button className="w-full py-4 flex justify-between items-center text-left hover:bg-gray-50 px-2 rounded">
                        <span className="font-semibold text-lg text-gray-700">No Penalty for Guessing</span>
                        <span className="text-2xl font-normal text-gray-400">+</span>
                     </button>
                   </div>

                   {/* Restarting the App Accordion */}
                   <div className="border-b border-gray-200">
                     <button onClick={() => setExpandedHelpItem(expandedHelpItem === 'Restart' ? null : 'Restart')} className="w-full py-4 flex justify-between items-center text-left hover:bg-gray-50 px-2 rounded">
                        <span className="font-semibold text-lg text-gray-700">Restarting the App</span>
                        <span className="text-2xl font-normal text-gray-400">{expandedHelpItem === 'Restart' ? '−' : '+'}</span>
                     </button>
                     {expandedHelpItem === 'Restart' && (
                        <div className="pb-4 px-2 text-gray-700 leading-relaxed max-w-lg space-y-4 text-[15px]">
                           <div className="bg-gray-50 border border-gray-100 rounded p-4">
                              <p>If the exam app crashes during your exam, just relaunch it and hit <strong className="text-black">Resume Testing</strong> to get back to the question you were on. The testing timer will be paused until you resume testing.</p>
                           </div>
                        </div>
                     )}
                   </div>

                   <div className="border-b border-gray-200">
                     <button className="w-full py-4 flex justify-between items-center text-left hover:bg-gray-50 px-2 rounded">
                        <span className="font-semibold text-lg text-gray-700">Submitting Your Answers</span>
                        <span className="text-2xl font-normal text-gray-400">+</span>
                     </button>
                   </div>

                   <div className="border-b border-gray-200">
                     <button className="w-full py-4 flex justify-between items-center text-left hover:bg-gray-50 px-2 rounded">
                        <span className="font-semibold text-lg text-gray-700">Exiting the App on a Chromebook</span>
                        <span className="text-2xl font-normal text-gray-400">+</span>
                     </button>
                   </div>

                </div>

                <div className="p-6 flex justify-end">
                   <button onClick={() => setIsHelpOpen(false)} className="bg-[#FFC627] hover:bg-[#E5B223] text-[#1E293B] font-extrabold px-10 py-2.5 rounded-full shadow-sm text-sm tracking-wide">
                      Close
                   </button>
                </div>
             </div>
          </div>
       )}

       {/* Exit Exam Modal Overlay */}
       {isExitModalOpen && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center bg-black/50 p-4" onClick={(e) => { if(e.target === e.currentTarget) setIsExitModalOpen(false); }}>
             <div className="bg-white rounded-lg shadow-2xl w-full max-w-[500px] flex flex-col overflow-hidden animate-in fade-in zoom-in duration-200 p-8 pt-10 relative">
                
                <button onClick={() => setIsExitModalOpen(false)} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 p-2"><X className="w-5 h-5" /></button>
                
                <div className="flex items-center gap-4 mb-6">
                   <div className="w-9 h-9 rounded-full bg-[#AF2A2E] flex items-center justify-center text-white font-bold text-xl leading-none shrink-0 drop-shadow-sm font-serif">!</div>
                   <h3 className="text-[22px] font-normal text-gray-800 tracking-tight">Do You Want to Exit the Exam?</h3>
                </div>
                
                <p className="text-gray-700 mb-6 text-[15px]">Testing time will keep counting down while you're away.</p>
                
                <label className="flex items-start gap-4 mb-8 cursor-pointer group">
                   <div className={`w-5 h-5 rounded border mt-0.5 flex items-center justify-center shrink-0 transition-colors bg-white ${isExitChecked ? 'border-[#3155C6]' : 'border-gray-400 group-hover:border-gray-600'}`}>
                      {isExitChecked && (
                         <div className="w-5 h-5 bg-[#e8eaf6] border-2 border-[#3155C6] rounded flex items-center justify-center">
                            <span className="text-[#3155C6] text-sm font-extrabold leading-none mb-0.5">✓</span>
                         </div>
                      )}
                   </div>
                   <input type="checkbox" className="hidden" checked={isExitChecked} onChange={(e) => setIsExitChecked(e.target.checked)} />
                   <span className="font-bold text-gray-900 text-[15px]">I want to exit, and I know I'll lose testing time.</span>
                </label>
                
                <div className="flex flex-col gap-2 mb-8">
                   <label className="text-gray-700 text-[15px]">Please tell us why you're exiting the exam.</label>
                   <textarea 
                      value={exitReason}
                      onChange={(e) => setExitReason(e.target.value)}
                      className="w-full h-[100px] border border-gray-300 rounded-lg p-3 text-sm focus:outline-none focus:border-[#3155C6] focus:ring-1 focus:ring-[#3155C6] resize-none"
                   ></textarea>
                </div>
                
                <div className="flex justify-end gap-3 items-center">
                   <button onClick={() => setIsExitModalOpen(false)} className="text-[#3155C6] font-bold px-6 py-2.5 text-[15px] hover:bg-blue-50 rounded-full transition-colors mr-2">Cancel</button>
                   <button 
                      onClick={handleExitSubmit}
                      disabled={!isExitChecked}
                      className={`px-8 py-2.5 rounded-full text-[15px] font-bold transition-all ${isExitChecked ? 'bg-[#AF2A2E] text-white hover:bg-red-800 shadow' : 'bg-[#F1F5F9] text-gray-400 cursor-not-allowed'}`}
                   >
                      Exit
                   </button>
                </div>
             </div>
          </div>
       )}
    </div>
  );
}
