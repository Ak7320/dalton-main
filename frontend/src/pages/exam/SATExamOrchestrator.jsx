import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ExamEngine } from "./ExamEngine.jsx";
import { ExamMathEngine } from "./ExamMathEngine.jsx";
import { ExamBreak } from "./ExamBreak.jsx";
import { ExamSubmission } from "./ExamSubmission.jsx";
import { DesmosCalculator } from "../../components/DesmosCalculator.jsx";

const EXAM_FLOW = [
  "READING_MODULE_1",
  "READING_MODULE_2",
  "BREAK",
  "MATH_MODULE_1",
  "MATH_MODULE_2",
  "SUBMIT"
];

export function SATExamOrchestrator() {
  const [currentPhaseIndex, setCurrentPhaseIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isCalculatorOpen, setIsCalculatorOpen] = useState(false);
  
  const currentPhase = EXAM_FLOW[currentPhaseIndex];
  const isMathPhase = currentPhase.includes("MATH");

  const advancePhase = () => {
    if (currentPhaseIndex < EXAM_FLOW.length - 1) {
       // Only show transition for module to module, not to break or submit
       const nextPhase = EXAM_FLOW[currentPhaseIndex + 1];
       if (nextPhase.includes("MODULE")) {
           setIsTransitioning(true);
           setTimeout(() => {
               setIsTransitioning(false);
               setCurrentPhaseIndex(currentPhaseIndex + 1);
           }, 2500);
       } else {
           setCurrentPhaseIndex(currentPhaseIndex + 1);
       }
    }
  };

  if (isTransitioning) {
     const nextPhaseName = EXAM_FLOW[currentPhaseIndex + 1];
     let phaseDisplay = "Module";
     if (nextPhaseName === "READING_MODULE_2") phaseDisplay = "Reading & Writing Module 2";
     if (nextPhaseName === "MATH_MODULE_1") phaseDisplay = "Math Module 1";
     if (nextPhaseName === "MATH_MODULE_2") phaseDisplay = "Math Module 2";

     return (
        <div className="min-h-screen flex items-center justify-center bg-[#f8fafc]">
           <div className="flex flex-col items-center gap-6">
              <div className="w-12 h-12 border-4 border-gray-300 border-t-[#3155C6] rounded-full animate-spin"></div>
              <h2 className="text-xl font-bold text-gray-800 tracking-wide">Preparing {phaseDisplay}...</h2>
           </div>
        </div>
     );
  }

  return (
    <>
      {currentPhase === "READING_MODULE_1" && (
         <ExamEngine key="rw1" onFinishModule={advancePhase} moduleConfig={{ title: "Reading and Writing: Module 1", time: 32, questions: 27 }} />
      )}
      {currentPhase === "READING_MODULE_2" && (
         <ExamEngine key="rw2" onFinishModule={advancePhase} moduleConfig={{ title: "Reading and Writing: Module 2", time: 32, questions: 27 }} />
      )}
      {currentPhase === "BREAK" && (
         <ExamBreak onFinishBreak={advancePhase} />
      )}
      {currentPhase === "MATH_MODULE_1" && (
         <ExamMathEngine key="math1" onFinishModule={advancePhase} moduleConfig={{ title: "Math: Module 1", time: 35, questions: 22 }} onToggleCalculator={() => setIsCalculatorOpen(!isCalculatorOpen)} />
      )}
      {currentPhase === "MATH_MODULE_2" && (
         <ExamMathEngine key="math2" onFinishModule={advancePhase} moduleConfig={{ title: "Math: Module 2", time: 35, questions: 22 }} onToggleCalculator={() => setIsCalculatorOpen(!isCalculatorOpen)} />
      )}
      {currentPhase === "SUBMIT" && (
         <ExamSubmission />
      )}
      
      {/* Persisted Calculator Instance for Math Modules Only */}
      {isMathPhase && <DesmosCalculator isOpen={isCalculatorOpen} onClose={() => setIsCalculatorOpen(false)} />}
    </>
  );
}
