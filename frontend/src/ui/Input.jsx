import React from "react";
import { cn } from "@/utils/cn.js";

export const Input = React.forwardRef(({ className, type = "text", error, ...props }, ref) => {
  return (
    <div className="w-full flex flex-col gap-1">
      <input
        type={type}
        ref={ref}
        className={cn(
          "flex h-10 w-full rounded-md border border-[#767676] bg-transparent px-3 py-2 text-[16px] placeholder:text-[#6B6B6B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3155C6] disabled:cursor-not-allowed disabled:opacity-50",
          error && "border-[#A6192E] focus-visible:ring-[#A6192E]",
          className
        )}
        {...props}
      />
      {error && <span className="text-[14px] text-[#A6192E]">{error}</span>}
    </div>
  );
});
Input.displayName = "Input";
