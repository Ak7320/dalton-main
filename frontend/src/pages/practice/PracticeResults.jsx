import React from "react";
import { Button } from "@/ui/Button.jsx";
import { Card, CardContent, CardHeader, CardTitle } from "@/ui/Card.jsx";
import { Badge } from "@/ui/Badge.jsx";
import { Link } from "react-router-dom";

export function PracticeResults() {
  return (
    <div className="flex flex-col gap-8 max-w-4xl mx-auto p-6 md:p-8">
      <div className="text-center py-8">
         <h1 className="text-3xl font-bold text-darkBlue mb-2">Session Complete</h1>
         <p className="text-secondaryText text-lg">Great job! Here is how you performed.</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
         <div className="bg-header border border-divider rounded-xl p-4 text-center">
            <span className="block text-sm text-secondaryText mb-1">Score</span>
            <span className="block text-2xl font-bold text-primaryBlue">85%</span>
         </div>
         <div className="bg-header border border-divider rounded-xl p-4 text-center">
            <span className="block text-sm text-secondaryText mb-1">Correct</span>
            <span className="block text-2xl font-bold text-green-600">17/20</span>
         </div>
         <div className="bg-header border border-divider rounded-xl p-4 text-center">
            <span className="block text-sm text-secondaryText mb-1">Time/Q</span>
            <span className="block text-2xl font-bold text-primaryText">1m 12s</span>
         </div>
         <div className="bg-header border border-divider rounded-xl p-4 text-center">
            <span className="block text-sm text-secondaryText mb-1">XP Gained</span>
            <span className="block text-2xl font-bold text-highlight">+150</span>
         </div>
      </div>

      <Card>
         <CardHeader>
            <CardTitle>Mistake Review</CardTitle>
         </CardHeader>
         <CardContent className="space-y-4">
            <div className="p-4 rounded-lg border border-reviewFlag bg-white">
               <div className="flex justify-between items-center mb-2">
                  <Badge variant="danger">Incorrect</Badge>
                  <span className="text-sm font-medium text-primaryBlue hover:underline cursor-pointer">View Explanation</span>
               </div>
               <p className="text-primaryText font-medium mb-3">What is the capital of Assyria?</p>
               <div className="flex gap-2">
                  <div className="px-3 py-1 rounded bg-[#FDE8E8] text-reviewFlag text-sm border border-reviewFlag font-medium">Your answer: Nineveh</div>
                  <div className="px-3 py-1 rounded bg-[#E8F5E9] text-green-700 text-sm border border-green-700 font-medium">Correct: Assur</div>
               </div>
            </div>
         </CardContent>
      </Card>

      <div className="flex gap-4 justify-center mt-4">
         <Button asChild variant="outline" size="lg">
            <Link to="/practice/dashboard">Exit Practice</Link>
         </Button>
         <Button asChild variant="primary" size="lg">
            <Link to="/practice/adaptive">Next Session</Link>
         </Button>
      </div>

    </div>
  );
}
