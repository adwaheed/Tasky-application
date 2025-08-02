"use client"
import React, { useState, useEffect, useCallback } from 'react'
import { Button } from "@/components/ui/button"
import { toast } from "sonner"
import { useAuth } from '@/lib/hooks/useAuth'
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@/components/ui/input-otp"

const OTP: React.FC = () => {
  const [otp, setOtp] = useState<string>("")
  const [loading, setLoading] = useState<boolean>(false)
  const [countdown, setCountdown] = useState<number>(30)
  const [isResendDisabled, setIsResendDisabled] = useState<boolean>(true)

  useEffect(() => {
    let timer: NodeJS.Timeout | undefined
    
    if (countdown > 0 && isResendDisabled) {
      timer = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            setIsResendDisabled(false)
            return 0
          }
          return prev - 1
        })
      }, 1000)
    }

    return () => {
      if (timer) clearInterval(timer)
    }
  }, [countdown, isResendDisabled])

  const { handleResendOtp, tempEmail } = useAuth();

  const handleResendOTP = useCallback(async () => {
    try {
      setCountdown(30);
      setIsResendDisabled(true);
      await handleResendOtp();
      toast.success("OTP resent successfully!");
    } catch (error) {
      const err = error as { data?: { message?: string } };
      toast.error(err.data?.message || "Failed to resend OTP");
      setIsResendDisabled(false);
      setCountdown(0);
    }
  }, [handleResendOtp])

  const { handleVerifyOtp } = useAuth();

  const handleVerifyOTP = useCallback(async (e: React.FormEvent) => {
    e.preventDefault()

    if (otp.length !== 6) {
      toast.error("Please enter a valid 6-digit OTP")
      return
    }

    setLoading(true)
    try {
      await handleVerifyOtp(otp);
      toast.success("OTP verified successfully!");
      setOtp("");
    } catch (error) {
      const err = error as { data?: { message?: string } };
      toast.error(err.data?.message || "Failed to verify OTP");
      setLoading(false);
    }
  }, [otp, handleVerifyOtp])

  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <div className="relative max-w-md space-y-8 border rounded-2xl bg-white dark:bg-zinc-900 p-6 shadow-xl md:w-[400px]">
        <div className="text-center">
        <h1 className="text-2xl font-bold mb-2">
            <span className="bg-gradient-to-r from-violet-500 via-pink-500 to-yellow-500 bg-clip-text text-transparent">
              Tasky
            </span>
          </h1>
          <h3 className="text-xl font-bold dark:text-white text-black">
            Verify the OTP Code
          </h3>
          <p className="text-muted-foreground mt-2">
  Enter the OTP sent to your email. Please also check your Spam or Junk folder.
</p>
          
        </div>

        <form onSubmit={handleVerifyOTP} className="space-y-4 -mt-3">
          <div className="space-y-2">
            <div className="flex justify-center">
              <InputOTP 
                maxLength={6}
                value={otp}
                onChange={(value) => {
                  // Only allow numbers
                  if (/^\d*$/.test(value)) {
                    setOtp(value)
                  }
                }}
                pattern="\d*"
                inputMode="numeric"
              >
                <InputOTPGroup>
                  <InputOTPSlot index={0} className="dark:text-white text-black" />
                  <InputOTPSlot index={1} className="dark:text-white text-black" />
                  <InputOTPSlot index={2} className="dark:text-white text-black" />
                </InputOTPGroup>
                <InputOTPSeparator className="dark:text-white text-black" />
                <InputOTPGroup>
                  <InputOTPSlot index={3} className="dark:text-white text-black" />
                  <InputOTPSlot index={4} className="dark:text-white text-black" />
                  <InputOTPSlot index={5} className="dark:text-white text-black" />
                </InputOTPGroup>
              </InputOTP>
            </div>
          </div>
          <Button
            type="submit"
            className="w-full cursor-pointer"
            disabled={loading || otp.length !== 6}
          >
            {loading ? "Verifying..." : "Verify OTP"}
          </Button>
          <div className="text-center text-sm text-muted-foreground">
            {`Didn't receive the code? `}
            <button
              type="button"
              onClick={handleResendOTP}
              className={`text-primary hover:underline focus:outline-none  ${
                isResendDisabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'
              }`}
              disabled={isResendDisabled || loading}
            >
              Resend {countdown > 0 && isResendDisabled ? `(${countdown}s)` : ''}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default OTP
