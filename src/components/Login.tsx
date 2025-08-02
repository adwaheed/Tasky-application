"use client"
import React, { useState, useEffect } from 'react'
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"
import { useAuth } from '@/lib/hooks/useAuth'
import { Eye, EyeOff } from 'lucide-react'
import { useRouter } from 'next/navigation'

interface FormErrors {
  email?: string;
  password?: string;
}

const Login = () => {
  const [loginEmail, setLoginEmail] = useState("")
  const [loginPassword, setLoginPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const [isLoginValid, setIsLoginValid] = useState(false)
  const [showLoginPassword, setShowLoginPassword] = useState(false)
  const [errors, setErrors] = useState<FormErrors>({})

  // Email validation regex
  const emailRegex = React.useMemo(() => /^[^\s@]+@[^\s@]+\.[^\s@]+$/, [])

  // We don't need password regex for login since we only check length

  // Debounced validation for email and password
  useEffect(() => {
    const timer = setTimeout(() => {
      const newErrors: FormErrors = {}
      
      // Email validation
      if (loginEmail.length > 0 && !emailRegex.test(loginEmail)) {
        newErrors.email = "Please enter a valid email address"
      }

      setErrors(prev => ({ ...prev, email: newErrors.email }))

      // Only check length for login validity
      setIsLoginValid(
        emailRegex.test(loginEmail) &&
        loginPassword.length >= 8
      )
    }, 500); // 500ms delay

    return () => clearTimeout(timer);
  }, [loginEmail, emailRegex, loginPassword]);

  // Separate debounced validation for password
  useEffect(() => {
    const timer = setTimeout(() => {
      const newErrors: FormErrors = {}

      // Password validation - simplified for login
      if (loginPassword.length > 0 && loginPassword.length < 8) {
        newErrors.password = "Password must be at least 8 characters long"
      }

      setErrors(prev => ({ ...prev, password: newErrors.password }))

      // Update login validity
      setIsLoginValid(
        emailRegex.test(loginEmail) &&
        loginPassword.length >= 8
      )
    }, 500); // 500ms delay

    return () => clearTimeout(timer);
  }, [loginPassword, emailRegex, loginEmail])

  const { handleLogin, user } = useAuth();
  const router = useRouter();

  // Redirect if user is already logged in
  useEffect(() => {
    if (user) {
      router.push('/dashboard');
    }
  }, [user, router]);

  const handleLoginSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (!isLoginValid) {
      toast.error("Please fix all errors before submitting")
      return
    }

    setLoading(true)
    try {
      await handleLogin(loginEmail, loginPassword);
      toast.success("Logged in successfully!");
      setLoginEmail("");
      setLoginPassword("");
    } catch (error) {
      const err = error as { data?: { message?: string } };
      toast.error(err.data?.message || "Failed to login");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <div className="relative max-w-md space-y-8 border rounded-2xl bg-white dark:bg-zinc-900 p-6 shadow-xl md:w-[400px]">
        <div className="text-center">
          <h1 className="text-2xl font-bold dark:text-white text-black">
            Welcome to{" "}
            <span className="bg-gradient-to-r from-violet-500 via-pink-500 to-yellow-500 bg-clip-text text-transparent">
              Tasky
            </span>
          </h1>
          <p className="text-muted-foreground mt-2">Your all-in-one task management solution</p>
          <p className="text-muted-foreground mt-1">Login to manage your tasks</p>
        </div>

        <form onSubmit={handleLoginSubmit} className="space-y-4">
          <div className="space-y-2">
            <Input
              type="email"
              placeholder="Email"
              value={loginEmail}
              onChange={(e) => setLoginEmail(e.target.value)}
              className="dark:text-white text-black"
              required
            />
            {errors.email && (
              <p className="text-sm text-red-500">{errors.email}</p>
            )}
          </div>
          <div className="space-y-2">
            <div className="relative">
              <Input
                type={showLoginPassword ? "text" : "password"}
                placeholder="Password"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                className="dark:text-white text-black"
                required
              />
              <button
                type="button"
                onClick={() => setShowLoginPassword(!showLoginPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 focus:outline-none"
              >
                {showLoginPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
            {errors.password && (
              <p className="text-sm text-red-500">{errors.password}</p>
            )}
          </div>
          <Button
            type="submit"
            className="w-full cursor-pointer"
            disabled={loading || !isLoginValid || !loginEmail || !loginPassword || loginPassword.length < 8}
          >
            {loading ? "Loading..." : "Login"}
          </Button>
          <div className="mt-4 text-center text-sm text-muted-foreground">
            Don&apos;t have an account?{" "}
            <a href="/signup" className="font-medium text-primary hover:underline">
              Sign up
            </a>
          </div>
        </form>
      </div>
    </div>
  )
}

export default Login