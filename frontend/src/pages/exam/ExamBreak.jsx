import React, { useEffect, useState } from "react";
import { useNavigate, useParams, useLocation } from "react-router-dom";
import { BatteryMedium } from "lucide-react";

export function ExamBreak({ duration = 10, onFinishBreak }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  // If the user specifies duration, use it (duration is in minutes), otherwise default to 10.
  const [timeLeft, setTimeLeft] = useState(duration * 60);

  useEffect(() => {
    let timer;
    if (timeLeft > 0) {
       timer = setInterval(() => {
         setTimeLeft(prev => prev - 1);
       }, 1000);
    } else {
       if (onFinishBreak) onFinishBreak();
       else if (location.state?.nextRoute) navigate(location.state.nextRoute);
       else navigate("/exam/submit");
    }
    return () => clearInterval(timer);
  }, [timeLeft, navigate, onFinishBreak, location.state]);

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  const handleContinue = () => {
    if (onFinishBreak) onFinishBreak();
    else if (location.state?.nextRoute) navigate(location.state.nextRoute);
    else navigate("/exam/submit");
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#1c1c1c] text-white p-8 font-sans selection:bg-gray-700">
      {/* Top spacing */}
      <div className="flex justify-end w-full pb-10 pr-4 mt-2"></div>
      
      <div className="flex-1 max-w-5xl mx-auto w-full flex items-center justify-center gap-20">
         <div className="flex flex-col items-center border rounded-lg border-gray-600 px-10 py-6 mb-32 bg-[#2a2a2a]/20">
            <span className="text-gray-300 font-bold mb-2 tracking-wide text-sm">Remaining Break Time:</span>
            <span className="text-6xl font-bold tracking-wider">{formatTime(timeLeft)}</span>
         </div>
         
         <div className="flex flex-col flex-1 max-w-lg mb-32">
            <h1 className="text-[34px] font-bold leading-tight mb-4">
              Take a Break: Do Not<br/>Close Your Device
            </h1>
            <p className="text-base text-gray-100 mb-6">
              After the break, a <span className="font-bold">Resume Testing Now</span> button will appear and you'll start the next section.
            </p>
            
            <p className="font-bold mb-4">Follow these rules during the break:</p>
            
            <ol className="list-decimal pl-4 space-y-4 text-[15px] font-medium text-gray-100">
              <li className="pl-2">Do not disturb students who are still testing.</li>
              <li className="pl-2">Do not exit the app or close your laptop.</li>
              <li className="pl-2">Do not access phones, smartwatches, textbooks, notes, or the internet.</li>
              <li className="pl-2">Do not eat or drink in the test room.</li>
              <li className="pl-2 leading-snug">Do not speak in the test room; outside the test room, do not discuss the exam with anyone.</li>
            </ol>
            
            {timeLeft <= 0 ? (
              <button 
                onClick={handleContinue}
                className="mt-10 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-full transition-colors w-fit mx-auto md:mx-0"
              >
                Resume Testing Now
              </button>
            ) : (
              <button 
                onClick={handleContinue}
                className="mt-10 ml-0 mr-auto text-gray-400 hover:text-white border-2 border-gray-600 hover:border-gray-400 font-bold py-2.5 px-6 rounded-full transition-colors w-fit flex items-center gap-2 text-sm"
              >
                Skip Timer
              </button>
            )}
         </div>
      </div>
    </div>
  );
}

