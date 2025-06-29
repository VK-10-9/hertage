"use client"

import type React from "react"

import { useState } from "react"
import { Eye, EyeOff, Globe, MapPin, Calendar, Shield, Building } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

interface LoginCredentials {
  email: string
  password: string
  userType: "user" | "admin" | "hotel" | "temple" | "event"
}

const translations = {
  en: {
    title: "Welcome Back",
    subtitle: "Sign in to your account",
    email: "Email Address",
    password: "Password",
    signIn: "Sign In",
    forgotPassword: "Forgot Password?",
    noAccount: "Don't have an account?",
    signUp: "Sign up here",
    or: "or",
    userTypes: {
      user: "Visitor",
      admin: "Administrator",
      hotel: "Hotel Partner",
      temple: "Temple Authority",
      event: "Event Organizer",
    },
    userDescriptions: {
      user: "Explore cultural sites and events",
      admin: "Manage platform content and users",
      hotel: "Manage hotel listings and bookings",
      temple: "Manage temple information and events",
      event: "Create and manage cultural events",
    },
    language: "ಕನ್ನಡ",
    rememberMe: "Remember me",
    signInWith: "Sign in as",
  },
  kn: {
    title: "ಮರಳಿ ಸ್ವಾಗತ",
    subtitle: "ನಿಮ್ಮ ಖಾತೆಗೆ ಸೈನ್ ಇನ್ ಮಾಡಿ",
    email: "ಇಮೇಲ್ ವಿಳಾಸ",
    password: "ಪಾಸ್‌ವರ್ಡ್",
    signIn: "ಸೈನ್ ಇನ್",
    forgotPassword: "ಪಾಸ್‌ವರ್ಡ್ ಮರೆತಿದ್ದೀರಾ?",
    noAccount: "ಖಾತೆ ಇಲ್ಲವೇ?",
    signUp: "ಇಲ್ಲಿ ಸೈನ್ ಅಪ್ ಮಾಡಿ",
    or: "ಅಥವಾ",
    userTypes: {
      user: "ಸಂದರ್ಶಕ",
      admin: "ನಿರ್ವಾಹಕ",
      hotel: "ಹೋಟೆಲ್ ಪಾಲುದಾರ",
      temple: "ದೇವಾಲಯ ಪ್ರಾಧಿಕಾರ",
      event: "ಕಾರ್ಯಕ್ರಮ ಆಯೋಜಕ",
    },
    userDescriptions: {
      user: "ಸಾಂಸ್ಕೃತಿಕ ಸ್ಥಳಗಳು ಮತ್ತು ಕಾರ್ಯಕ್ರಮಗಳನ್ನು ಅನ್ವೇಷಿಸಿ",
      admin: "ಪ್ಲಾಟ್‌ಫಾರ್ಮ್ ವಿಷಯ ಮತ್ತು ಬಳಕೆದಾರರನ್ನು ನಿರ್ವಹಿಸಿ",
      hotel: "ಹೋಟೆಲ್ ಪಟ್ಟಿಗಳು ಮತ್ತು ಬುಕಿಂಗ್‌ಗಳನ್ನು ನಿರ್ವಹಿಸಿ",
      temple: "ದೇವಾಲಯ ಮಾಹಿತಿ ಮತ್ತು ಕಾರ್ಯಕ್ರಮಗಳನ್ನು ನಿರ್ವಹಿಸಿ",
      event: "ಸಾಂಸ್ಕೃತಿಕ ಕಾರ್ಯಕ್ರಮಗಳನ್ನು ರಚಿಸಿ ಮತ್ತು ನಿರ್ವಹಿಸಿ",
    },
    language: "English",
    rememberMe: "ನನ್ನನ್ನು ನೆನಪಿಡಿ",
    signInWith: "ಇಂತೆ ಸೈನ್ ಇನ್ ಮಾಡಿ",
  },
}

// Mock user data for different user types
const mockUsers = {
  user: {
    email: "user@example.com",
    password: "user123",
    name: "Rajesh Kumar",
    role: "user",
    avatar: "/placeholder.svg?height=40&width=40",
  },
  admin: {
    email: "admin@example.com",
    password: "admin123",
    name: "Admin User",
    role: "admin",
    avatar: "/placeholder.svg?height=40&width=40",
  },
  hotel: {
    email: "hotel@naveen.com",
    password: "hotel123",
    name: "Hotel Naveen Manager",
    role: "hotel",
    avatar: "/placeholder.svg?height=40&width=40",
  },
  temple: {
    email: "temple@chandramouleshwar.com",
    password: "temple123",
    name: "Temple Authority",
    role: "temple",
    avatar: "/placeholder.svg?height=40&width=40",
  },
  event: {
    email: "event@dharwadutsav.com",
    password: "event123",
    name: "Event Organizer",
    role: "event",
    avatar: "/placeholder.svg?height=40&width=40",
  },
}

export default function SignInPage() {
  const [language, setLanguage] = useState<"en" | "kn">("en")
  const [selectedUserType, setSelectedUserType] = useState<"user" | "admin" | "hotel" | "temple" | "event">("user")
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [credentials, setCredentials] = useState<LoginCredentials>({
    email: "",
    password: "",
    userType: "user",
  })
  const [error, setError] = useState("")

  const router = useRouter()
  const t = translations[language]

  const userTypeIcons = {
    user: MapPin,
    admin: Shield,
    hotel: Building,
    temple: MapPin,
    event: Calendar,
  }

  const userTypeColors = {
    user: "bg-blue-100 text-blue-800 border-blue-200",
    admin: "bg-red-100 text-red-800 border-red-200",
    hotel: "bg-green-100 text-green-800 border-green-200",
    temple: "bg-orange-100 text-orange-800 border-orange-200",
    event: "bg-purple-100 text-purple-800 border-purple-200",
  }

  const handleUserTypeSelect = (userType: "user" | "admin" | "hotel" | "temple" | "event") => {
    setSelectedUserType(userType)
    setCredentials((prev) => ({ ...prev, userType }))
    // Auto-fill demo credentials
    const mockUser = mockUsers[userType]
    setCredentials((prev) => ({
      ...prev,
      email: mockUser.email,
      password: mockUser.password,
      userType,
    }))
    setError("")
  }

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000))

      // Validate credentials
      const mockUser = mockUsers[credentials.userType]
      if (credentials.email === mockUser.email && credentials.password === mockUser.password) {
        // Store user data
        localStorage.setItem("user", JSON.stringify(mockUser))
        localStorage.setItem("authToken", "mock-jwt-token")

        // Redirect based on user type
        switch (credentials.userType) {
          case "admin":
            router.push("/admin")
            break
          case "hotel":
            router.push("/hotel-dashboard")
            break
          case "temple":
            router.push("/temple-dashboard")
            break
          case "event":
            router.push("/event-dashboard")
            break
          default:
            router.push("/")
        }
      } else {
        setError("Invalid email or password")
      }
    } catch (err) {
      setError("Something went wrong. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50 flex items-center justify-center p-4">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute inset-0 bg-gradient-to-br from-amber-100 via-orange-100 to-red-100"></div>
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 25% 25%, rgba(251, 191, 36, 0.1) 0%, transparent 50%),
                           radial-gradient(circle at 75% 75%, rgba(239, 68, 68, 0.1) 0%, transparent 50%)`,
          }}
        ></div>
      </div>

      <div className="relative w-full max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          {/* Left Side - Branding */}
          <div className="text-center lg:text-left space-y-8">
            <div className="space-y-4">
              <Link href="/" className="inline-flex items-center space-x-3 group">
                <div className="w-16 h-16 bg-gradient-to-br from-amber-500 to-orange-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
                  <Globe className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold heritage-title bg-gradient-to-r from-amber-800 via-orange-700 to-red-800 bg-clip-text text-transparent">
                    Cultural Guide
                  </h1>
                  <p className="text-amber-600 heritage-subtitle">Hubballi-Dharwad</p>
                </div>
              </Link>

              <div className="space-y-2">
                <h2 className="text-4xl lg:text-5xl font-bold heritage-title text-gray-900">{t.title}</h2>
                <p className="text-xl text-gray-600 heritage-subtitle">{t.subtitle}</p>
              </div>
            </div>

            {/* Language Toggle */}
            <div className="flex justify-center lg:justify-start">
              <Button
                variant="outline"
                onClick={() => setLanguage(language === "en" ? "kn" : "en")}
                className="border-amber-300 text-amber-700 hover:bg-amber-50 bg-white/80"
              >
                <Globe className="w-4 h-4 mr-2" />
                {t.language}
              </Button>
            </div>

            {/* Demo Credentials Info */}
            <div className="hidden lg:block">
              <Card className="bg-white/80 backdrop-blur-md border-amber-200">
                <CardHeader>
                  <CardTitle className="text-lg">Demo Credentials</CardTitle>
                  <CardDescription>Click on any user type to auto-fill credentials</CardDescription>
                </CardHeader>
                <CardContent className="space-y-2 text-sm">
                  <div>
                    <strong>User:</strong> user@example.com / user123
                  </div>
                  <div>
                    <strong>Admin:</strong> admin@example.com / admin123
                  </div>
                  <div>
                    <strong>Hotel:</strong> hotel@naveen.com / hotel123
                  </div>
                  <div>
                    <strong>Temple:</strong> temple@chandramouleshwar.com / temple123
                  </div>
                  <div>
                    <strong>Event:</strong> event@dharwadutsav.com / event123
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Right Side - Login Form */}
          <div className="w-full max-w-md mx-auto">
            <Card className="bg-white/90 backdrop-blur-md shadow-2xl border-amber-200">
              <CardHeader className="text-center">
                <CardTitle className="text-2xl heritage-title">{t.signInWith}</CardTitle>
                <CardDescription>Choose your account type to continue</CardDescription>
              </CardHeader>

              <CardContent className="space-y-6">
                {/* User Type Selection */}
                <div className="space-y-4">
                  <Label className="text-base font-semibold">Account Type</Label>
                  <div className="grid grid-cols-2 gap-3">
                    {Object.entries(t.userTypes).map(([type, label]) => {
                      const Icon = userTypeIcons[type as keyof typeof userTypeIcons]
                      const isSelected = selectedUserType === type
                      return (
                        <button
                          key={type}
                          onClick={() => handleUserTypeSelect(type as any)}
                          className={`p-4 rounded-xl border-2 transition-all duration-300 text-left hover:scale-105 ${
                            isSelected
                              ? userTypeColors[type as keyof typeof userTypeColors] + " border-current shadow-lg"
                              : "border-gray-200 hover:border-amber-300 bg-white"
                          }`}
                        >
                          <div className="flex items-center space-x-3">
                            <Icon className="w-5 h-5" />
                            <div>
                              <div className="font-semibold text-sm">{label}</div>
                              <div className="text-xs opacity-75">
                                {t.userDescriptions[type as keyof typeof t.userDescriptions]}
                              </div>
                            </div>
                          </div>
                        </button>
                      )
                    })}
                  </div>
                </div>

                {/* Login Form */}
                <form onSubmit={handleSignIn} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">{t.email}</Label>
                    <Input
                      id="email"
                      type="email"
                      value={credentials.email}
                      onChange={(e) => setCredentials((prev) => ({ ...prev, email: e.target.value }))}
                      className="border-2 border-amber-200 focus:border-amber-400"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="password">{t.password}</Label>
                    <div className="relative">
                      <Input
                        id="password"
                        type={showPassword ? "text" : "password"}
                        value={credentials.password}
                        onChange={(e) => setCredentials((prev) => ({ ...prev, password: e.target.value }))}
                        className="border-2 border-amber-200 focus:border-amber-400 pr-10"
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  {error && (
                    <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">{error}</div>
                  )}

                  <div className="flex items-center justify-between">
                    <label className="flex items-center space-x-2 text-sm">
                      <input type="checkbox" className="rounded border-amber-300" />
                      <span>{t.rememberMe}</span>
                    </label>
                    <Link href="/auth/forgot-password" className="text-sm text-amber-600 hover:text-amber-700">
                      {t.forgotPassword}
                    </Link>
                  </div>

                  <Button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white py-3 text-lg font-semibold transition-all duration-300 hover:scale-105 shadow-lg"
                  >
                    {isLoading ? "Signing In..." : t.signIn}
                  </Button>
                </form>

                <div className="text-center">
                  <p className="text-sm text-gray-600">
                    {t.noAccount}{" "}
                    <Link href="/auth/signup" className="text-amber-600 hover:text-amber-700 font-semibold">
                      {t.signUp}
                    </Link>
                  </p>
                </div>

                {/* Demo Info for Mobile */}
                <div className="lg:hidden">
                  <Card className="bg-amber-50 border-amber-200">
                    <CardContent className="p-4">
                      <h4 className="font-semibold text-sm mb-2">Demo Credentials</h4>
                      <p className="text-xs text-gray-600">
                        Select any account type above to auto-fill login credentials for testing.
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
