import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { resetPasswordSchema } from "@/validations/auth.js";
import { Button } from "@/ui/Button.jsx";
import { Input } from "@/ui/Input.jsx";
import { useNavigate } from "react-router-dom";

export function ResetPasswordPage() {
  const [isSuccess, setIsSuccess] = useState(false);
  const navigate = useNavigate();
  
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(resetPasswordSchema),
  });

  const onSubmit = async (data) => {
    console.log("Resetting password...");
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsSuccess(true);
  };

  return (
    <div className="flex min-h-[calc(100vh-140px)] items-center justify-center p-4">
      <div className="w-full max-w-[400px] rounded-xl border border-divider bg-white p-8 shadow-sm">
        
        {isSuccess ? (
           <div className="text-center">
              <h1 className="mb-4 font-sans font-bold text-[24px] text-darkBlue">Password Updated</h1>
              <p className="text-[16px] text-secondaryText mb-6">
                Your password has been successfully reset.
              </p>
              <Button onClick={() => navigate("/login")} variant="primary" className="w-full">
                Log In Now
              </Button>
           </div>
        ) : (
          <>
            <div className="mb-6 text-center">
              <h1 className="mb-2 font-sans font-bold text-[24px] text-darkBlue">Reset Password</h1>
              <p className="text-[16px] text-secondaryText">Create a new secure password</p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div>
                <label className="mb-1 block text-[14px] font-medium text-primaryText" htmlFor="password">New Password</label>
                <Input 
                  id="password" 
                  type="password" 
                  placeholder="Enter new password" 
                  {...register("password")}
                  error={errors.password?.message}
                />
              </div>

              <div>
                <label className="mb-1 block text-[14px] font-medium text-primaryText" htmlFor="confirmPassword">Confirm Password</label>
                <Input 
                  id="confirmPassword" 
                  type="password" 
                  placeholder="Confirm new password" 
                  {...register("confirmPassword")}
                  error={errors.confirmPassword?.message}
                />
              </div>

              <Button type="submit" className="w-full mt-6" disabled={isSubmitting}>
                {isSubmitting ? "Updating..." : "Reset Password"}
              </Button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
