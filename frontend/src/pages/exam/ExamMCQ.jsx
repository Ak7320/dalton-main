import React, { useState, useEffect, useRef } from "react";
import { mockQuestions } from "../../data/apMockQuestions.js";
import { useNavigate, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { attemptService } from "../../services/attempt.service.js";
import { questionService } from "../../services/question.service.js";
import { 
   Bookmark, ChevronLeft, ChevronRight, EyeOff, LayoutGrid,
   BatteryMedium, MoreVertical, Edit3, ChevronUp, ChevronDown, X,
   ChevronsRightLeft, Trash2, PlusSquare, HelpCircle, Calculator, User, Zap, LogOut, MapPin
} from "lucide-react";
import { AntiCheatGuard } from "../../components/AntiCheatGuard.jsx";

export function ExamMCQ() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const { data: attemptData, isLoading: isLoadingAttempt } = useQuery({
     queryKey: ["attempt", id],
     queryFn: () => attemptService.getAttempt(id),
     enabled: !!id
  });

  const attempt = attemptData?.attempt;
  const exam = attempt?.examId;
  const mcqSection = exam?.sections?.find(s => s.name === "Section I - Multiple Choice");
  
  const { data: questionsData, isLoading: isLoadingQuestions } = useQuery({
     queryKey: ["questions", exam?._id, mcqSection?._id],
     queryFn: () => questionService.getQuestionsBySection(exam._id, mcqSection._id),
     enabled: !!exam?._id && !!mcqSection?._id
  });

  const realQuestions = questionsData?.questions?.map((q, idx) => ({
      _id: q._id,
      id: idx + 1,
      type: "mcq",
      text: q.question,
      passage: q.passage || "",
      options: q.options || [],
      questionId: q._id
  })) || [];

  const [timeLeft, setTimeLeft] = useState(60 * 60); // 1 hour
  const [hideTime, setHideTime] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [reviewMarks, setReviewMarks] = useState({});
  const [eliminated, setEliminated] = useState({});
  
  const [showDirections, setShowDirections] = useState(true);
  const [showNav, setShowNav] = useState(false);
  const [examStarted, setExamStarted] = useState(false);
  
  const [showNotesPanel, setShowNotesPanel] = useState(false);
  const [isMoreMenuOpen, setIsMoreMenuOpen] = useState(false);
  
  const [showReviewScreen, setShowReviewScreen] = useState(false);
  const [isHelpOpen, setIsHelpOpen] = useState(false);
  const [expandedHelpItem, setExpandedHelpItem] = useState('zoom');
  
  const [isExitModalOpen, setIsExitModalOpen] = useState(false);
  const [isExitChecked, setIsExitChecked] = useState(false);
  const [exitReason, setExitReason] = useState("");
  
  const handleExitSubmit = () => {
     navigate(`/exam/frq/${id || 'mock-id'}`); 
  };
  
  const [leftWidth, setLeftWidth] = useState(50);
  const isDragging = useRef(false);
  const passageRef = useRef(null);

  const [passages, setPassages] = useState({});
  const [notes, setNotes] = useState({});
  const [selectionContext, setSelectionContext] = useState(null);
  
  useEffect(() => {
    const handleSelectionChange = () => {
       const selection = window.getSelection();
       if (!selection || selection.isCollapsed) setSelectionContext(null);
    };
    document.addEventListener("selectionchange", handleSelectionChange);
    return () => document.removeEventListener("selectionchange", handleSelectionChange);
  }, []);
  
  const handlePassageSelect = () => {
    const selection = window.getSelection();
    if (!selection || selection.isCollapsed || !selection.toString().trim()) {
      setSelectionContext(null);
      return;
    }
    
    // Prevent selection from bleeding outside the passage container and ripping out other DOM nodes
    if (passageRef.current && (!passageRef.current.contains(selection.anchorNode) || !passageRef.current.contains(selection.focusNode))) {
       setSelectionContext(null);
       return;
    }
    const range = selection.getRangeAt(0);
    const rect = range.getBoundingClientRect();
    const containerRect = passageRef.current.getBoundingClientRect();
    setSelectionContext({
       text: selection.toString(),
       range: range.cloneRange(),
       pos: { top: rect.top - containerRect.top - 40, left: rect.left - containerRect.left + (rect.width / 2) }
    });
  };

  const applyHighlight = (styleClass, isAddNoteIcon = false) => {
    if (!selectionContext || !selectionContext.range) return;
    
    // We use the cached range from mouseUp because live native selection sometimes collapses before mousedown fires fully
    const cachedRange = selectionContext.range;
    
    const id = Date.now().toString();
    const span = document.createElement('span');
    span.className = `cursor-pointer ${styleClass}`;
    
    // Force CSS text directly with !important to bypass Tailwind `.prose` typography strict resets
    let cssText = 'cursor: pointer !important; ';
    if (styleClass.includes('yellow')) cssText += 'background-color: #fef08a !important; color: #111 !important; ';
    if (styleClass.includes('blue')) cssText += 'background-color: #bfdbfe !important; color: #111 !important; ';
    if (styleClass.includes('pink')) cssText += 'background-color: #fbcfe8 !important; color: #111 !important; ';
    if (styleClass.includes('underline') || isAddNoteIcon) {
       cssText += 'border-bottom: 2px solid #4b5563 !important; ';
    }
    span.style.cssText = cssText;
    span.dataset.noteId = id;

    try {
       const content = cachedRange.extractContents();
       span.appendChild(content);
       cachedRange.insertNode(span);
       
       setPassages(prev => ({...prev, [currentQ.id]: passageRef.current.innerHTML}));
       
       setNotes(prev => ({
          ...prev, 
          [currentQ.id]: [...(prev[currentQ.id] || []), { 
              id, 
              text: selectionContext.text, 
              content: '', 
              top: Math.max(selectionContext.pos.top, 0), 
              colorClass: styleClass.includes('underline') ? 'bg-gray-200' : styleClass 
          }]
       }));
       
       setShowNotesPanel(true);
       
    } catch(e) {
       console.error("Highlighting failed across block boundaries:", e);
    }
    
    setSelectionContext(null);
    window.getSelection().removeAllRanges();
  };
  
  const removeNote = (id) => {
      setNotes(prev => ({
          ...prev,
          [currentQ.id]: prev[currentQ.id].filter(n => n.id !== id)
      }));
  };
  
  const updateNote = (id, content) => {
      setNotes(prev => ({
          ...prev,
          [currentQ.id]: prev[currentQ.id].map(n => n.id === id ? {...n, content} : n)
      }));
  };

  const [zoomLevel, setZoomLevel] = useState(1);

  // Zoom feature via keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.ctrlKey || e.metaKey) {
        if (e.key === '=' || e.key === '+') {
          e.preventDefault();
          setZoomLevel(z => Math.min(z + 0.2, 2.5));
        } else if (e.key === '-') {
          e.preventDefault();
          setZoomLevel(z => Math.max(z - 0.2, 0.5));
        } else if (e.key === '0') {
          e.preventDefault();
          setZoomLevel(1);
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown, { passive: false });
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Timer
  useEffect(() => {
    let timer;
    if (timeLeft > 0 && examStarted) {
       timer = setInterval(() => { setTimeLeft(prev => prev - 1); }, 1000);
    } else if (timeLeft <= 0 && examStarted) {
       navigate(`/exam/break/${id}`, { state: { nextRoute: `/exam/frq/${id}` } });
    }
    return () => clearInterval(timer);
  }, [timeLeft, examStarted, navigate, id]);

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const displayQuestionsOrig = Array.from({ length: 55 }).map((_, i) => ({
      id: `mcq-${i}`,
      type: "mcq",
      text: `Which of the following contrasts is most developed in the first stanza (lines 1-6)?`,
      passage: `James Monroe Whitfield's poem "The North Star" was published in 1853. It was written for The North Star, a nineteenth-century antislavery newspaper. The North Star was founded and edited by African American abolitionist Frederick Douglass, who had escaped enslavement in Maryland by fleeing to the North.\n\n      The North Star\n\n      Star of the North! whose steadfast ray\n      Pierces the sable pall of night,\n      Forever pointing out the way\n      That leads to freedom's hallowed light:\nLine 5  The fugitive lifts up his eye\n      To where thy rays illume the sky.`,
      options: ["Solitude and society", "Sanctity and irreverence", "Freedom and conformity", "Dark and light"]
  }));

  const displayQuestions = realQuestions?.length > 0 ? realQuestions : displayQuestionsOrig;


  const currentQ = displayQuestions[currentIndex] || displayQuestions[0];
  const isMarked = reviewMarks[currentQ?.id] || false;
  const currentAnswer = answers[currentQ?.id] || "";

  const toggleReview = () => setReviewMarks({...reviewMarks, [currentQ.id]: !isMarked});
  const handleAnswerSelect = (val) => setAnswers({...answers, [currentQ.id]: val});
  
  const toggleEliminate = (e, opt) => {
     e.preventDefault();
     setEliminated(prev => {
        const currentArr = prev[currentQ.id] || [];
        if (currentArr.includes(opt)) {
           return { ...prev, [currentQ.id]: currentArr.filter(x => x !== opt) };
        } else {
           return { ...prev, [currentQ.id]: [...currentArr, opt] };
        }
     });
  };

  // Handle Dragging
  const handleMouseMove = (e) => {
      if (!isDragging.current) return;
      const newWidth = (e.clientX / window.innerWidth) * 100;
      if (newWidth > 20 && newWidth < 80) {
          setLeftWidth(newWidth);
      }
  };
  const handleMouseUp = () => {
      isDragging.current = false;
  };
  useEffect(() => {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
      return () => {
          window.removeEventListener('mousemove', handleMouseMove);
          window.removeEventListener('mouseup', handleMouseUp);
      }
  }, []);

  return (
    <AntiCheatGuard isActive={true}>
      <div style={{ zoom: zoomLevel }} className="flex flex-col h-screen w-full bg-white font-sans text-gray-900 overflow-hidden relative selection:bg-[#3155C6] selection:text-white">
        
        {/* Header */}
      <header className="w-full bg-white border-b-2 border-gray-200 h-[80px] flex items-center justify-between px-6 shrink-0 relative z-20">
         <div className="flex flex-col flex-1">
            <h1 className="text-xl font-bold text-gray-800">Section I</h1>
            <button onClick={() => setShowDirections(true)} className="text-sm font-bold text-gray-700 flex items-center gap-1 hover:text-black">
               Directions <ChevronDown className="w-4 h-4"/>
            </button>
         </div>

         <div className="flex flex-col items-center flex-1">
            <span className={`text-[22px] font-bold ${timeLeft < 300 ? 'text-red-600' : 'text-black'}`}>
               {!hideTime ? formatTime(timeLeft) : "--:--"}
            </span>
            <button onClick={() => setHideTime(!hideTime)} className="border border-gray-400 rounded-full px-4 pt-0.5 pb-1 text-xs font-bold text-gray-600 hover:bg-gray-100 flex items-center justify-center">
               {hideTime ? 'Show' : 'Hide'}
            </button>
         </div>

         <div className="flex items-start justify-end gap-6 flex-1 h-full pt-4">
            <button onClick={(e) => { e.preventDefault(); setShowNotesPanel(!showNotesPanel); }} className="flex flex-col items-center text-gray-600 hover:text-black mt-0.5 group gap-1">
               <Edit3 className="w-5 h-5 group-hover:text-black"/>
               <span className="text-[10px] font-bold">Highlights & Notes</span>
            </button>
            <div className="relative">
               <button onClick={() => setIsMoreMenuOpen(!isMoreMenuOpen)} className="flex flex-col items-center text-gray-600 hover:text-black p-0 mt-0.5 group gap-1">
                  <MoreVertical className="w-5 h-5 group-hover:text-black"/>
                  <span className="text-[10px] font-bold">More</span>
               </button>
               {isMoreMenuOpen && (
                  <>
                     <div className="fixed inset-0 z-40" onClick={() => setIsMoreMenuOpen(false)}></div>
                     <div className="absolute right-0 top-full mt-2 w-64 bg-white border border-gray-200 shadow-xl rounded-md z-50 flex flex-col overflow-hidden text-sm">
                       <button 
                          onClick={() => { setIsHelpOpen(true); setIsMoreMenuOpen(false); }}
                          className="w-full text-left px-5 py-3 flex items-center gap-3 text-gray-800 hover:bg-gray-50 border-b border-gray-100">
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

      {/* Main Content Area */}
      <main className="flex-1 flex overflow-hidden relative pb-[80px]">
         {showReviewScreen ? (
            <div className="flex-1 overflow-y-auto bg-gray-50 flex flex-col items-center pt-5 px-8 relative z-0">
               <h2 className="text-[26px] font-medium text-gray-900 mb-2">Check Your Work</h2>
               <p className="text-gray-800 text-[14px] mb-4 text-center max-w-2xl leading-relaxed">
                  Look over your work, go back to questions you marked for review, and answer any questions you skipped. Remember: there's no penalty for guessing.<br/>
                  When the timer reaches zero, you'll automatically move on. <b>Please stay seated and remain quiet.</b>
               </p>
               <div className="bg-white rounded-xl shadow-lg border border-gray-200 w-full max-w-5xl p-5 mb-8 shrink-0 h-max relative">
                  <div className="flex flex-col mb-4 w-full relative">
                     <div className="flex items-center justify-between border-b border-dashed border-gray-300 pb-3 w-full">
                        <h3 className="text-lg font-bold text-gray-900">Section I: Multiple Choice Questions</h3>
                     </div>
                     <div className="flex items-center justify-center gap-10 mt-3 text-[14px] font-medium text-gray-700">
                        <span className="flex items-center gap-2"><span className="w-5 h-5 bg-[#1c1c1c] rounded-[2px]"></span> Current</span>
                        <span className="flex items-center gap-2"><span className="w-5 h-5 border-[1.5px] border-dashed border-[#3155C6] rounded-[2px] bg-white"></span> Unanswered</span>
                        <span className="flex items-center gap-2"><Bookmark className="w-[18px] h-[18px] fill-[#AF2A2E] text-[#AF2A2E]"/> For Review</span>
                     </div>
                  </div>
                  
                  <div className="grid grid-cols-10 gap-x-1.5 gap-y-2.5 justify-items-center w-full pb-2">
                     {displayQuestions.map((q, i) => {
                        const answered = !!answers[q.id];
                        const marked = reviewMarks[q.id];
                        const current = currentIndex === i;
                        
                        let style = "bg-white text-[#3155C6] border-[1.5px] border-dashed border-[#3155C6]";
                        if (current) style = "bg-[#1c1c1c] text-white border-transparent shadow shadow-black/30";
                        else if (answered) style = "bg-[#e4ebf5] text-[#3155C6] border-[1.5px] border-[#3155C6]";
                        
                        return (
                           <div key={q.id} className="relative flex justify-center pt-1">
                               {marked && <Bookmark className="absolute -top-[3px] -right-[5px] w-[16px] h-[16px] text-[#AF2A2E] fill-[#AF2A2E] z-10 drop-shadow-sm" />}
                               <button onClick={() => { setCurrentIndex(i); setShowReviewScreen(false); }} className={`w-10 h-10 flex items-center justify-center font-bold text-[15px] rounded-[2px] transition hover:opacity-80 ${style}`}>
                                  {i + 1}
                               </button>
                           </div>
                        );
                     })}
                  </div>
               </div>
            </div>
         ) : (
         <>
         {/* Left Panel */}
         <div style={{ width: `${leftWidth}%` }} className="h-full flex relative">
            <div className="flex-1 h-full overflow-y-auto p-12 relative flex flex-col">
               <h2 className="text-[19px] font-bold mb-6 max-w-2xl text-gray-900 leading-tight font-serif shrink-0">
                  Questions 1 through 5. Read the following poem carefully before you choose your answers.
               </h2>
               
               <div className="flex-1 w-full relative">
                  {currentQ.passage && (
                     <div 
                         ref={passageRef} 
                         onMouseUp={handlePassageSelect}
                         dangerouslySetInnerHTML={{ __html: passages[currentQ.id] || currentQ.passage }}
                         className="prose prose-lg max-w-2xl text-gray-800 font-serif whitespace-pre-wrap leading-relaxed text-[17px] pb-32"
                     ></div>
                  )}
                  
                  {/* Selection Popup */}
                  {selectionContext && (
                     <div style={{ top: selectionContext.pos.top, left: Math.max(selectionContext.pos.left - 100, 0) }} className="absolute z-50 flex items-center gap-2 bg-white rounded-full border border-gray-300 shadow-md px-3 py-1.5 w-fit">
                        <button onMouseDown={(e) => { e.preventDefault(); applyHighlight('bg-yellow-200'); }} className="w-5 h-5 rounded-full bg-yellow-200 border border-yellow-400 hover:scale-110 transition-transform"></button>
                        <button onMouseDown={(e) => { e.preventDefault(); applyHighlight('bg-blue-200'); }} className="w-5 h-5 rounded-full bg-blue-200 border border-blue-400 hover:scale-110 transition-transform"></button>
                        <button onMouseDown={(e) => { e.preventDefault(); applyHighlight('bg-pink-200'); }} className="w-5 h-5 rounded-full bg-pink-200 border border-pink-400 hover:scale-110 transition-transform"></button>
                        <div className="w-px h-5 bg-gray-300"></div>
                        <button onMouseDown={(e) => { e.preventDefault(); applyHighlight('underline decoration-gray-500 underline-offset-4'); }} className="w-6 h-6 flex items-center justify-center font-bold text-gray-700 hover:text-black leading-none pb-1"><span className="underline decoration-2">U</span></button>
                        <button onMouseDown={(e) => { e.preventDefault(); setSelectionContext(null); }} className="w-6 h-6 flex items-center justify-center text-gray-500 hover:text-red-600"><Trash2 className="w-4 h-4"/></button>
                        <div className="w-px h-5 bg-gray-300"></div>
                        <button onMouseDown={(e) => { e.preventDefault(); applyHighlight('bg-yellow-200', true); }} className="w-6 h-6 flex items-center justify-center text-gray-700 hover:text-black"><PlusSquare className="w-4 h-4"/></button>
                     </div>
                  )}
               </div>
            </div>

            {/* Notes Panel */}
            {showNotesPanel && (
                <div className="w-[300px] h-full bg-gray-100 border-l border-gray-300 p-4 overflow-y-auto shrink-0 relative flex flex-col shadow-inner">
                   <div 
                      className="absolute top-1/2 -left-3 bg-gray-600 text-white rounded-full p-0.5 cursor-pointer shadow-md hover:bg-gray-800 transition-colors z-20" 
                      onClick={() => setShowNotesPanel(false)}
                   >
                      <ChevronRight className="w-4 h-4"/>
                   </div>
                   
                   {(notes[currentQ.id] || []).map(note => (
                      <div key={note.id} className="mb-4 bg-white border border-gray-400 rounded-md shadow-sm overflow-hidden flex flex-col shrink-0">
                          <div className={`${note.colorClass || 'bg-yellow-200'} px-3 py-2 flex items-start justify-between gap-2 border-b border-gray-400`}>
                              <span className="font-bold text-[13px] text-black leading-tight line-clamp-2">{note.text}</span>
                              <button onClick={() => removeNote(note.id)} className="text-gray-800 hover:text-red-600 shrink-0 mt-0.5">
                                  <Trash2 className="w-4 h-4"/>
                              </button>
                          </div>
                          <textarea 
                              className="w-full text-[13px] p-3 outline-none resize-none min-h-[80px] bg-white placeholder-gray-400 text-gray-800"
                              placeholder="Notes are saved automatically."
                              value={note.content}
                              onChange={(e) => updateNote(note.id, e.target.value)}
                          />
                      </div>
                   ))}
                   
                   {(!notes[currentQ.id] || notes[currentQ.id].length === 0) && (
                      <div className="text-gray-500 text-sm text-center mt-10 font-medium">
                         No notes for this question yet. Highlight text and click the <PlusSquare className="w-4 h-4 inline-block mx-1"/> to add a note!
                      </div>
                   )}
                </div>
            )}
         </div>

         {/* Draggable Splitter */}
         <div 
            className="w-1 bg-gray-300 relative cursor-col-resize hover:bg-blue-400 transition-colors flex flex-col justify-center items-center group z-10 shrink-0 select-none"
            onMouseDown={() => { isDragging.current = true; }}
         >
            <div className="absolute w-6 h-12 bg-gray-800 rounded flex items-center justify-center -ml-2.5 text-white shadow-md pointer-events-none">
                <ChevronsRightLeft className="w-4 h-4"/>
            </div>
         </div>

         {/* Right Panel */}
         <div style={{ width: `${100 - leftWidth}%` }} className="h-full overflow-y-auto bg-gray-50/50 p-12 pt-10">
            <div className="max-w-2xl">
                
                {/* Question Header */}
                <div className="flex items-center justify-between border-b-2 border-gray-300 pb-3 mb-6">
                   <div className="flex items-center gap-3">
                       <div className="bg-[#1c1c1c] text-white font-bold px-3 py-1 text-lg rounded-sm leading-none">{currentIndex + 1}</div>
                       <button onClick={toggleReview} className="flex items-center gap-1 font-semibold text-gray-600 hover:text-black text-sm">
                          <Bookmark className={`w-5 h-5 ${isMarked ? 'fill-black' : ''}`} />
                          Mark for Review
                       </button>
                   </div>
                   
                   <button className="bg-[#3155C6] text-white p-1 rounded font-bold strike flex items-center justify-center relative overflow-hidden">
                      <span className="text-[10px] px-1 font-bold">ABC</span>
                      <div className="absolute inset-x-0 h-[2px] bg-white top-1/2 -translate-y-1/2 rotate-[-15deg] w-[120%] -left-1"></div>
                   </button>
                </div>
                
                {/* Question Text */}
                <div className="text-[17px] text-gray-900 font-serif leading-relaxed mb-8 whitespace-pre-wrap select-none">
                   {currentQ.text}
                </div>

                {/* Options */}
                {currentQ.type === "mcq" && (
                    <div className="flex flex-col gap-4">
                        {currentQ.options?.map((opt, i) => {
                          const isSelected = currentAnswer === opt;
                          const isEliminated = (eliminated[currentQ.id] || []).includes(opt);
                          const letter = String.fromCharCode(65 + i); // A B C D
                          
                          let labelStyle = 'border-gray-500 bg-white hover:border-gray-800';
                          if (isSelected) labelStyle = 'border-gray-900 bg-gray-100';
                          if (isEliminated && !isSelected) labelStyle = 'border-gray-300 bg-white opacity-50 border-dashed';

                          return (
                          <div key={i} className="flex items-center gap-3">
                              <label className={`flex-1 flex items-center gap-4 p-3 rounded-lg border cursor-pointer transition-all ${labelStyle}`}>
                                 <div className="relative shrink-0 flex items-center">
                                    <input 
                                       type="radio" 
                                       name={`q-${currentQ.id}`} 
                                       checked={isSelected} 
                                       onChange={() => {
                                          if (isEliminated) toggleEliminate(null, opt);
                                          handleAnswerSelect(opt);
                                       }}
                                       className="opacity-0 w-0 h-0 absolute" 
                                    />
                                    <div className={`w-7 h-7 rounded-full border flex items-center justify-center font-bold font-sans text-xs ${isSelected ? 'border-gray-900 bg-gray-900 text-white' : 'border-gray-500 text-gray-700'}`}>
                                       {letter}
                                    </div>
                                 </div>
                                 <span className={`leading-snug font-medium text-[15px] ${isEliminated && !isSelected ? 'text-gray-400 line-through' : 'text-gray-900'}`}>{opt}</span>
                              </label>
                              <button 
                                 onClick={(e) => toggleEliminate(e, opt)}
                                 className={`p-2 relative group flex items-center justify-center w-8 transition-colors ${isEliminated ? 'text-gray-800' : 'text-gray-400 hover:text-gray-800'}`}
                              >
                                 <span className="absolute font-bold text-lg pointer-events-none">
                                     <span className={`line-through decoration-2 ${isEliminated ? 'opacity-100' : 'opacity-60 group-hover:opacity-100'}`}>{letter}</span>
                                 </span>
                              </button>
                          </div>
                       )})}
                    </div>
                )}

            </div>
         </div>
         </>
         )}
      </main>

      {/* Bottom Sticky Navigation */}
      <footer className="w-full bg-white h-[80px] flex items-center justify-between px-8 border-t-2 border-dashed border-gray-300 absolute bottom-0 z-30 shrink-0">
         <div className="font-bold text-black text-xl flex-1">
            Avery Jordan
         </div>
         
         {!showReviewScreen && (
         <div className="flex-1 flex justify-center">
             <button onClick={() => setShowNav(!showNav)} className="bg-[#1c1c1c] text-white px-6 py-2.5 rounded-full font-bold flex items-center gap-2 hover:bg-black transition-colors text-sm shadow-md">
                Question {currentIndex + 1} of {displayQuestions.length} {showNav ? <ChevronDown className="w-4 h-4"/> : <ChevronUp className="w-4 h-4"/>}
             </button>
         </div>
         )}
         {showReviewScreen && <div className="flex-1"></div>}

         <div className="flex-1 flex justify-end gap-3">
             {showReviewScreen ? (
                 <>
                    <button onClick={() => setShowReviewScreen(false)} className="bg-[#3155C6] text-white font-bold px-10 py-2.5 rounded-full hover:bg-blue-800 transition-colors shadow-md text-sm">
                       Back
                    </button>
                    <button onClick={() => navigate(`/exam/break/${id}`, { state: { nextRoute: `/exam/frq/${id}` } })} className="bg-white border-2 border-[#1c1c1c] text-[#1c1c1c] font-bold px-10 py-2.5 rounded-full hover:bg-gray-100 transition-colors shadow-sm text-sm">
                       End Section
                    </button>
                 </>
             ) : (
                 <button onClick={() => {
                     if (currentIndex < displayQuestions.length - 1) {
                         setCurrentIndex(currentIndex + 1);
                     } else {
                         setShowReviewScreen(true);
                     }
                 }} className="bg-[#3155C6] text-white font-bold px-10 py-2.5 rounded-full hover:bg-blue-800 transition-colors shadow-md text-sm">
                    {currentIndex === displayQuestions.length - 1 ? 'End Module' : 'Next'}
                 </button>
             )}
         </div>
      </footer>

      {/* Directions Modal */}
      {showDirections && (
         <div className="absolute inset-0 z-50 flex items-center justify-center p-4">
             {/* Backdrop Blur */}
             <div className="absolute inset-0 bg-white/70 backdrop-blur-sm" onClick={() => { if(examStarted) setShowDirections(false); }}></div>
             
             {/* Modal Content */}
             <div className="relative bg-white border border-gray-300 shadow-2xl w-full max-w-4xl p-10 z-10 flex flex-col mt-[-10vh]">
                 <div className="prose prose-lg text-gray-900 max-w-none text-[15px] space-y-4 font-serif">
                     <p>Section I has 55 multiple-choice questions and lasts 1 hour.</p>
                     
                     <p>This section consists of selections from literary works and questions on their content, form, and style. After reading each passage or poem, select the best answer to each question. Note: Pay particular attention to the requirements of questions that contain the words "NOT," "LEAST," or "EXCEPT."</p>
                     
                     <p>For questions that reference a part of the text provided, you can click on the » symbol in the question to automatically scroll to the referenced location.</p>
                     
                     <p>You can go back and forth between questions in this section until time expires. The clock will turn red when 5 minutes remain—the proctor will not give you any time updates or warnings.</p>
                 </div>
                 
                 <div className="flex justify-end mt-12 w-full">
                     <button onClick={() => { setShowDirections(false); setExamStarted(true); }} className="bg-[#facc15] hover:bg-yellow-500 text-black font-bold py-2.5 px-10 rounded-full shadow-sm text-sm border border-yellow-600 transition-colors">
                         {!examStarted ? 'Start Exam' : 'Close'}
                     </button>
                 </div>
             </div>
         </div>
      )}

      {/* Navigator Modal (Bottom up) */}
      {showNav && (
          <div className="absolute bottom-[80px] left-1/2 -translate-x-1/2 z-40 bg-white border border-gray-300 shadow-2xl w-fit p-6 pb-4 rounded-t-lg">
             <div className="flex items-center justify-between mb-4 border-b border-dashed border-gray-300 pb-4 w-full min-w-[500px]">
                <h3 className="font-bold text-gray-900 text-[15px]">Section I: Multiple Choice Questions</h3>
                <button onClick={() => setShowNav(false)}><X className="w-5 h-5 text-gray-500 hover:text-black"/></button>
             </div>
             
             <div className="flex items-center justify-center gap-10 mb-6 text-[15px]">
                <div className="flex items-center gap-2"><span className="w-5 h-5 bg-[#1c1c1c]"></span> Current</div>
                <div className="flex items-center gap-2"><span className="w-5 h-5 border border-dashed border-[#3155C6]"></span> Unanswered</div>
                <div className="flex items-center gap-2"><Bookmark className="w-5 h-5 text-[#a51c20] fill-[#a51c20]"/> For Review</div>
             </div>

             <div className="grid grid-cols-10 gap-3 max-h-[350px] overflow-y-auto mb-6 pr-2 pt-4 pl-2">
                {displayQuestions.map((q, i) => {
                   const isCurrent = currentIndex === i;
                   const answered = !!answers[q.id];
                   const marked = reviewMarks[q.id];
                   
                   let btnStyle = 'bg-white text-[#3155C6] border border-dashed border-[#3155C6]';
                   if (isCurrent) btnStyle = 'bg-[#1c1c1c] text-white border-transparent';
                   else if (answered) btnStyle = 'bg-[#e4ebf5] text-[#3155C6] border border-[#3155C6]';

                   return (
                      <button 
                         key={q.id}
                         onClick={() => { setCurrentIndex(i); setShowNav(false); }}
                         className={`relative flex items-center justify-center w-11 h-11 font-bold text-sm transition-colors ${btnStyle} hover:brightness-95`}
                      >
                         {marked && <Bookmark className="absolute -top-1.5 -right-1.5 w-4 h-4 text-[#a51c20] fill-[#a51c20] z-10 drop-shadow-md"/>}
                         {i + 1}
                      </button>
                   );
                })}
             </div>

             <div className="flex justify-center border-t border-gray-200 pt-5 mt-2">
                 <button onClick={() => { setShowReviewScreen(true); setShowNav(false); }} className="border border-[#3155C6] text-[#3155C6] font-bold py-2 px-8 rounded-full hover:bg-blue-50 transition-colors text-[15px]">
                    Go to Review Page
                 </button>
             </div>
           </div>
      )}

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
       )}       {/* Exit Exam Modal Overlay */}
       {isExitModalOpen && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center bg-black/50 p-4" onClick={(e) => { if(e.target === e.currentTarget) setIsExitModalOpen(false); }}>
             <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg flex flex-col relative overflow-hidden font-sans">
                {/* Header Section */}
                <div className="px-8 pt-8 pb-4 flex items-center justify-between">
                   <div className="flex items-center gap-4">
                      {/* Red Exclamation Circle */}
                      <div className="w-10 h-10 rounded-full bg-[#b91c1c] flex items-center justify-center shrink-0">
                         <span className="text-white font-bold text-xl">!</span>
                      </div>
                      <h3 className="text-[22px] font-normal text-gray-800 tracking-tight">Do You Want to Exit the Exam?</h3>
                   </div>
                   <button onClick={() => setIsExitModalOpen(false)} className="self-start -mt-2 -mr-2 p-2 hover:bg-gray-100 rounded-full transition-colors"><X className="w-5 h-5 text-gray-400 hover:text-gray-600" /></button>
                </div>
                
                {/* Body Section */}
                <div className="px-8 pb-8 pt-2">
                   <p className="text-gray-700 text-base mb-6">
                      Testing time will keep counting down while you're away.
                   </p>
                   
                   <label className="flex items-start gap-4 mb-8 cursor-pointer group">
                      <div className="relative flex items-center justify-center mt-0.5 shrink-0">
                         <input type="checkbox" checked={isExitChecked} onChange={(e) => setIsExitChecked(e.target.checked)} className="peer appearance-none w-[18px] h-[18px] border-2 border-gray-300 rounded-[4px] checked:bg-blue-600 checked:border-blue-600 transition-colors group-hover:border-blue-500 cursor-pointer" />
                         <svg className="absolute w-3 h-3 text-white pointer-events-none opacity-0 peer-checked:opacity-100 transition-opacity" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                         </svg>
                      </div>
                      <span className="text-[15px] text-gray-900 font-bold leading-tight">I want to exit, and I know I'll lose testing time.</span>
                   </label>

                   <div className="mb-2">
                      <label className="block text-[15px] text-gray-700 mb-3">Please tell us why you're exiting the exam.</label>
                      <textarea 
                         value={exitReason} 
                         onChange={(e) => setExitReason(e.target.value)} 
                         className="w-full border border-gray-300 rounded-[8px] p-3 h-[120px] text-sm focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400 resize-none transition-all"
                      />
                   </div>
                </div>
                
                {/* Footer Section */}
                <div className="px-8 py-5 border-t border-gray-200 flex justify-end gap-2 bg-white rounded-b-xl">
                   <button onClick={() => setIsExitModalOpen(false)} className="px-6 py-2.5 text-[15px] font-bold text-blue-700 hover:text-blue-800 hover:bg-blue-50 rounded-full transition-colors flex items-center justify-center min-w-[100px]">Cancel</button>
                   <button onClick={handleExitSubmit} disabled={!isExitChecked} className={`px-6 py-2.5 text-[15px] font-bold rounded-full transition-all flex items-center justify-center min-w-[100px] ${!isExitChecked ? 'bg-[#f3f4f6] text-gray-400 cursor-not-allowed' : 'bg-[#b91c1c] text-white hover:bg-red-800 shadow-sm'}`}>Exit</button>
                </div>
             </div>
          </div>
       )}      
      </div>
    </AntiCheatGuard>
  );
}
