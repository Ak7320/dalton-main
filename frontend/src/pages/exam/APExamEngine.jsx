import React, { useState, useEffect, useRef } from "react";
import { mockQuestions } from "../../data/apMockQuestions.js";
import { 
   Calculator, Bookmark, ChevronLeft, ChevronRight, Clock, EyeOff, LayoutGrid,
   BatteryMedium, MoreVertical, Edit3, Type, ChevronUp, ChevronDown, X,
   GripVertical, Maximize2, ChevronsRightLeft
} from "lucide-react";

export function APExamEngine({ sectionConfig, partConfig, onFinishPart, onToggleCalculator }) {
  const durationMinutes = partConfig?.duration || 60;
  
  const [timeLeft, setTimeLeft] = useState(durationMinutes * 60);
  const [hideTime, setHideTime] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [reviewMarks, setReviewMarks] = useState({});
  
  const [showDirections, setShowDirections] = useState(false);
  const [showNav, setShowNav] = useState(false);
  
  const [leftWidth, setLeftWidth] = useState(50);
  const isDragging = useRef(false);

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
    if (timeLeft > 0) {
       timer = setInterval(() => { setTimeLeft(prev => prev - 1); }, 1000);
    } else {
       if (onFinishPart) onFinishPart();
    }
    return () => clearInterval(timer);
  }, [timeLeft, onFinishPart]);

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const activeQuestions = mockQuestions.filter(q => q.section === sectionConfig.name && (!partConfig || q.part === partConfig.name));
  
  const displayQuestions = activeQuestions.length > 0 ? activeQuestions : Array.from({ length: 55 }).map((_, i) => ({
      id: `generic-${i}`,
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
    <div style={{ zoom: zoomLevel }} className="flex flex-col h-screen w-full bg-white font-sans text-gray-900 overflow-hidden relative">
      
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
            <div className="flex items-center gap-1 text-gray-500 font-bold text-xs mt-1">
               100% <BatteryMedium className="w-5 h-5"/>
            </div>
            <button className="flex flex-col items-center text-gray-600 hover:text-black mt-0.5">
               <Edit3 className="w-5 h-5"/>
               <span className="text-[10px] font-bold mt-1">Highlights & Notes</span>
            </button>
            <button className="flex flex-col items-center text-gray-600 hover:text-black p-0 mt-0.5">
               <MoreVertical className="w-5 h-5"/>
               <span className="text-[10px] font-bold mt-1">More</span>
            </button>
         </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 flex overflow-hidden relative pb-[80px]">
         
         {/* Left Panel */}
         <div style={{ width: `${leftWidth}%` }} className="h-full overflow-y-auto p-12 relative flex flex-col">
            <h2 className="text-xl font-bold mb-6 max-w-2xl text-gray-900 leading-tight">
               Questions 1 through 5. Read the following poem carefully before you choose your answers.
            </h2>
            
            {currentQ.passage && (
               <div className="prose prose-lg max-w-2xl text-gray-800 font-serif whitespace-pre-wrap leading-relaxed">
                  {currentQ.passage}
               </div>
            )}
         </div>

         {/* Draggable Splitter */}
         <div 
            className="w-1 bg-gray-300 relative cursor-col-resize hover:bg-blue-400 transition-colors flex flex-col justify-center items-center group z-10"
            onMouseDown={() => { isDragging.current = true; }}
         >
            <div className="absolute w-6 h-12 bg-gray-800 rounded flex items-center justify-center -ml-2.5 text-white">
                <ChevronsRightLeft className="w-4 h-4"/>
            </div>
         </div>

         {/* Right Panel */}
         <div style={{ width: `${100 - leftWidth}%` }} className="h-full overflow-y-auto bg-gray-50/50 p-12">
            <div className="max-w-2xl">
                
                {/* Question Header */}
                <div className="flex items-center justify-between border-b-2 border-gray-300 pb-3 mb-6">
                   <div className="flex items-center gap-3">
                       <div className="bg-[#1c1c1c] text-white font-bold px-3 py-1 text-lg rounded-sm">{currentIndex + 1}</div>
                       <button onClick={toggleReview} className="flex items-center gap-1 font-semibold text-gray-600 hover:text-black">
                          <Bookmark className={`w-5 h-5 ${isMarked ? 'fill-black' : ''}`} />
                          Mark for Review
                       </button>
                   </div>
                   
                   <button className="bg-blue-600 text-white p-1 rounded font-bold strike">
                      <span className="line-through decoration-white decoration-2 text-xs px-1">ABC</span>
                   </button>
                </div>
                
                {/* Question Text */}
                <div className="text-lg text-gray-900 font-serif leading-relaxed mb-8 whitespace-pre-wrap">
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
                              <label className={`flex-1 flex items-center gap-4 p-3 rounded-lg border-2 cursor-pointer transition-all ${isSelected ? 'border-gray-900 bg-gray-100' : 'border-gray-400 bg-white hover:border-gray-600'}`}>
                                 <div className="relative shrink-0 flex items-center">
                                    <input 
                                       type="radio" 
                                       name={`q-${currentQ.id}`} 
                                       checked={isSelected} 
                                       onChange={() => handleAnswerSelect(opt)}
                                       className="opacity-0 w-0 h-0 absolute" 
                                    />
                                    <div className={`w-7 h-7 rounded-full border-2 flex items-center justify-center font-bold font-sans text-sm ${isSelected ? 'border-gray-900 bg-gray-900 text-white' : 'border-gray-500 text-gray-700'}`}>
                                       {letter}
                                    </div>
                                 </div>
                                 <span className="text-gray-900 leading-snug font-medium text-[16px]">{opt}</span>
                              </label>
                              <button className="p-2 text-gray-400 hover:text-gray-800 relative group">
                                 <span className="absolute font-bold text-lg left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                                     <span className="line-through decoration-2">{letter}</span>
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
      <footer className="w-full bg-white h-[80px] flex items-center justify-between px-8 border-t-2 border-dashed border-gray-300 absolute bottom-0 z-30">
         <div className="font-bold text-black text-xl flex-1">
            Avery Jordan
         </div>
         
         <div className="flex-1 flex justify-center">
             <button onClick={() => setShowNav(!showNav)} className="bg-[#1c1c1c] text-white px-6 py-2 rounded-full font-bold flex items-center gap-2 hover:bg-black transition-colors">
                Question {currentIndex + 1} of {displayQuestions.length} {showNav ? <ChevronDown className="w-4 h-4"/> : <ChevronUp className="w-4 h-4"/>}
             </button>
         </div>

         <div className="flex-1 flex justify-end gap-4">
             {currentIndex > 0 && (
                 <button onClick={() => setCurrentIndex(currentIndex - 1)} className="text-blue-600 font-bold hover:bg-blue-50 px-6 py-2 rounded-full transition-colors hidden md:block">
                    Back
                 </button>
             )}
             <button 
                onClick={() => {
                   if (currentIndex === displayQuestions.length - 1) {
                      if (onFinishPart) onFinishPart();
                   } else {
                      setCurrentIndex(currentIndex + 1);
                   }
                }}
                className="bg-[#2c65cc] text-white font-bold px-8 py-2 rounded-full hover:bg-blue-800 transition-colors"
             >
                {currentIndex === displayQuestions.length - 1 ? "Next" : "Next"}
             </button>
         </div>
      </footer>

      {/* Directions Modal */}
      {showDirections && (
         <div className="absolute inset-0 z-50 flex items-center justify-center p-4">
             {/* Backdrop Blur */}
             <div className="absolute inset-0 bg-white/70 backdrop-blur-sm" onClick={() => setShowDirections(false)}></div>
             
             {/* Modal Content */}
             <div className="relative bg-white border border-gray-300 shadow-2xl w-full max-w-4xl p-10 z-10 flex flex-col mt-[-10vh]">
                 <div className="prose prose-lg text-gray-900 max-w-none text-[15px] space-y-4 font-serif">
                     <p>Section I has 55 multiple-choice questions and lasts 1 hour.</p>
                     
                     <p>This section consists of selections from literary works and questions on their content, form, and style. After reading each passage or poem, select the best answer to each question. Note: Pay particular attention to the requirements of questions that contain the words "NOT," "LEAST," or "EXCEPT."</p>
                     
                     <p>For questions that reference a part of the text provided, you can click on the » symbol in the question to automatically scroll to the referenced location.</p>
                     
                     <p>You can go back and forth between questions in this section until time expires. The clock will turn red when 5 minutes remain—the proctor will not give you any time updates or warnings.</p>
                 </div>
                 
                 <div className="flex justify-end mt-12 w-full">
                     <button onClick={() => setShowDirections(false)} className="bg-[#facc15] hover:bg-yellow-500 text-black font-bold py-2 px-8 rounded-full shadow-sm text-sm border border-yellow-600">
                         Close
                     </button>
                 </div>
             </div>
         </div>
      )}

      {/* Navigator Modal (Bottom up) */}
      {showNav && (
          <div className="absolute bottom-[80px] left-1/2 -translate-x-1/2 z-40 bg-white border border-gray-300 shadow-xl w-fit p-6 pb-4 rounded-t-lg shadow-[0_-10px_20px_rgba(0,0,0,0.1)]">
             <div className="flex items-center justify-between mb-4 border-b pb-4">
                <h3 className="font-bold text-gray-900">Section I: Multiple Choice Questions</h3>
                <button onClick={() => setShowNav(false)}><X className="w-5 h-5 text-gray-500 hover:text-black"/></button>
             </div>
             
             <div className="flex items-center justify-center gap-6 mb-6 text-sm">
                <div className="flex items-center gap-1.5"><span className="w-3 h-4 bg-gray-900"></span> Current</div>
                <div className="flex items-center gap-1.5"><span className="w-4 h-4 border-2 border-dashed border-gray-400"></span> Unanswered</div>
                <div className="flex items-center gap-1.5"><Bookmark className="w-4 h-4 text-red-700 fill-red-700"/> For Review</div>
             </div>

             <div className="grid grid-cols-10 gap-3 max-h-[400px] overflow-y-auto mb-6 pr-2">
                {displayQuestions.map((q, i) => {
                   const isCurrent = currentIndex === i;
                   const answered = !!answers[q.id];
                   const marked = reviewMarks[q.id];
                   return (
                      <button 
                         key={q.id}
                         onClick={() => { setCurrentIndex(i); setShowNav(false); }}
                         className={`relative flex items-center justify-center w-8 h-8 font-bold text-sm ${isCurrent ? 'bg-gray-900 text-white' : (answered ? 'bg-blue-100 text-blue-900 border-2 border-blue-600' : 'bg-white text-blue-700 border-2 border-dashed border-gray-400')} hover:brightness-95`}
                      >
                         {marked && <Bookmark className="absolute -top-3 left-1/2 -translate-x-1/2 w-4 h-4 text-red-700 fill-red-700 z-10"/>}
                         {isCurrent && marked && <Bookmark className="absolute -top-3 left-1/2 -translate-x-1/2 w-4 h-4 text-red-700 fill-red-700 z-10 bg-white p-0.5 rounded-sm"/>}
                         {i + 1}
                      </button>
                   );
                })}
             </div>

             <div className="flex justify-center border-t pt-4">
                 <button className="border-2 border-blue-600 text-blue-700 font-bold py-1.5 px-6 rounded-full text-sm hover:bg-blue-50">
                    Go to Review Page
                 </button>
             </div>
          </div>
      )}

    </div>
  );
}
