import React, { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/ui/Card.jsx";
import { Button } from "@/ui/Button.jsx";
import { Badge } from "@/ui/Badge.jsx";
import { PlayCircle, Target, Sparkles, RefreshCw, CheckCircle, Circle, Calendar as CalendarIcon, MoveRight } from "lucide-react";

export function StudyPlanPage() {
  const [activeView, setActiveView] = useState("daily");

  const dailyTasks = [
    { title: "Algebra Foundation Interactive Video", duration: "15m", type: "Video", completed: true },
    { title: "Linear Equations Practice Set", duration: "30m", type: "Practice", completed: false },
    { title: "Review Diagnostic Mistakes", duration: "20m", type: "Review", completed: false },
  ];

  const weeklyMilestones = [
    { day: "Monday", text: "Complete Math Module 1", status: "done" },
    { day: "Tuesday", text: "Grammar Core Rules Drill", status: "done" },
    { day: "Wednesday", text: "Reading Comprehension Strategy", status: "pending" },
    { day: "Thursday", text: "Mid-week Mini Mock Test", status: "pending" },
    { day: "Friday", text: "Weakness Reinforcement", status: "pending" },
  ];

  return (
    <div className="flex flex-col gap-8 max-w-6xl mx-auto p-6 md:p-8">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-divider pb-4">
        <div>
          <h1 className="text-3xl font-bold text-darkBlue mb-1">Your Study Plan</h1>
          <p className="text-secondaryText text-[16px]">AI-curated pathway mapped strictly to your target 1550 score.</p>
        </div>
        <Button variant="outline" className="flex items-center gap-2 font-semibold">
           <RefreshCw className="w-4 h-4" /> Regenerate Plan
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left/Main Column */}
        <div className="lg:col-span-2 flex flex-col gap-8">
           
           {/* Continue Learning */}
           <Card className="bg-header border-primaryBlue">
              <CardContent className="p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                 <div className="flex items-start gap-4">
                    <div className="h-12 w-12 shrink-0 rounded-full bg-primaryBlue text-white flex items-center justify-center mt-1">
                       <PlayCircle className="w-6 h-6" />
                    </div>
                    <div>
                       <Badge variant="default" className="mb-2">Up Next</Badge>
                       <h2 className="text-xl font-bold text-primaryText">Linear Equations Practice Set</h2>
                       <p className="text-secondaryText text-sm mt-1">Expected time: 30 minutes • Targeted Weakness</p>
                    </div>
                 </div>
                 <Button variant="primary" size="lg">Start Task</Button>
              </CardContent>
           </Card>

           {/* Schedule Tabs */}
           <div>
              <div className="flex items-center gap-4 mb-4 border-b border-divider">
                 <button 
                   onClick={() => setActiveView("daily")}
                   className={`pb-2 font-bold px-2 ${activeView === "daily" ? "text-primaryBlue border-b-2 border-primaryBlue" : "text-secondaryText"}`}
                 >
                   Daily Plan
                 </button>
                 <button 
                   onClick={() => setActiveView("weekly")}
                   className={`pb-2 font-bold px-2 ${activeView === "weekly" ? "text-primaryBlue border-b-2 border-primaryBlue" : "text-secondaryText"}`}
                 >
                   Weekly Map
                 </button>
              </div>

              {activeView === "daily" ? (
                 <div className="flex flex-col gap-3">
                    {dailyTasks.map((task, idx) => (
                       <Card key={idx} className={task.completed ? "opacity-60 bg-[#FAFAFA]" : ""}>
                          <CardContent className="p-4 flex items-center justify-between">
                             <div className="flex items-center gap-4">
                                {task.completed ? <CheckCircle className="text-green-600 w-5 h-5" /> : <Circle className="text-answerBorder w-5 h-5" />}
                                <div>
                                   <h4 className={`font-semibold ${task.completed ? "line-through text-secondaryText" : "text-primaryText"}`}>
                                     {task.title}
                                   </h4>
                                   <p className="text-[12px] font-medium text-secondaryText mt-1">
                                      {task.type} • {task.duration}
                                   </p>
                                </div>
                             </div>
                             {!task.completed && (
                                <MoveRight className="text-primaryBlue w-5 h-5 cursor-pointer hover:translate-x-1 transition-transform" />
                             )}
                          </CardContent>
                       </Card>
                    ))}
                 </div>
              ) : (
                 <div className="flex flex-col gap-4 border-l-2 border-divider ml-3 pl-6 relative">
                    {weeklyMilestones.map((ms, idx) => (
                       <div key={idx} className="relative">
                          <div className={`absolute -left-[33px] top-1 h-4 w-4 rounded-full border-2 bg-white ${ms.status === "done" ? "border-green-600" : "border-divider"}`}></div>
                          <Badge variant="secondary" className="mb-1">{ms.day}</Badge>
                          <p className={`font-medium ${ms.status === "done" ? "text-secondaryText" : "text-primaryText"}`}>{ms.text}</p>
                       </div>
                    ))}
                 </div>
              )}
           </div>

           {/* Recommendations */}
           <div>
              <h2 className="text-xl font-bold text-primaryText mb-4">AI Recommendations</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 <Card className="hover:border-highlight transition-colors cursor-pointer bg-[#FFF8E1]">
                    <CardContent className="p-4 relative">
                       <Sparkles className="absolute top-4 right-4 w-5 h-5 text-[#D4AF37]" />
                       <Badge className="bg-[#D4AF37] hover:bg-[#D4AF37] mb-2 text-white">Priority Push</Badge>
                       <h4 className="font-bold text-primaryText">Focus on Trigonometry</h4>
                       <p className="text-[14px] text-secondaryText mt-1">Based on diagnostic performance, investing 2 hours here will boost scores by roughly +40 pts.</p>
                    </CardContent>
                 </Card>
                 <Card className="hover:border-primaryBlue transition-colors cursor-pointer">
                    <CardContent className="p-4">
                       <Badge variant="outline" className="mb-2">Article</Badge>
                       <h4 className="font-bold text-primaryText">Reading Pacing Strategies</h4>
                       <p className="text-[14px] text-secondaryText mt-1">You are spending an average of 2m10s per reading block. Read this guide to cut time safely.</p>
                    </CardContent>
                 </Card>
              </div>
           </div>

        </div>

        {/* Right Column */}
        <div className="flex flex-col gap-8">
           
           <Card>
              <CardHeader className="pb-3 border-b border-divider">
                 <CardTitle className="flex items-center gap-2">
                    <Target className="w-5 h-5 text-primaryBlue" /> Weekly Goals
                 </CardTitle>
              </CardHeader>
              <CardContent className="pt-4 space-y-4">
                 <div>
                    <div className="flex justify-between text-[14px] mb-1">
                       <span className="font-medium text-primaryText">Study Hours</span>
                       <span className="text-primaryBlue font-bold">4.5 / 8</span>
                    </div>
                    <div className="w-full h-2 bg-header rounded-full">
                       <div className="h-full bg-primaryBlue rounded-full" style={{ width: "55%" }}></div>
                    </div>
                 </div>
                 <div>
                    <div className="flex justify-between text-[14px] mb-1">
                       <span className="font-medium text-primaryText">Modules Completed</span>
                       <span className="text-primaryBlue font-bold">2 / 5</span>
                    </div>
                    <div className="w-full h-2 bg-header rounded-full">
                       <div className="h-full bg-primaryBlue rounded-full" style={{ width: "40%" }}></div>
                    </div>
                 </div>
                 <div>
                    <div className="flex justify-between text-[14px] mb-1">
                       <span className="font-medium text-primaryText">Practice Accuracy</span>
                       <span className="text-green-600 font-bold">85% Target</span>
                    </div>
                    <div className="w-full h-2 bg-header rounded-full">
                       <div className="h-full bg-green-600 rounded-full" style={{ width: "85%" }}></div>
                    </div>
                 </div>
              </CardContent>
           </Card>

           <Card>
              <CardHeader className="pb-3">
                 <CardTitle className="flex items-center gap-2">
                    <CalendarIcon className="w-5 h-5 text-primaryBlue" /> Calendar
                 </CardTitle>
              </CardHeader>
              <CardContent>
                 <div className="w-full h-[220px] rounded border border-divider bg-header flex items-center justify-center text-sm font-medium text-secondaryText">
                    Monthly Calendar View Grid
                 </div>
              </CardContent>
           </Card>

        </div>

      </div>
    </div>
  );
}
