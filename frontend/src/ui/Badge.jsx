import React from "react";
import { cn } from "@/utils/cn.js";
import { cva } from "class-variance-authority";

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-[14px] font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-[#3155C6]",
  {
    variants: {
      variant: {
        default: "border-transparent bg-[#3155C6] text-white hover:bg-[#254CCA]",
        secondary: "border-transparent bg-[#EDF3FC] text-[#3155C6]",
        outline: "text-[#1E1E1E]",
        danger: "border-transparent bg-[#A6192E] text-white",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

function Badge({ className, variant, ...props }) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  )
}

export { Badge, badgeVariants };
