import React, { useState } from "react";
import { Button } from "@/ui/Button.jsx";
import { Badge } from "@/ui/Badge.jsx";
import { useNavigate } from "react-router-dom";

export function AdaptivePractice() {
  const navigate = useNavigate();
  const [selectedOption, setSelectedOption] = useState(null);

  const options = ["A", "B", "C", "D"];
  const questionContent = "If 3x - 5 = 16, what is the value of x?";

  return (
    <div className="flex flex-col h-full max-w-4xl mx-auto items-center p-6 gap-8">
      
      {/* Timer & Meta Area */ }
      <div className="w-full flex justify-between items-center border-b border-divider pb-4">
         <Badge variant="outline">Question 1</Badge>
         <div className="font-bold text-primaryBlue text-timer tracking-wide">00:45</div>
      </div>

      {/* Question Area */}
      <div className="w-full flex flex-col gap-6">
         <h2 className="text-xl font-medium text-primaryText leading-relaxed">
            {questionContent}
         </h2>

         <div className="flex flex-col gap-4 mt-4 w-full md:w-3/4">
            {options.map((opt) => (
              <button
                key={opt}
                onClick={() => setSelectedOption(opt)}
                className={`flex items-center w-full min-h-[56px] rounded-lg border px-4 py-3 text-left font-medium transition-colors ${
                  selectedOption === opt 
                    ? "border-primaryBlue bg-header text-primaryBlue" 
                    : "border-answerBorder bg-white text-secondaryText hover:border-primaryText hover:bg-header"
                }`}
              >
                <div className={`flex items-center justify-center w-8 h-8 rounded-full border mr-4 shrink-0 transition-colors ${
                   selectedOption === opt ? "border-primaryBlue bg-primaryBlue text-white" : "border-answerBorder"
                }`}>
                   {opt}
                </div>
                <span>This is option {opt} content</span>
              </button>
            ))}
         </div>
      </div>

      <div className="w-full flex justify-end mt-auto pt-6 border-t border-divider">
         <Button 
            disabled={!selectedOption} 
            onClick={() => navigate("/practice/results")}
            size="lg"
         >
            Submit Answer
         </Button>
      </div>

    </div>
  );
}
