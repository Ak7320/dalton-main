import React from "react";
import { Button } from "@/ui/Button.jsx";
import { Badge } from "@/ui/Badge.jsx";
import { Link, useNavigate } from "react-router-dom";

export function ExamModuleProgress() {
  const navigate = useNavigate();
  // Dummy data representing question states
  const questions = Array.from({ length: 27 }, (_, i) => ({
     id: i + 1,
     status: i < 20 ? "answered" : i === 22 ? "flagged" : "unanswered",
  }));

  return (
    <div className="flex flex-col h-full items-center justify-center p-6 w-full">
      <div className="w-full max-w-4xl bg-white p-8 rounded-xl border border-divider shadow-sm">
         <h1 className="text-2xl font-bold text-darkBlue mb-2 text-center">Module 1 Review</h1>
         <p className="text-center text-secondaryText mb-8">Review your progress before moving to the next section or taking a break.</p>

         <div className="flex items-center gap-6 justify-center mb-8 bg-header py-4 rounded-lg border border-divider">
            <div className="flex items-center gap-2">
               <div className="w-4 h-4 rounded-full bg-primaryBlue"></div>
               <span className="text-sm font-medium">Answered (20)</span>
            </div>
            <div className="flex items-center gap-2">
               <div className="w-4 h-4 rounded-full border border-answerBorder bg-white"></div>
               <span className="text-sm font-medium">Unanswered (6)</span>
            </div>
            <div className="flex items-center gap-2">
               <div className="w-4 h-4 rounded-full bg-reviewFlag"></div>
               <span className="text-sm font-medium">Flagged (1)</span>
            </div>
         </div>

         <div className="grid grid-cols-7 sm:grid-cols-9 gap-3 mb-10">
            {questions.map((q) => (
               <button 
                  key={q.id}
                  className={`w-10 h-10 flex items-center justify-center rounded-sm font-bold border transition-colors ${
                     q.status === 'answered' ? 'bg-primaryBlue text-white border-primaryBlue' :
                     q.status === 'flagged' ? 'bg-reviewFlag text-white border-reviewFlag' :
                     'bg-white text-secondaryText border-answerBorder hover:bg-header hover:border-primaryBlue'
                  }`}
               >
                  {q.id}
               </button>
            ))}
         </div>
         
         <div className="flex justify-between border-t border-divider pt-6">
            <Button onClick={() => navigate("/exam/engine/1")} variant="outline" size="lg">Return to Questions</Button>
            <Button onClick={() => navigate("/exam/break/1")} variant="primary" size="lg">Submit Module</Button>
         </div>
      </div>
    </div>
  );
}
