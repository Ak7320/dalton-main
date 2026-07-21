import React from "react";
import { cn } from "@/utils/cn.js";
import { cva } from "class-variance-authority";

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-md text-[14px] md:text-[16px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primaryBlue disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary: "bg-[#3155C6] text-white hover:bg-[#254CCA]",
        secondary: "bg-[#222222] text-white hover:bg-[#1E1E1E]",
        outline: "border border-[#767676] bg-transparent hover:bg-[#EDF3FC]",
        danger: "bg-[#A6192E] text-white hover:opacity-90",
        ghost: "hover:bg-[#EDF3FC] hover:text-[#3155C6]",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-8 px-3 text-[14px]",
        lg: "h-12 px-8",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  }
);

const Button = React.forwardRef(({ className, variant, size, asChild = false, ...props }, ref) => {
  return (
    <button
      className={cn(buttonVariants({ variant, size, className }))}
      ref={ref}
      {...props}
    />
  );
});
Button.displayName = "Button";

export { Button, buttonVariants };
