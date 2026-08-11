import React, { useState, useEffect, useRef } from "react";
import { mockQuestions } from "../../data/apMockQuestions.js";
import { useNavigate, useParams } from "react-router-dom";
import { 
   Bookmark, ChevronLeft, ChevronRight, EyeOff, LayoutGrid,
   BatteryMedium, MoreVertical, Edit3, ChevronUp, ChevronDown, X,
   ChevronsRightLeft, Bold, Italic, Underline, Subscript, Superscript,
   Undo, Redo, Scissors, Copy, ClipboardPaste, Omega, AlignLeft,
   AlignCenter, AlignRight, Trash2, PlusSquare
} from "lucide-react";

export function ExamFRQ() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [timeLeft, setTimeLeft] = useState(120 * 60); // 2 hours roughly for FRQ 119:56 in image
  const [hideTime, setHideTime] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [response, setResponse] = useState("");
  const [reviewMarks, setReviewMarks] = useState({});
  
  const [showDirections, setShowDirections] = useState(false);
  const [showNav, setShowNav] = useState(false);
  const [isPaused, setIsPaused] = useState(true);
  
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

  const [activeStyles, setActiveStyles] = useState({
    bold: false,
    italic: false,
    underline: false,
    superscript: false,
    subscript: false,
    justifyLeft: false,
    justifyCenter: false,
    justifyRight: false
  });

  const checkStyles = () => {
    setActiveStyles({
       bold: document.queryCommandState('bold'),
       italic: document.queryCommandState('italic'),
       underline: document.queryCommandState('underline'),
       superscript: document.queryCommandState('superscript'),
       subscript: document.queryCommandState('subscript'),
       justifyLeft: document.queryCommandState('justifyLeft') || document.queryCommandState('justifyFull'),
       justifyCenter: document.queryCommandState('justifyCenter'),
       justifyRight: document.queryCommandState('justifyRight')
    });
  };

  useEffect(() => {
    document.addEventListener('selectionchange', checkStyles);
    return () => document.removeEventListener('selectionchange', checkStyles);
  }, []);

  const executeCmd = (cmd, val = null) => {
      document.execCommand(cmd, false, val);
      setTimeout(checkStyles, 0); // instantly update the active state shades
  };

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

  useEffect(() => {
    let timer;
    if (timeLeft > 0 && !isPaused) {
       timer = setInterval(() => { setTimeLeft(prev => prev - 1); }, 1000);
    } else if (timeLeft <= 0 && !isPaused) {
       navigate('/exam/submit');
    }
    return () => clearInterval(timer);
  }, [timeLeft, isPaused, navigate, id]);

  const formatTime = (seconds) => {
    const min = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${min}:${s.toString().padStart(2, '0')}`;
  };

  const displayQuestions = Array.from({ length: 3 }).map((_, i) => ({
      id: `frq-${i}`,
      type: "frq",
      text: `In a well-written essay, analyze how Bradstreet uses literary elements and techniques to convey the complex attitude of the speaker.`,
      passage: `In Anne Bradstreet's poem "The Author to Her Book," published in 1678, the speaker addresses a book she has written. Read the poem carefully. Then, in a well-written essay, analyze how Bradstreet uses literary elements and techniques to convey the complex attitude of the speaker.\n\nIn your response you should do the following:\n  • Respond to the prompt with a thesis that presents a defensible interpretation.\n  • Select and use evidence to support your line of reasoning.\n  • Explain how the evidence supports your line of reasoning.\n  • Use appropriate grammar and punctuation in communicating your argument.\n\n      The Author to Her Book\n\n      Thou ill-formed offspring of my feeble brain,\n      Who after birth did'st by my side remain,`
  }));

  const currentQ = displayQuestions[currentIndex] || displayQuestions[0];
  const isMarked = reviewMarks[currentQ?.id] || false;

  const toggleReview = () => setReviewMarks({...reviewMarks, [currentQ.id]: !isMarked});

  const handleMouseMove = (e) => {
      if (!isDragging.current) return;
      const newWidth = (e.clientX / window.innerWidth) * 100;
      if (newWidth > 20 && newWidth < 80) setLeftWidth(newWidth);
  };
  const handleMouseUp = () => { isDragging.current = false; };
  
  useEffect(() => {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
      return () => {
          window.removeEventListener('mousemove', handleMouseMove);
          window.removeEventListener('mouseup', handleMouseUp);
      }
  }, []);

  // Helper string for active buttons
  const activeClass = "bg-gray-300 text-black ring-1 ring-gray-400 shadow-inner";
  const inactiveClass = "hover:bg-gray-200 text-gray-800";

  return (
    <div style={{ zoom: zoomLevel }} className="flex flex-col h-screen w-full bg-[#f4f5f8] font-sans text-gray-900 overflow-hidden relative selection:bg-[#3155C6] selection:text-white">
      
      {/* Header */}
      <header className="w-full bg-white border-b-2 border-gray-200 h-[80px] flex items-center justify-between px-6 shrink-0 relative z-20">
         <div className="flex flex-col flex-1">
            <h1 className="text-xl font-bold text-gray-800">Section II</h1>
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
      <main className="flex-1 flex overflow-hidden relative pb-[80px] bg-white">
         
         {/* Left Panel */}
         <div style={{ width: `${leftWidth}%` }} className="h-full overflow-y-auto p-12 relative flex flex-col">
            <div className="flex-1 w-full relative">
               {currentQ.passage && (
                  <div 
                      ref={passageRef} 
                      dangerouslySetInnerHTML={{ __html: passages[currentQ.id] || currentQ.passage }}
                      className="prose prose-lg max-w-3xl text-gray-800 font-serif whitespace-pre-wrap leading-relaxed text-[17px] pb-32"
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

               {/* Notes Column */}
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
         <div style={{ width: `${100 - leftWidth}%` }} className="h-full overflow-y-auto bg-white p-12 pt-10 flex flex-col">
            <div className="max-w-3xl flex-1 flex flex-col w-full mx-auto">
                
                {/* Question Header */}
                <div className="flex items-center justify-between border-b-2 border-gray-300 pb-3 mb-6">
                   <div className="flex items-center gap-3 w-full">
                       <div className="bg-[#1c1c1c] text-white font-bold px-3 py-1 text-lg rounded-sm leading-none">{currentIndex + 1}</div>
                       <button onClick={toggleReview} className="flex flex-1 items-center gap-1 font-semibold text-gray-600 hover:text-black text-sm">
                          <Bookmark className={`w-5 h-5 ${isMarked ? 'fill-black' : ''}`} />
                          Mark for Review
                       </button>
                   </div>
                </div>
                
                {/* Question Text */}
                <div className="text-[17px] text-gray-900 font-serif leading-relaxed mb-6 whitespace-pre-wrap">
                   {currentQ.text}
                </div>
                
                {/* Save Indicator */}
                <div className="flex justify-end w-full mb-1">
                   <span className="text-gray-500 text-[13px] font-medium tracking-wide">Your response will be saved automatically.</span>
                </div>

                {/* Editor Container */}
                <div className="flex-1 flex flex-col w-full border border-gray-300 rounded shadow-sm overflow-hidden bg-white mt-1">
                   {/* Toolbar */}
                   <div className="w-full bg-[#f8f9fa] border-b border-gray-300 flex items-center px-4 py-2 gap-3 flex-wrap">
                      <button onMouseDown={(e) => { e.preventDefault(); executeCmd('bold'); }} className={`p-1 rounded font-serif font-bold text-lg leading-none w-8 h-8 flex justify-center items-center cursor-pointer transition-all ${activeStyles.bold ? activeClass : inactiveClass}`}>B</button>
                      <button onMouseDown={(e) => { e.preventDefault(); executeCmd('italic'); }} className={`p-1 rounded font-serif italic text-lg leading-none w-8 h-8 flex justify-center items-center cursor-pointer transition-all ${activeStyles.italic ? activeClass : inactiveClass}`}>I</button>
                      <button onMouseDown={(e) => { e.preventDefault(); executeCmd('underline'); }} className={`p-1 rounded font-serif underline font-bold text-lg leading-none w-8 h-8 flex justify-center items-center cursor-pointer transition-all ${activeStyles.underline ? activeClass : inactiveClass}`}>U</button>
                      
                      <div className="w-px h-6 bg-gray-300 mx-1"></div>
                      
                      <button onMouseDown={(e) => { e.preventDefault(); executeCmd('superscript'); }} className={`p-1 rounded font-serif text-sm leading-none flex justify-center items-center px-2 cursor-pointer transition-all h-8 ${activeStyles.superscript ? activeClass : inactiveClass}`}>X<span className="align-super text-[10px] ml-0.5 mt-0.5">2</span></button>
                      <button onMouseDown={(e) => { e.preventDefault(); executeCmd('subscript'); }} className={`p-1 rounded font-serif text-sm leading-none flex justify-center items-center px-2 cursor-pointer transition-all h-8 ${activeStyles.subscript ? activeClass : inactiveClass}`}>X<span className="align-sub text-[10px] ml-0.5 -mt-0.5">2</span></button>
                      
                      <div className="w-px h-6 bg-gray-300 mx-1"></div>
                      
                      <button onMouseDown={(e) => { e.preventDefault(); executeCmd('undo'); }} className="p-1 text-gray-600 hover:text-black hover:bg-gray-200 rounded cursor-pointer w-8 h-8 flex justify-center items-center"><Undo className="w-4 h-4"/></button>
                      <button onMouseDown={(e) => { e.preventDefault(); executeCmd('redo'); }} className="p-1 text-gray-600 hover:text-black hover:bg-gray-200 rounded cursor-pointer w-8 h-8 flex justify-center items-center"><Redo className="w-4 h-4"/></button>
                      
                      <div className="w-px h-6 bg-gray-300 mx-1"></div>
                      
                      <button onMouseDown={(e) => { e.preventDefault(); executeCmd('cut'); }} className="p-1 text-gray-600 hover:text-black hover:bg-gray-200 rounded cursor-pointer w-8 h-8 flex justify-center items-center"><Scissors className="w-4 h-4"/></button>
                      <button onMouseDown={(e) => { e.preventDefault(); executeCmd('copy'); }} className="p-1 text-gray-600 hover:text-black hover:bg-gray-200 rounded cursor-pointer w-8 h-8 flex justify-center items-center"><Copy className="w-4 h-4"/></button>
                      <button onMouseDown={(e) => { e.preventDefault(); navigator.clipboard.readText().then(text => executeCmd('insertText', text)); }} className="p-1 text-gray-600 hover:text-black hover:bg-gray-200 rounded cursor-pointer w-8 h-8 flex justify-center items-center"><ClipboardPaste className="w-4 h-4"/></button>
                      
                      <div className="w-px h-6 bg-gray-300 mx-1"></div>
                      
                      <button onMouseDown={(e) => { e.preventDefault(); executeCmd('insertText', 'Ω'); }} className="p-1 text-gray-600 hover:text-black hover:bg-gray-200 rounded font-serif cursor-pointer w-8 h-8 flex justify-center items-center"><Omega className="w-4 h-4"/></button>
                      <button onMouseDown={(e) => { e.preventDefault(); executeCmd('justifyLeft'); }} className={`p-1 rounded cursor-pointer transition-all w-8 h-8 flex justify-center items-center ${activeStyles.justifyLeft ? activeClass : 'hover:bg-gray-200 text-gray-600 hover:text-black'}`}><AlignLeft className="w-4 h-4"/></button>
                      <button onMouseDown={(e) => { e.preventDefault(); executeCmd('justifyCenter'); }} className={`p-1 rounded cursor-pointer transition-all w-8 h-8 flex justify-center items-center ${activeStyles.justifyCenter ? activeClass : 'hover:bg-gray-200 text-gray-600 hover:text-black'}`}><AlignCenter className="w-4 h-4"/></button>
                      <button onMouseDown={(e) => { e.preventDefault(); executeCmd('justifyRight'); }} className={`p-1 rounded cursor-pointer transition-all w-8 h-8 flex justify-center items-center ${activeStyles.justifyRight ? activeClass : 'hover:bg-gray-200 text-gray-600 hover:text-black'}`}><AlignRight className="w-4 h-4"/></button>
                   </div>
                   
                   {/* Rich Text Editable Area */}
                   <div 
                      contentEditable={true}
                      onInput={(e) => setResponse(e.currentTarget.innerHTML)}
                      suppressContentEditableWarning={true}
                      className="flex-1 w-full outline-none p-6 text-[17px] leading-relaxed text-gray-900 font-sans overflow-y-auto min-h-[300px]"
                   ></div>
                </div>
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
             <button onClick={() => navigate('/exam/submit')} className="bg-[#3155C6] text-white font-bold px-10 py-2.5 rounded-full hover:bg-blue-800 transition-colors shadow-md text-sm">
                Next
             </button>
         </div>
      </footer>

      {/* Navigator Modal (Bottom up) */}
      {showNav && (
          <div className="absolute bottom-[80px] left-1/2 -translate-x-1/2 z-40 bg-white border border-gray-300 shadow-2xl w-fit p-6 pb-4 rounded-t-lg">
             <div className="flex items-center justify-between mb-4 border-b border-dashed border-gray-300 pb-4 w-[400px]">
                <h3 className="font-bold text-gray-900 text-sm">Section II: Free Response</h3>
                <button onClick={() => setShowNav(false)}><X className="w-5 h-5 text-gray-500 hover:text-black"/></button>
             </div>
             
             <div className="flex items-center justify-center gap-6 mb-6 text-sm">
                <div className="flex items-center gap-1.5"><span className="w-4 h-4 bg-[#1c1c1c]"></span> Current</div>
                <div className="flex items-center gap-1.5"><span className="w-4 h-4 border border-dashed border-[#3155C6]"></span> Unanswered</div>
                <div className="flex items-center gap-1.5"><Bookmark className="w-4 h-4 text-[#a51c20] fill-[#a51c20]"/> For Review</div>
             </div>

             <div className="flex flex-wrap gap-2 max-h-[350px] overflow-y-auto mb-6 justify-center pt-4 px-2">
                {displayQuestions.map((q, i) => {
                   const isCurrent = currentIndex === i;
                   const answered = response.trim().length > 0; // if current question has text
                   const marked = reviewMarks[q.id];
                   
                   let btnStyle = 'bg-white text-[#3155C6] border border-dashed border-[#3155C6]'; // unanswered
                   if (isCurrent) btnStyle = 'bg-[#1c1c1c] text-white border-transparent';
                   // Note: in a real app, 'answered' needs to be tracked per question! But here we just use response for the current.

                   return (
                      <button 
                         key={q.id}
                         onClick={() => { setCurrentIndex(i); setShowNav(false); }}
                         className={`relative flex items-center justify-center w-10 h-10 font-bold text-sm transition-colors ${btnStyle} hover:brightness-95`}
                      >
                         {marked && <Bookmark className="absolute -top-1.5 -right-1.5 w-[15px] h-[15px] text-[#a51c20] fill-[#a51c20] z-10 drop-shadow-md"/>}
                         {i + 1}
                      </button>
                   );
                })}
             </div>

             <div className="flex justify-center border-t border-gray-200 pt-4 mt-2">
                 <button className="border border-[#3155C6] text-[#3155C6] font-bold py-1.5 px-8 rounded-full text-sm hover:bg-blue-50 transition-colors">
                    Go to Review Page
                 </button>
             </div>
          </div>
      )}

      {/* Directions Modal (Full Screen) */}
      {(isPaused || showDirections) && (
         <div className="absolute inset-0 z-50 flex items-center justify-center bg-white">
             {/* Modal Content */}
             <div className="w-full max-w-4xl p-10 flex flex-col h-full bg-white relative pb-32 overflow-y-auto">
                 <h2 className="text-[28px] font-bold text-center mb-6 mt-10 text-gray-900 tracking-tight">Section II Directions</h2>
                 
                 {isPaused && (
                    <p className="text-gray-900 mb-8 font-serif text-[17px] text-center border-b border-gray-200 pb-8">
                       <strong>Testing time is paused:</strong> Take a moment to read the directions for the next part of the exam, then click <strong>Resume Testing</strong>.
                    </p>
                 )}
                 
                 <div className="prose prose-lg text-gray-800 max-w-none text-[15.5px] space-y-6 font-serif pt-4 mx-auto w-full">
                     <p>Section II has 3 questions and lasts 1 hour.</p>
                     
                     <p>You may use the available paper for scratch work and planning, but you must write your answers in the free-response booklet. Label parts (e.g., A, B, C) and sub-parts (e.g., i, ii, iii) as needed. Use a pencil or a pen with black or dark blue ink to write your responses.</p>
                     
                     <p>Include correctly labeled graphs, if useful or required, in explaining your answers. A correctly labeled graph must have all axes and curves clearly labeled and must show directional changes. If the question prompts you to "Calculate," you must show how you arrived at your final answer.</p>
                     
                     <p>A calculator is allowed in this section. You may use a handheld calculator that is approved for this exam or the calculator available in this application.</p>
                     
                     <p>You may pace yourself as you answer the questions in this section, or you may use these optional timing recommendations:</p>
                     
                     <p>It is suggested that you spend the first 10 minutes reading all of the questions and planning your answers. Then, it is suggested that you spend about 25 minutes on question 1 and about 12 minutes each on questions 2 and 3.</p>
                     
                     <p>You can go back and forth between questions in this section until time expires. The clock will turn red when 5 minutes remain—<strong>the proctor will not give you any time updates or warnings.</strong></p>
                 </div>
                 
             </div>
             
             {/* Bottom bar for resume */}
             <div className="absolute bottom-0 inset-x-0 h-[90px] border-t-2 border-gray-200 bg-white flex items-center justify-end px-12 z-[60]">
                 <button onClick={() => { setIsPaused(false); setShowDirections(false); }} className="bg-[#facc15] hover:bg-yellow-500 text-black font-bold py-3 px-10 rounded-full shadow-sm text-[15px] border border-yellow-600 transition-all active:scale-95 cursor-pointer">
                     {isPaused ? 'Resume Testing' : 'Close'}
                 </button>
             </div>
         </div>
      )}

    </div>
  );
}
