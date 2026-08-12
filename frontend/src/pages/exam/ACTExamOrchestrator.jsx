import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { attemptService } from "../../services/attempt.service.js";
import { ACTExamEngine } from "./ACTExamEngine.jsx";
import { ExamSubmission } from "./ExamSubmission.jsx";
import { ExamBreak } from "./ExamBreak.jsx";
import { DesmosCalculator } from "../../components/DesmosCalculator.jsx";
import { AntiCheatGuard } from "../../components/AntiCheatGuard.jsx";

const EXAM_FLOW = [
  "ENGLISH",
  "MATH",
  "BREAK",
  "READING",
  "SCIENCE",
  "WRITING",
  "SUBMIT"
];

export function ACTExamOrchestrator() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const { data: attemptResponse, isLoading } = useQuery({
     queryKey: ["attempt", id],
     queryFn: () => attemptService.getAttempt(id),
     enabled: !!id
  });

  const [currentPhaseIndex, setCurrentPhaseIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isCalculatorOpen, setIsCalculatorOpen] = useState(false);
  
  const currentPhase = EXAM_FLOW[currentPhaseIndex];
  const isMathPhase = currentPhase === "MATH";

  if (isLoading) {
      return (
         <div className="min-h-screen flex items-center justify-center bg-[#f8fafc]">
            <div className="flex flex-col items-center gap-6">
               <div className="w-12 h-12 border-4 border-gray-300 border-t-[#00386b] rounded-full animate-spin"></div>
               <h2 className="text-xl font-bold text-gray-800 tracking-wide">Loading ACT Engine...</h2>
            </div>
         </div>
      );
  }

  const attempt = attemptResponse?.attempt;
  const examId = attempt?.examId?._id || "act-exam-id";
  const sectionId = attempt?.examId?.sections?.[currentPhaseIndex]?._id || "act-section-id";

  const advancePhase = async () => {
    if (currentPhaseIndex < EXAM_FLOW.length - 1) {
       try {
           await attemptService.nextSection(id);
       } catch (error) {}

       const nextPhase = EXAM_FLOW[currentPhaseIndex + 1];
       if (nextPhase !== "SUBMIT" && nextPhase !== "BREAK") {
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

  const handleCheatTerminate = () => {
     setCurrentPhaseIndex(EXAM_FLOW.indexOf("SUBMIT"));
  };

  if (isTransitioning) {
     const nextPhaseName = EXAM_FLOW[currentPhaseIndex + 1];
     if (nextPhaseName === "ENGLISH") phaseDisplay = "English Section";
     if (nextPhaseName === "MATH") phaseDisplay = "Math Section";
     if (nextPhaseName === "READING") phaseDisplay = "Reading Section";
     if (nextPhaseName === "SCIENCE") phaseDisplay = "Science Section";
     if (nextPhaseName === "WRITING") phaseDisplay = "Writing Section";

     return (
        <div className="min-h-screen flex items-center justify-center bg-[#f4f4f4]">
           <div className="flex flex-col items-center gap-6">
              <div className="w-12 h-12 border-4 border-gray-300 border-t-[#00386b] rounded-full animate-spin"></div>
              <h2 className="text-xl font-bold text-[#00386b] tracking-wide">Preparing {phaseDisplay}...</h2>
           </div>
        </div>
     );
  }

  const isModulePhase = currentPhase !== "SUBMIT" && currentPhase !== "BREAK";

  return (
    <AntiCheatGuard isActive={isModulePhase} maxViolations={3} onTerminate={handleCheatTerminate}>
      {currentPhase === "ENGLISH" && (
         <ACTExamEngine key="eng" sectionName="English" onFinishModule={advancePhase} moduleConfig={{ time: 35, questions: 50, hasPassage: true }} attemptId={id} examId={examId} sectionId={sectionId} />
      )}
      {currentPhase === "MATH" && (
         <ACTExamEngine key="math" sectionName="Math" onFinishModule={advancePhase} moduleConfig={{ time: 50, questions: 45, hasPassage: false }} onToggleCalculator={() => setIsCalculatorOpen(!isCalculatorOpen)} attemptId={id} examId={examId} sectionId={sectionId} />
      )}
      {currentPhase === "BREAK" && (
         <ExamBreak onFinishBreak={advancePhase} />
      )}
      {currentPhase === "READING" && (
         <ACTExamEngine key="read" sectionName="Reading" onFinishModule={advancePhase} moduleConfig={{ time: 40, questions: 36, hasPassage: true }} attemptId={id} examId={examId} sectionId={sectionId} />
      )}
      {currentPhase === "SCIENCE" && (
         <ACTExamEngine key="sci" sectionName="Science (Optional)" onFinishModule={advancePhase} moduleConfig={{ time: 40, questions: 40, hasPassage: true }} attemptId={id} examId={examId} sectionId={sectionId} />
      )}
      {currentPhase === "WRITING" && (
         <ACTExamEngine key="write" sectionName="Writing (Optional)" onFinishModule={advancePhase} moduleConfig={{ time: 40, questions: 1, hasPassage: true }} attemptId={id} examId={examId} sectionId={sectionId} />
      )}
      {currentPhase === "SUBMIT" && (
         <ExamSubmission attemptId={id} />
      )}
      
      {isMathPhase && <DesmosCalculator isOpen={isCalculatorOpen} onClose={() => setIsCalculatorOpen(false)} />}
    </AntiCheatGuard>
  );
}
