import React from "react";
import { Link } from "react-router-dom";
import { Button } from "@/ui/Button.jsx";

export function VerifyEmailPage() {
  return (
    <div className="flex min-h-[calc(100vh-140px)] items-center justify-center p-4">
      <div className="w-full max-w-[400px] text-center rounded-xl border border-divider bg-white p-8 shadow-sm">
        
        <h1 className="mb-4 font-sans font-bold text-[24px] text-darkBlue">Verify Your Email</h1>
        
        <p className="text-[16px] text-secondaryText mb-8">
          We've sent a verification link to your email. Please click the link to activate your account.
        </p>

        <div className="space-y-4 flex flex-col">
          <Button variant="primary" className="w-full">
            Resend Email
          </Button>
          
          <Link to="/login" className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-[14px] md:text-[16px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primaryBlue disabled:pointer-events-none disabled:opacity-50 border border-[#767676] bg-transparent hover:bg-[#EDF3FC] h-10 px-4 py-2 w-full">
            Go to Login
          </Link>
        </div>

      </div>
    </div>
  );
}
