import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { AntiCheatGuard } from "../../components/AntiCheatGuard.jsx";
import { ExamBreak } from "./ExamBreak.jsx";
import { ExamSubmission } from "./ExamSubmission.jsx";
import { DesmosCalculator } from "../../components/DesmosCalculator.jsx";
import { apExamConfig } from "../../data/apExamConfig.js";
import { APExamEngine } from "./APExamEngine.jsx";

export function APExamOrchestrator() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [currentSectionIndex, setCurrentSectionIndex] = useState(0);
  const [currentPartIndex, setCurrentPartIndex] = useState(0);
  const [isCalculatorOpen, setIsCalculatorOpen] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const sections = apExamConfig.sections;
  const currentSection = sections[currentSectionIndex];

  // If section has parts, get the current part; otherwise null
  const currentPart = currentSection?.parts ? currentSection.parts[currentPartIndex] : null;

  const advancePhase = () => {
    // If the current section has parts, check if there are more parts in it
    if (currentSection.parts && currentPartIndex < currentSection.parts.length - 1) {
       setIsTransitioning(true);
       setTimeout(() => {
          setCurrentPartIndex(prev => prev + 1);
          setIsTransitioning(false);
       }, 2000);
    } else {
       // Move to next section
       if (currentSectionIndex < sections.length - 1) {
          setIsTransitioning(true);
          setTimeout(() => {
             setCurrentSectionIndex(prev => prev + 1);
             setCurrentPartIndex(0); // Reset part index for the new section
             setIsTransitioning(false);
          }, 2000);
       } else {
          // Reached the end, but wait, the last section should be SUBMIT.
          // In our config, we don't have SUBMIT explicitly. We just render ExamSubmission when out of bounds.
          setCurrentSectionIndex(sections.length);
       }
    }
  };

  const handleCheatTerminate = () => {
    // Immediately jump to the end
    setCurrentSectionIndex(sections.length);
  };

  if (isTransitioning) {
     const nextSection = currentSection.parts && currentPartIndex < currentSection.parts.length - 1 
                         ? currentSection 
                         : sections[currentSectionIndex + 1];
     const nextPart = currentSection.parts && currentPartIndex < currentSection.parts.length - 1 
                         ? currentSection.parts[currentPartIndex + 1]
                         : nextSection?.parts?.[0];

     const displayPhase = nextPart ? `${nextSection.name} - ${nextPart.name}` : (nextSection?.name || "Exam");

     return (
        <div className="min-h-screen flex items-center justify-center bg-[#f8fafc]">
           <div className="flex flex-col items-center gap-6">
              <div className="w-12 h-12 border-4 border-gray-300 border-t-purple-700 rounded-full animate-spin"></div>
              <h2 className="text-xl font-bold text-gray-800 tracking-wide">Preparing {displayPhase}...</h2>
           </div>
        </div>
     );
  }

  // Check if we are totally done with all configured sections
  if (currentSectionIndex >= sections.length) {
     return (
        <AntiCheatGuard isActive={false}>
           <ExamSubmission attemptId={id || "mock-ap-submit"} />
        </AntiCheatGuard>
     );
  }

  if (currentSection.type === "BREAK") {
     return (
        <AntiCheatGuard isActive={false}>
           <ExamBreak duration={currentSection.duration} onFinishBreak={advancePhase} />
        </AntiCheatGuard>
     );
  }

  const isCalculatorEnabled = currentPart ? !!currentPart.calculator : false;

  return (
    <AntiCheatGuard isActive={true} maxViolations={3} onTerminate={handleCheatTerminate}>
       <APExamEngine 
          key={`${currentSectionIndex}-${currentPartIndex}`}
          sectionConfig={currentSection}
          partConfig={currentPart}
          onFinishPart={advancePhase}
          onToggleCalculator={() => setIsCalculatorOpen(!isCalculatorOpen)}
       />
       {isCalculatorEnabled && <DesmosCalculator isOpen={isCalculatorOpen} onClose={() => setIsCalculatorOpen(false)} />}
    </AntiCheatGuard>
  );
}
