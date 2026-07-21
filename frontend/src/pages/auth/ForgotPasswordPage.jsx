import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { forgotPasswordSchema } from "@/validations/auth.js";
import { Button } from "@/ui/Button.jsx";
import { Input } from "@/ui/Input.jsx";
import { Link } from "react-router-dom";

export function ForgotPasswordPage() {
  const [isSent, setIsSent] = useState(false);
  
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(forgotPasswordSchema),
  });

  const onSubmit = async (data) => {
    console.log("Reset email requested for:", data.email);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsSent(true);
  };

  return (
    <div className="flex min-h-[calc(100vh-140px)] items-center justify-center p-4">
      <div className="w-full max-w-[400px] rounded-xl border border-divider bg-white p-8 shadow-sm">
        {isSent ? (
           <div className="text-center">
              <h1 className="mb-4 font-sans font-bold text-[24px] text-darkBlue">Check Your Inbox</h1>
              <p className="text-[16px] text-secondaryText mb-6">
                We have sent a password reset link to your email address.
              </p>
              <Link to="/login" className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-[14px] md:text-[16px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primaryBlue disabled:pointer-events-none disabled:opacity-50 border border-[#767676] bg-transparent hover:bg-[#EDF3FC] h-10 px-4 py-2 w-full">
                Return to Login
              </Link>
           </div>
        ) : (
          <>
            <div className="mb-6 text-center">
              <h1 className="mb-2 font-sans font-bold text-[24px] text-darkBlue">Forgot Password</h1>
              <p className="text-[16px] text-secondaryText">Enter your email to reset your password</p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div>
                <label className="mb-1 block text-[14px] font-medium text-primaryText" htmlFor="email">Email</label>
                <Input 
                  id="email" 
                  type="email" 
                  placeholder="Enter your registered email" 
                  {...register("email")}
                  error={errors.email?.message}
                />
              </div>

              <Button type="submit" className="w-full mt-6" disabled={isSubmitting}>
                {isSubmitting ? "Sending link..." : "Send Reset Link"}
              </Button>
            </form>

            <div className="mt-6 text-center text-[14px] text-secondaryText">
               <Link to="/login" className="font-medium text-primaryBlue hover:underline">Back to Login</Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
