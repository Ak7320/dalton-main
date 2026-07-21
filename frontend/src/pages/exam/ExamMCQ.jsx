import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Clock, Bookmark, Camera, ChevronLeft, ChevronRight, Edit3 } from "lucide-react";

export function ExamMCQ() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [selectedOption, setSelectedOption] = useState("B");

  const handleNextSection = () => {
    navigate(`/exam/frq/${id}`);
  };

  const options = ["A", "B", "C", "D"];
  const answers = ["Haphazard", "Premeditated", "Linear", "Predictable"];

  return (
    <div className="flex flex-col min-h-screen w-full bg-[#F8F9FB] font-sans">
      
      {/* Top Navbar */}
      <nav className="flex items-center justify-between px-8 py-4 bg-white border-b border-gray-100">
        <div className="font-extrabold text-[#1a1a2e] text-xl tracking-wide">
           DALTON PREP<span className="text-[#3b5bdb]">.</span>
        </div>
        <div className="flex items-center gap-8 text-sm font-semibold text-[#495057]">
           <button className="hover:text-[#3b5bdb] transition-colors">Home</button>
           <button className="hover:text-[#3b5bdb] transition-colors">About</button>
           <button className="text-[#3b5bdb]">Quiz</button>
           <button className="hover:text-[#3b5bdb] transition-colors">Contact Us</button>
           <div className="w-8 h-8 rounded-full bg-[#E5F0FF] border border-[#CCE0FF]"></div>
        </div>
      </nav>

      {/* Header Info Banner */}
      <div className="px-8 mt-6 max-w-6xl mx-auto w-full flex items-center justify-between">
         <div className="flex flex-col w-full">
            
            <div className="flex items-center justify-between w-full">
               <div className="flex flex-col">
                  <h1 className="text-xl font-bold text-[#1E293B]">Reading and Writing</h1>
                  <p className="text-sm font-medium text-gray-500 mt-1">Section 1, Module 1</p>
               </div>

               <div className="flex flex-col items-center flex-1 max-w-md mx-8">
                  <span className="text-xs font-bold text-gray-600 mb-1">36%</span>
                  <div className="w-full h-2.5 bg-[#E2E8F0] rounded-full overflow-hidden">
                     <div className="bg-[#3155C6] w-[36%] h-full rounded-full"></div>
                  </div>
               </div>

               <div className="flex flex-col items-center bg-[#FCE8F0] px-6 py-2 rounded-xl text-center">
                  <span className="text-xs font-bold text-red-400 mb-0.5">Time Left</span>
                  <span className="text-xl font-extrabold text-[#D21C1C]">02:10:22</span>
               </div>
            </div>

            {/* Question Bubbles */}
            <div className="flex items-center gap-2.5 mt-8 overflow-x-auto pb-2 no-scrollbar">
               {[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17].map((num) => {
                  let styles = "bg-[#EDF3FC] text-[#3155C6]";
                  if (num === 6) styles = "bg-[#A6192E] text-white"; // current
                  if (num === 11) styles = "bg-[#3155C6] text-white"; // answered
                  
                  return (
                    <button key={num} className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-colors shrink-0 ${styles}`}>
                       {num.toString().padStart(2, '0')}
                    </button>
                  )
               })}
               <button className="w-8 h-8 rounded flex items-center justify-center text-gray-400 hover:text-gray-800 shrink-0">
                  <ChevronRight className="w-5 h-5" />
               </button>
            </div>

         </div>
      </div>

      {/* Main Content Areas */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-8 mt-6 mb-20 flex gap-6">
         
         {/* Left Pane: Passage */}
         <div className="w-[50%] flex flex-col gap-4">
            <div className="bg-white rounded-2xl shadow-sm border border-[#E2E8F0] p-8 flex-1 flex flex-col">
               <div className="prose text-gray-800 font-serif leading-loose text-base">
                  Set in a world where science fiction tropes exist as everyday realities, Charles Yu's 2010 novel <em>How to Live Safely in a Science Fictional Universe</em> traces a time traveler's quest to find his father. Because the journey at the novel's center is so ______, with the protagonist ricocheting chaotically across time, the reader often wonders whether the pair will ever be reunited.
               </div>
               
               <div className="mt-8 pt-6 border-t border-[#F1F5F9] font-bold text-gray-900 leading-relaxed text-base">
                  Which choice completes the text with the most logical and precise word or phrase?
               </div>

               <div className="mt-auto pt-16 flex items-center justify-between">
                  <button className="flex items-center gap-2 text-gray-500 hover:text-gray-900 transition-colors">
                     <Edit3 className="w-5 h-5" />
                     <span className="text-sm font-semibold tracking-wide">Highlights & Notes</span>
                  </button>
                  <button className="text-gray-400 hover:text-gray-800 transition-colors">
                     <Camera className="w-6 h-6" />
                  </button>
               </div>
            </div>

            <button className="bg-[#EDF3FC] text-[#3155C6] font-bold px-6 py-3.5 rounded-xl self-start flex items-center gap-2 hover:bg-[#DCE7F9] transition-colors">
               <Bookmark className="w-5 h-5 fill-current" />
               For Review
            </button>
         </div>

         {/* Right Pane: Options */}
         <div className="w-[50%] flex flex-col justify-between">
            
            <div className="flex flex-col gap-4">
               {options.map((opt, i) => {
                  const isSelected = selectedOption === opt;
                  return (
                     <button
                       key={opt}
                       onClick={() => setSelectedOption(opt)}
                       className={`flex items-center p-6 rounded-2xl border-2 transition-all text-left ${
                          isSelected 
                             ? "bg-[#3155C6] border-[#3155C6]" 
                             : "bg-white border-transparent shadow-sm hover:border-gray-200"
                       }`}
                     >
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm shrink-0 mr-6 ${
                           isSelected ? "bg-white text-[#3155C6]" : "bg-[#EDF3FC] text-[#3155C6]"
                        }`}>
                           {opt}
                        </div>
                        <span className={`text-base font-medium ${isSelected ? "text-white" : "text-gray-800"}`}>
                           {answers[i]}
                        </span>
                     </button>
                  )
               })}
            </div>

            <div className="flex items-center self-end gap-4 mt-8">
               <button className="bg-[#EDF3FC] text-[#3155C6] font-bold px-8 py-3.5 rounded-xl flex items-center gap-2 hover:bg-[#DCE7F9] transition-colors">
                  <ChevronLeft className="w-5 h-5" /> Previous
               </button>
               <button onClick={handleNextSection} className="bg-[#3155C6] text-white font-bold px-10 py-3.5 rounded-xl shadow-md shadow-blue-500/20 flex items-center gap-2 hover:bg-[#254CCA] transition-colors">
                  Next <ChevronRight className="w-5 h-5" />
               </button>
            </div>
         </div>

      </main>

    </div>
  );
}
