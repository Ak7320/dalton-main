import React, { useEffect, useState } from "react";
import { ShieldAlert, AlertTriangle } from "lucide-react";

export function AntiCheatGuard({ children, isActive = true, maxViolations = 3, onTerminate }) {
  const [violations, setViolations] = useState(0);
  const [showWarning, setShowWarning] = useState(false);
  const [warningMessage, setWarningMessage] = useState("");

  useEffect(() => {
    if (!isActive) {
      // Automatically beautifully exit fullscreen when the exam finishes
      if (document.fullscreenElement) {
        document.exitFullscreen().catch(err => console.warn("Could not exit fullscreen:", err));
      }
      return;
    }

    // 1. Enter Fullscreen on Mount
    const requestFullScreen = async () => {
      try {
        if (!document.fullscreenElement) {
          await document.documentElement.requestFullscreen();
        }
      } catch (err) {
        console.warn("Fullscreen request failed:", err);
      }
    };
    requestFullScreen();

    // 2. Tab Visibility Switch Detection
    const handleVisibilityChange = () => {
      if (document.hidden) {
        triggerViolation("You left the exam tab. Tab switching is strictly prohibited.");
      }
    };

    // 3. Fullscreen Exit Detection
    const handleFullscreenChange = () => {
      if (!document.fullscreenElement) {
        triggerViolation("You exited fullscreen mode. Please remain in fullscreen during the exam.");
      }
    };

    // 4. Prevent Copy, Paste, Right Click
    const handleContextMenu = (e) => e.preventDefault();
    const handleCopyPaste = (e) => e.preventDefault();

    // 5. Prevent Keyboard Shortcuts (F12, Print, Ctrl+C etc)
    const handleKeyDown = (e) => {
      // Prevent F12 (DevTools), Ctrl+P (Print), Ctrl+C/V
      if (
        e.key === "F12" ||
        (e.ctrlKey && e.shiftKey && e.key === "I") || // DevTools
        (e.ctrlKey && e.key === "c") || // Copy
        (e.ctrlKey && e.key === "v") || // Paste
        (e.ctrlKey && e.key === "p") || // Print
        (e.metaKey && e.key === "c") || // Mac Copy
        (e.metaKey && e.key === "v")    // Mac Paste
      ) {
        e.preventDefault();
        triggerViolation("You used a prohibited keyboard shortcut.");
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    document.addEventListener("fullscreenchange", handleFullscreenChange);
    document.addEventListener("contextmenu", handleContextMenu);
    document.addEventListener("copy", handleCopyPaste);
    document.addEventListener("paste", handleCopyPaste);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
      document.removeEventListener("contextmenu", handleContextMenu);
      document.removeEventListener("copy", handleCopyPaste);
      document.removeEventListener("paste", handleCopyPaste);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isActive, violations]);

  const triggerViolation = (reason) => {
    const newCount = violations + 1;
    setViolations(newCount);
    setWarningMessage(reason);
    
    if (newCount >= maxViolations) {
      if (onTerminate) onTerminate();
    } else {
      setShowWarning(true);
    }
  };

  const acknowledgeWarning = async () => {
    setShowWarning(false);
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      }
    } catch (err) {}
  };

  if (!isActive) return <>{children}</>;

  return (
    <>
      {/* Blackout overlay warning */}
      {showWarning && (
        <div className="fixed inset-0 z-[9999] bg-[#1E293B]/95 flex flex-col items-center justify-center p-6 backdrop-blur-md">
          <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-10 flex flex-col items-center text-center border-t-8 border-red-600 animate-in zoom-in duration-300">
            <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mb-6">
              <ShieldAlert className="w-10 h-10 text-red-600" />
            </div>
            <h2 className="text-2xl font-extrabold text-gray-900 mb-4 tracking-tight">Security Warning {violations}/{maxViolations}</h2>
            <p className="text-gray-700 font-medium mb-6 leading-relaxed">
              {warningMessage}
            </p>
            <div className="bg-red-50 text-red-800 text-sm font-semibold p-4 rounded-xl w-full flex items-start gap-3 mb-8">
              <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />
              <div className="text-left">
                If you receive {maxViolations} warnings, your exam will be forcefully terminated and submitted immediately.
              </div>
            </div>
            <button
              onClick={acknowledgeWarning}
              className="w-full bg-[#3155C6] hover:bg-blue-700 text-white font-bold py-3.5 px-6 rounded-xl transition-all shadow-md focus:outline-none focus:ring-4 focus:ring-blue-100"
            >
              I Understand – Return to Exam
            </button>
          </div>
        </div>
      )}

      {/* Select-none prevents text highlighting across entire app */}
      <div className="w-full h-full select-none">
        {children}
      </div>
    </>
  );
}
