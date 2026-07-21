import React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/ui/Card.jsx";
import { Badge } from "@/ui/Badge.jsx";
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer,
  BarChart, Bar, Legend,
  Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis
} from "recharts";

const progressData = [
  { name: "Diagnostic", score: 1100 },
  { name: "Practice 1", score: 1250 },
  { name: "Practice 2", score: 1320 },
  { name: "Practice 3", score: 1380 },
  { name: "Mock Exam 1", score: 1450 },
];

const subjectData = [
  { subject: "Algebra", correct: 85, incorrect: 15 },
  { subject: "Geometry", correct: 60, incorrect: 40 },
  { subject: "Advanced Math", correct: 75, incorrect: 25 },
  { subject: "Info & Ideas", correct: 90, incorrect: 10 },
  { subject: "Craft & Structure", correct: 80, incorrect: 20 },
  { subject: "Expression of Ideas", correct: 85, incorrect: 15 },
];

const radarData = [
  { subject: 'Algebra', A: 120, fullMark: 150 },
  { subject: 'Geometry', A: 98, fullMark: 150 },
  { subject: 'Reading', A: 86, fullMark: 150 },
  { subject: 'Grammar', A: 99, fullMark: 150 },
  { subject: 'Data', A: 85, fullMark: 150 },
];

// Dummy Heatmap Data representing practice activity (7 days x 4 weeks)
const heatmapData = Array.from({ length: 28 }, (_, i) => ({
   id: i,
   value: Math.floor(Math.random() * 4), // 0 to 3 intensity
}));

export function AnalyticsPage() {
  return (
    <div className="flex flex-col gap-8 max-w-7xl mx-auto p-6 lg:p-8">
       
       <div className="flex justify-between items-end border-b border-divider pb-4">
          <div>
            <h1 className="text-3xl font-bold text-darkBlue mb-2">Analytics & Insights</h1>
            <p className="text-secondaryText text-[16px]">Track your progression heavily utilizing rigorous metrics.</p>
          </div>
       </div>

       {/* KPIs */}
       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
             <CardContent className="p-6">
                <span className="text-sm font-medium text-secondaryText block mb-1">Overall Projected Score</span>
                <span className="text-4xl font-bold text-primaryBlue">1450</span>
             </CardContent>
          </Card>
          <Card>
             <CardContent className="p-6">
                <span className="text-sm font-medium text-secondaryText block mb-1">Target Percentile</span>
                <span className="text-4xl font-bold text-highlight">98th</span>
             </CardContent>
          </Card>
          <Card>
             <CardContent className="p-6">
                <span className="text-sm font-medium text-secondaryText block mb-1">Average Time / Question</span>
                <span className="text-4xl font-bold text-primaryText">1m 12s</span>
             </CardContent>
          </Card>
       </div>

       <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          
          <Card className="xl:col-span-2">
             <CardHeader>
                <CardTitle>Score Progression</CardTitle>
             </CardHeader>
             <CardContent>
                <div className="h-[300px] w-full">
                   <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={progressData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                         <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E5E5" />
                         <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#767676', fontSize: 12 }} dy={10} />
                         <YAxis domain={[400, 1600]} axisLine={false} tickLine={false} tick={{ fill: '#767676', fontSize: 12 }} />
                         <RechartsTooltip contentStyle={{ borderRadius: '8px', border: '1px solid #E5E5E5' }} />
                         <Line type="monotone" dataKey="score" stroke="#3155C6" strokeWidth={3} dot={{ r: 4, fill: '#3155C6', strokeWidth: 0 }} activeDot={{ r: 8 }} />
                      </LineChart>
                   </ResponsiveContainer>
                </div>
             </CardContent>
          </Card>

          <Card>
             <CardHeader>
                <CardTitle>Weakness Radar</CardTitle>
             </CardHeader>
             <CardContent>
                <div className="h-[300px] w-full flex items-center justify-center">
                   <ResponsiveContainer width="100%" height="100%">
                      <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                         <PolarGrid stroke="#E5E5E5" />
                         <PolarAngleAxis dataKey="subject" tick={{ fill: '#1E1E1E', fontSize: 12 }} />
                         <PolarRadiusAxis angle={30} domain={[0, 150]} tick={false} axisLine={false} />
                         <Radar name="Student" dataKey="A" stroke="#3155C6" fill="#3155C6" fillOpacity={0.6} />
                      </RadarChart>
                   </ResponsiveContainer>
                </div>
             </CardContent>
          </Card>
       </div>

       <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          
          <Card>
             <CardHeader>
                <CardTitle>Subject Accuracy Breakdown</CardTitle>
             </CardHeader>
             <CardContent>
                <div className="h-[300px] w-full">
                   <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={subjectData} layout="vertical" margin={{ top: 0, right: 30, left: 40, bottom: 0 }}>
                         <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#E5E5E5" />
                         <XAxis type="number" hide />
                         <YAxis dataKey="subject" type="category" axisLine={false} tickLine={false} tick={{ fill: '#1E1E1E', fontSize: 12, width: 100 }} />
                         <RechartsTooltip cursor={{ fill: 'transparent' }} />
                         <Legend verticalAlign="top" height={36} wrapperStyle={{ fontSize: '12px' }}/>
                         <Bar dataKey="correct" stackId="a" fill="#16a34a" name="Correct %" radius={[0,0,0,0]} barSize={20} />
                         <Bar dataKey="incorrect" stackId="a" fill="#A6192E" name="Incorrect %" radius={[0, 4, 4, 0]} />
                      </BarChart>
                   </ResponsiveContainer>
                </div>
             </CardContent>
          </Card>

          <div className="flex flex-col gap-6">
             <Card>
                <CardHeader>
                   <CardTitle>Consistency Heatmap</CardTitle>
                </CardHeader>
                <CardContent>
                   <div className="grid grid-cols-7 gap-2">
                      {heatmapData.map((day) => (
                         <div 
                           key={day.id} 
                           className={`h-8 rounded-sm ${
                              day.value === 0 ? "bg-header" :
                              day.value === 1 ? "bg-[#A0BCE0]" :
                              day.value === 2 ? "bg-[#3155C6] opacity-80" : 
                              "bg-darkBlue"
                           }`}
                           title={`Activity Intensity: ${day.value}`}
                         ></div>
                      ))}
                   </div>
                   <div className="flex justify-end gap-2 mt-4 text-xs text-secondaryText items-center">
                      <span>Less</span>
                      <div className="h-3 w-3 bg-header rounded-sm"></div>
                      <div className="h-3 w-3 bg-[#A0BCE0] rounded-sm"></div>
                      <div className="h-3 w-3 bg-primaryBlue rounded-sm"></div>
                      <span>More</span>
                   </div>
                </CardContent>
             </Card>

             <Card>
                <CardHeader>
                   <CardTitle className="flex justify-between items-center">
                      <span>Critical Weak Topics</span>
                   </CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col gap-3">
                   <div className="flex items-center justify-between p-3 border border-divider rounded-lg">
                      <span className="font-semibold text-primaryText">Geometry: Circles</span>
                      <Badge variant="danger">40% Accuracy</Badge>
                   </div>
                   <div className="flex items-center justify-between p-3 border border-divider rounded-lg">
                      <span className="font-semibold text-primaryText">Advanced Algebra</span>
                      <Badge variant="danger">55% Accuracy</Badge>
                   </div>
                   <div className="flex items-center justify-between p-3 border border-divider rounded-lg">
                      <span className="font-semibold text-primaryText">Craft & Structure</span>
                      <Badge variant="danger">62% Accuracy</Badge>
                   </div>
                </CardContent>
             </Card>
          </div>

       </div>
    </div>
  );
}
