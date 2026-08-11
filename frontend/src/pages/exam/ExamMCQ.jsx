import React, { useState, useEffect, useRef } from "react";
import { mockQuestions } from "../../data/apMockQuestions.js";
import { useNavigate, useParams } from "react-router-dom";
import { 
   Bookmark, ChevronLeft, ChevronRight, EyeOff, LayoutGrid,
   BatteryMedium, MoreVertical, Edit3, ChevronUp, ChevronDown, X,
   ChevronsRightLeft, Trash2, PlusSquare
} from "lucide-react";

export function ExamMCQ() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [timeLeft, setTimeLeft] = useState(60 * 60); // 1 hour
  const [hideTime, setHideTime] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [reviewMarks, setReviewMarks] = useState({});
  
  const [showDirections, setShowDirections] = useState(true);
  const [showNav, setShowNav] = useState(false);
  const [examStarted, setExamStarted] = useState(false);
  
  const [leftWidth, setLeftWidth] = useState(50);
  const isDragging = useRef(false);
  const passageRef = useRef(null);

  const [passages, setPassages] = useState({});
  const [notes, setNotes] = useState({});
  const [selectionContext, setSelectionContext] = useState(null);
  
  const handlePassageSelect = () => {
    const selection = window.getSelection();
    if (!selection || selection.isCollapsed || !selection.toString().trim()) {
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

  const applyHighlight = (styleClass, addNote = false) => {
    if (!selectionContext) return;
    const span = document.createElement('span');
    span.className = `cursor-pointer ${styleClass}`;
    const id = Date.now().toString();
    if (addNote) {
       span.classList.add('border-b-2', 'border-gray-500');
       span.dataset.noteId = id;
    }
    try {
       selectionContext.range.surroundContents(span);
       setPassages(prev => ({...prev, [currentQ.id]: passageRef.current.innerHTML}));
       if (addNote) {
          setNotes(prev => ({
             ...prev, 
             [currentQ.id]: [...(prev[currentQ.id] || []), { id, text: selectionContext.text, content: '', top: selectionContext.pos.top + 40 }]
          }));
       }
    } catch(e) {}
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

  const displayQuestions = Array.from({ length: 55 }).map((_, i) => ({
      id: `mcq-${i}`,
      type: "mcq",
      text: `Which of the following contrasts is most developed in the first stanza (lines 1-6)?`,
      passage: `James Monroe Whitfield's poem "The North Star" was published in 1853. It was written for The North Star, a nineteenth-century antislavery newspaper. The North Star was founded and edited by African American abolitionist Frederick Douglass, who had escaped enslavement in Maryland by fleeing to the North.\n\n      The North Star\n\n      Star of the North! whose steadfast ray\n      Pierces the sable pall of night,\n      Forever pointing out the way\n      That leads to freedom's hallowed light:\nLine 5  The fugitive lifts up his eye\n      To where thy rays illume the sky.`,
      options: ["Solitude and society", "Sanctity and irreverence", "Freedom and conformity", "Dark and light"]
  }));

  const currentQ = displayQuestions[currentIndex] || displayQuestions[0];
  const isMarked = reviewMarks[currentQ?.id] || false;
  const currentAnswer = answers[currentQ?.id] || "";

  const toggleReview = () => setReviewMarks({...reviewMarks, [currentQ.id]: !isMarked});
  const handleAnswerSelect = (val) => setAnswers({...answers, [currentQ.id]: val});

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
            <button onMouseDown={(e) => { e.preventDefault(); handlePassageSelect(); }} className="flex flex-col items-center text-gray-600 hover:text-black mt-0.5 group gap-1">
               <Edit3 className="w-5 h-5 group-hover:text-black"/>
               <span className="text-[10px] font-bold">Highlights & Notes</span>
            </button>
            <button className="flex flex-col items-center text-gray-600 hover:text-black p-0 mt-0.5 group gap-1">
               <MoreVertical className="w-5 h-5 group-hover:text-black"/>
               <span className="text-[10px] font-bold">More</span>
            </button>
         </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 flex overflow-hidden relative pb-[80px]">
         
         {/* Left Panel */}
         <div style={{ width: `${leftWidth}%` }} className="h-full overflow-y-auto p-12 relative flex flex-col">
            <h2 className="text-[19px] font-bold mb-6 max-w-2xl text-gray-900 leading-tight font-serif shrink-0">
               Questions 1 through 5. Read the following poem carefully before you choose your answers.
            </h2>
            
            <div className="flex-1 w-full relative">
               {currentQ.passage && (
                  <div 
                      ref={passageRef} 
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
                     <button className="w-6 h-6 flex items-center justify-center text-gray-500 hover:text-red-600"><Trash2 className="w-4 h-4"/></button>
                     <div className="w-px h-5 bg-gray-300"></div>
                     <button onMouseDown={(e) => { e.preventDefault(); applyHighlight('bg-yellow-200', true); }} className="w-6 h-6 flex items-center justify-center text-gray-700 hover:text-black"><PlusSquare className="w-4 h-4"/></button>
                  </div>
               )}

               {/* Notes Column on the right side of the left pane */}
               {(notes[currentQ.id] || []).map(note => (
                  <div key={note.id} style={{ top: note.top, right: '0rem' }} className="absolute z-40 w-[240px] bg-white border border-gray-400 rounded-md shadow-lg overflow-hidden translate-x-4">
                      <div className="bg-[#facc15] px-3 py-2 flex items-start justify-between gap-2 border-b border-gray-400">
                          <span className="font-bold text-[13px] text-black leading-tight line-clamp-2">{note.text}</span>
                          <button onClick={() => removeNote(note.id)} className="text-gray-800 hover:text-red-600 shrink-0 mt-0.5">
                              <Trash2 className="w-4 h-4"/>
                          </button>
                      </div>
                      <div className="p-0">
                          <textarea 
                              className="w-full text-[13px] p-3 outline-none resize-none min-h-[80px] bg-white placeholder-gray-400 text-gray-800"
                              placeholder="Notes are saved automatically."
                              value={note.content}
                              onChange={(e) => updateNote(note.id, e.target.value)}
                          />
                      </div>
                  </div>
               ))}
            </div>
         </div>

         {/* Draggable Splitter */}
         <div 
            className="w-1 bg-gray-300 relative cursor-col-resize hover:bg-blue-400 transition-colors flex flex-col justify-center items-center group z-10 shrink-0"
            onMouseDown={() => { isDragging.current = true; }}
         >
            <div className="absolute w-6 h-12 bg-gray-800 rounded flex items-center justify-center -ml-2.5 text-white shadow-md">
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
                <div className="text-[17px] text-gray-900 font-serif leading-relaxed mb-8 whitespace-pre-wrap">
                   {currentQ.text}
                </div>

                {/* Options */}
                {currentQ.type === "mcq" && (
                    <div className="flex flex-col gap-4">
                       {currentQ.options?.map((opt, i) => {
                          const isSelected = currentAnswer === opt;
                          const letter = String.fromCharCode(65 + i); // A B C D
                          return (
                          <div key={i} className="flex items-center gap-3">
                              <label className={`flex-1 flex items-center gap-4 p-3 rounded-lg border cursor-pointer transition-all ${isSelected ? 'border-gray-900 bg-gray-100' : 'border-gray-500 bg-white hover:border-gray-800'}`}>
                                 <div className="relative shrink-0 flex items-center">
                                    <input 
                                       type="radio" 
                                       name={`q-${currentQ.id}`} 
                                       checked={isSelected} 
                                       onChange={() => handleAnswerSelect(opt)}
                                       className="opacity-0 w-0 h-0 absolute" 
                                    />
                                    <div className={`w-7 h-7 rounded-full border flex items-center justify-center font-bold font-sans text-xs ${isSelected ? 'border-gray-900 bg-gray-900 text-white' : 'border-gray-500 text-gray-700'}`}>
                                       {letter}
                                    </div>
                                 </div>
                                 <span className="text-gray-900 leading-snug font-medium text-[15px]">{opt}</span>
                              </label>
                              <button className="p-2 text-gray-400 hover:text-gray-800 relative group flex items-center justify-center w-8">
                                 <span className="absolute font-bold text-lg pointer-events-none">
                                     <span className="line-through decoration-2 opacity-60 group-hover:opacity-100">{letter}</span>
                                 </span>
                              </button>
                          </div>
                       )})}
                    </div>
                )}

            </div>
         </div>
      </main>

      {/* Bottom Sticky Navigation */}
      <footer className="w-full bg-white h-[80px] flex items-center justify-between px-8 border-t-2 border-dashed border-gray-300 absolute bottom-0 z-30 shrink-0">
         <div className="font-bold text-black text-xl flex-1">
            Avery Jordan
         </div>
         
         <div className="flex-1 flex justify-center">
             <button onClick={() => setShowNav(!showNav)} className="bg-[#1c1c1c] text-white px-6 py-2.5 rounded-full font-bold flex items-center gap-2 hover:bg-black transition-colors text-sm shadow-md">
                Question {currentIndex + 1} of {displayQuestions.length} {showNav ? <ChevronDown className="w-4 h-4"/> : <ChevronUp className="w-4 h-4"/>}
             </button>
         </div>

         <div className="flex-1 flex justify-end gap-3">
             <button onClick={() => navigate(`/exam/break/${id}`, { state: { nextRoute: `/exam/frq/${id}` } })} className="bg-[#3155C6] text-white font-bold px-10 py-2.5 rounded-full hover:bg-blue-800 transition-colors shadow-md text-sm">
                Next
             </button>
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
                 <button className="border border-[#3155C6] text-[#3155C6] font-bold py-2 px-8 rounded-full hover:bg-blue-50 transition-colors text-[15px]">
                    Go to Review Page
                 </button>
             </div>
          </div>
      )}

    </div>
  );
}
