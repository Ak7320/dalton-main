import React from "react";
import { AlertCircle } from "lucide-react";
import { Button } from "@/ui/Button.jsx";

export function ErrorState({ title = "Something went wrong", message = "We encountered an unexpected error.", retryFn = null }) {
  return (
    <div className="flex flex-col items-center justify-center w-full p-8 text-center rounded-xl bg-[#FDE8E8] border border-reviewFlag border-opacity-30 h-full min-h-[200px]">
       <AlertCircle className="w-10 h-10 text-reviewFlag mb-4" />
       <h3 className="text-lg font-bold text-reviewFlag mb-2">{title}</h3>
       <p className="text-sm text-secondaryText mb-6 max-w-sm">{message}</p>
       {retryFn && (
          <Button variant="danger" onClick={retryFn}>
             Try Again
          </Button>
       )}
    </div>
  );
}
