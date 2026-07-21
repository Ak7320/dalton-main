import React from "react";
import { Loader2 } from "lucide-react";

export function Loader({ fullScreen = false, size = "md", text = "Loading..." }) {
  const sizeClass = {
    sm: "w-4 h-4",
    md: "w-8 h-8",
    lg: "w-12 h-12"
  }[size] || sizeClass.md;

  const content = (
    <div className="flex flex-col items-center justify-center gap-3 text-primaryBlue">
       <Loader2 className={`animate-spin ${sizeClass}`} />
       {text && <span className="text-secondaryText font-medium text-sm">{text}</span>}
    </div>
  );

  if (fullScreen) {
    return (
      <div className="fixed inset-0 min-h-screen z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm">
         {content}
      </div>
    );
  }

  return <div className="flex justify-center p-8 w-full">{content}</div>;
}
