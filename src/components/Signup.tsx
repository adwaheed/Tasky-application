"use client"
import React, { useState, useEffect } from 'react'
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"
import { useAuth } from '@/lib/hooks/useAuth'
import { Eye, EyeOff } from 'lucide-react'
import Link from 'next/link'

interface FormErrors {
  name?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
}

const Signup = () => {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState<FormErrors>({})
  const [isSignupValid, setIsSignupValid] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  // Email validation regex
  const emailRegex = React.useMemo(() => /^[^\s@]+@[^\s@]+\.[^\s@]+$/, [])

  // Password validation regex (min 8 chars, 1 uppercase, 1 lowercase, 1 number)
  const passwordRegex = React.useMemo(() => /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*_])[a-zA-Z\d!@#$%^&*_]{8,}$/, [])

  // Validate signup form
  useEffect(() => {
    const newErrors: FormErrors = {}
    
    // Name validation
    if (name.length > 0 && name.length < 3) {
      newErrors.name = "Name must be at least 3 characters long"
    }

    // Email validation
    if (email.length > 0 && !emailRegex.test(email)) {
      newErrors.email = "Please enter a valid email address"
    }

    // Password validation
    if (password.length > 0 && !passwordRegex.test(password)) {
      newErrors.password = "Password must be at least 8 characters long with 1 uppercase, 1 lowercase, 1 number, and 1 special character (!@#$%^&*_)"
    }

    // Confirm password validation
    if (confirmPassword.length > 0 && password !== confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match"
    }

    setErrors(newErrors)

    // Check if signup form is valid
    setIsSignupValid(
      name.length >= 3 &&
      emailRegex.test(email) &&
      passwordRegex.test(password) &&
      password === confirmPassword
    )
  }, [name, email, password, confirmPassword, emailRegex, passwordRegex])

  const { handleSignup: signup } = useAuth();

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!isSignupValid) {
      toast.error("Please fix all errors before submitting")
      return
    }

    setLoading(true)
    try {
      await signup(name, email, password);
      toast.success("Account created successfully! Please verify your email.");
      // Form will be reset after navigation to OTP page
    } catch (error) {
      const err = error as { data?: { message?: string } };
      toast.error(err.data?.message || "Failed to create account");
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
          <p className="text-muted-foreground mt-1">Create your account</p>
        </div>

        <form onSubmit={handleSignup} className="space-y-4">
          <div className="space-y-2">
            <Input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="dark:text-white text-black"
              required
            />
            {errors.name && (
              <p className="text-sm text-red-500">{errors.name}</p>
            )}
          </div>
          <div className="space-y-2">
            <Input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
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
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="dark:text-white text-black"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 focus:outline-none"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
            {errors.password && (
              <p className="text-sm text-red-500">{errors.password}</p>
            )}
          </div>
          <div className="space-y-2">
            <div className="relative">
              <Input
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Confirm Password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="dark:text-white text-black"
                required
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 focus:outline-none"
              >
                {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
            {errors.confirmPassword && (
              <p className="text-sm text-red-500">{errors.confirmPassword}</p>
            )}
          </div>
          <Button
            type="submit"
            className="w-full cursor-pointer"
            disabled={loading || !isSignupValid}
          >
            {loading ? "Loading..." : "Sign Up"}
          </Button>
          <div className="text-center mt-4">
            <p className="text-muted-foreground">
              Already have an account?{" "}
              <Link href="/login" className="text-primary font-medium hover:underline">
                Log in
              </Link>
            </p>
          </div>
        </form>
      </div>
    </div>
  )
}

export default Signup