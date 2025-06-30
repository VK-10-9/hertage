"use client"

import type React from "react"

import { useState } from "react"
import { Eye, EyeOff, Globe, MapPin, Calendar, Shield, Building, ArrowLeft } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"

interface SignUpData {
  name: string
  email: string
  password: string
  confirmPassword: string
  phone: string
  organization?: string
  description?: string
  userType: "user" | "admin" | "hotel" | "temple" | "event"
}

const translations = {
  en: {
    title: "Create Account",
    subtitle: "Join our cultural community",
    name: "Full Name",
    email: "Email Address",
    password: "Password",
    confirmPassword: "Confirm Password",
    phone: "Phone Number",
    organization: "Organization Name",
    description: "Description",
    signUp: "Create Account",
    haveAccount: "Already have an account?",
    signIn: "Sign in here",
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
      hotel: "List and manage your hotel",
      temple: "Manage temple information and events",
      event: "Create and organize cultural events",
    },
    language: "ಕನ್ನಡ",
    accountType: "Account Type",
    backToSignIn: "Back to Sign In",
    organizationPlaceholder: "Enter your organization name",
    descriptionPlaceholder: "Tell us about yourself or your organization",
  },
  kn: {
    title: "ಖಾತೆ ರಚಿಸಿ",
    subtitle: "ನಮ್ಮ ಸಾಂಸ್ಕೃತಿಕ ಸಮುದಾಯಕ್ಕೆ ಸೇರಿ",
    name: "ಪೂರ್ಣ ಹೆಸರು",
    email: "ಇಮೇಲ್ ವಿಳಾಸ",
    password: "ಪಾಸ್‌ವರ್ಡ್",
    confirmPassword: "ಪಾಸ್‌ವರ್ಡ್ ದೃಢೀಕರಿಸಿ",
    phone: "ಫೋನ್ ಸಂಖ್ಯೆ",
    organization: "ಸಂಸ್ಥೆಯ ಹೆಸರು",
    description: "ವಿವರಣೆ",
    signUp: "ಖಾತೆ ರಚಿಸಿ",
    haveAccount: "ಈಗಾಗಲೇ ಖಾತೆ ಇದೆಯೇ?",
    signIn: "ಇಲ್ಲಿ ಸೈನ್ ಇನ್ ಮಾಡಿ",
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
      hotel: "ನಿಮ್ಮ ಹೋಟೆಲ್ ಅನ್ನು ಪಟ್ಟಿ ಮಾಡಿ ಮತ್ತು ನಿರ್ವಹಿಸಿ",
      temple: "ದೇವಾಲಯ ಮಾಹಿತಿ ಮತ್ತು ಕಾರ್ಯಕ್ರಮಗಳನ್ನು ನಿರ್ವಹಿಸಿ",
      event: "ಸಾಂಸ್ಕೃತಿಕ ಕಾರ್ಯಕ್ರಮಗಳನ್ನು ರಚಿಸಿ ಮತ್ತು ಆಯೋಜಿಸಿ",
    },
    language: "English",
    accountType: "ಖಾತೆಯ ಪ್ರಕಾರ",
    backToSignIn: "ಸೈನ್ ಇನ್‌ಗೆ ಹಿಂತಿರುಗಿ",
    organizationPlaceholder: "ನಿಮ್ಮ ಸಂಸ್ಥೆಯ ಹೆಸರನ್ನು ನಮೂದಿಸಿ",
    descriptionPlaceholder: "ನಿಮ್ಮ ಬಗ್ಗೆ ಅಥವಾ ನಿಮ್ಮ ಸಂಸ್ಥೆಯ ಬಗ್ಗೆ ತಿಳಿಸಿ",
  },
}

export default function SignUpPage() {
  const [language, setLanguage] = useState<"en" | "kn">("en")
  const [selectedUserType, setSelectedUserType] = useState<"user" | "admin" | "hotel" | "temple" | "event">("user")
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState<SignUpData>({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    phone: "",
    organization: "",
    description: "",
    userType: "user",
  })
  const [errors, setErrors] = useState<Record<string, string>>({})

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
    setFormData((prev) => ({ ...prev, userType }))
    setErrors({})
  }

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.name.trim()) newErrors.name = "Name is required"
    if (!formData.email.trim()) newErrors.email = "Email is required"
    if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = "Email is invalid"
    if (!formData.password) newErrors.password = "Password is required"
    if (formData.password.length < 6) newErrors.password = "Password must be at least 6 characters"
    if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = "Passwords don't match"
    if (!formData.phone.trim()) newErrors.phone = "Phone number is required"

    if (selectedUserType !== "user" && !formData.organization?.trim()) {
      newErrors.organization = "Organization name is required"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) return

    setIsLoading(true)

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000))

      // Create user object
      const newUser = {
        id: Date.now().toString(),
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        organization: formData.organization,
        description: formData.description,
        role: formData.userType,
        avatar: "/placeholder.svg?height=40&width=40",
        joinDate: new Date().toISOString(),
      }

      // Store user data
      localStorage.setItem("user", JSON.stringify(newUser))
      localStorage.setItem("authToken", "mock-jwt-token")

      // Redirect based on user type
      switch (formData.userType) {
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
    } catch (err) {
      setErrors({ general: "Something went wrong. Please try again." })
    } finally {
      setIsLoading(false)
    }
  }

  const requiresOrganization = selectedUserType !== "user"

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

      <div className="relative w-full max-w-4xl">
        <Card className="bg-white/90 backdrop-blur-md shadow-2xl border-amber-200">
          <CardHeader className="text-center">
            <div className="flex items-center justify-between mb-4">
              <Link href="/auth/signin" className="text-amber-600 hover:text-amber-700 flex items-center">
                <ArrowLeft className="w-4 h-4 mr-2" />
                {t.backToSignIn}
              </Link>
              <Button
                variant="outline"
                onClick={() => setLanguage(language === "en" ? "kn" : "en")}
                className="border-amber-300 text-amber-700 hover:bg-amber-50 bg-white/80"
              >
                <Globe className="w-4 h-4 mr-2" />
                {t.language}
              </Button>
            </div>
            <CardTitle className="text-3xl heritage-title">{t.title}</CardTitle>
            <CardDescription className="text-lg">{t.subtitle}</CardDescription>
          </CardHeader>

          <CardContent className="space-y-6">
            {/* User Type Selection */}
            <div className="space-y-4">
              <Label className="text-base font-semibold">{t.accountType}</Label>
              <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-3">
                {Object.entries(t.userTypes).map(([type, label]) => {
                  const Icon = userTypeIcons[type as keyof typeof userTypeIcons]
                  const isSelected = selectedUserType === type
                  return (
                    <button
                      key={type}
                      onClick={() => handleUserTypeSelect(type as any)}
                      className={`p-4 rounded-xl border-2 transition-all duration-300 text-center hover:scale-105 ${
                        isSelected
                          ? userTypeColors[type as keyof typeof userTypeColors] + " border-current shadow-lg"
                          : "border-gray-200 hover:border-amber-300 bg-white"
                      }`}
                    >
                      <Icon className="w-6 h-6 mx-auto mb-2" />
                      <div className="font-semibold text-sm">{label}</div>
                      <div className="text-xs opacity-75 mt-1">
                        {t.userDescriptions[type as keyof typeof t.userDescriptions]}
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Sign Up Form */}
            <form onSubmit={handleSignUp} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">{t.name}</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                    className={`border-2 ${errors.name ? "border-red-300" : "border-amber-200"} focus:border-amber-400`}
                    required
                  />
                  {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">{t.email}</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                    className={`border-2 ${errors.email ? "border-red-300" : "border-amber-200"} focus:border-amber-400`}
                    required
                  />
                  {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password">{t.password}</Label>
                  <div className="relative">
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      value={formData.password}
                      onChange={(e) => setFormData((prev) => ({ ...prev, password: e.target.value }))}
                      className={`border-2 ${errors.password ? "border-red-300" : "border-amber-200"} focus:border-amber-400 pr-10`}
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
                  {errors.password && <p className="text-red-500 text-sm">{errors.password}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="confirmPassword">{t.confirmPassword}</Label>
                  <div className="relative">
                    <Input
                      id="confirmPassword"
                      type={showConfirmPassword ? "text" : "password"}
                      value={formData.confirmPassword}
                      onChange={(e) => setFormData((prev) => ({ ...prev, confirmPassword: e.target.value }))}
                      className={`border-2 ${errors.confirmPassword ? "border-red-300" : "border-amber-200"} focus:border-amber-400 pr-10`}
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
                    >
                      {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  {errors.confirmPassword && <p className="text-red-500 text-sm">{errors.confirmPassword}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone">{t.phone}</Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData((prev) => ({ ...prev, phone: e.target.value }))}
                    className={`border-2 ${errors.phone ? "border-red-300" : "border-amber-200"} focus:border-amber-400`}
                    required
                  />
                  {errors.phone && <p className="text-red-500 text-sm">{errors.phone}</p>}
                </div>

                {requiresOrganization && (
                  <div className="space-y-2">
                    <Label htmlFor="organization">{t.organization}</Label>
                    <Input
                      id="organization"
                      value={formData.organization}
                      onChange={(e) => setFormData((prev) => ({ ...prev, organization: e.target.value }))}
                      placeholder={t.organizationPlaceholder}
                      className={`border-2 ${errors.organization ? "border-red-300" : "border-amber-200"} focus:border-amber-400`}
                      required={requiresOrganization}
                    />
                    {errors.organization && <p className="text-red-500 text-sm">{errors.organization}</p>}
                  </div>
                )}
              </div>

              {requiresOrganization && (
                <div className="space-y-2">
                  <Label htmlFor="description">{t.description}</Label>
                  <Textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
                    placeholder={t.descriptionPlaceholder}
                    className="border-2 border-amber-200 focus:border-amber-400"
                    rows={3}
                  />
                </div>
              )}

              {errors.general && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
                  {errors.general}
                </div>
              )}

              <Button
                type="submit"
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white py-3 text-lg font-semibold transition-all duration-300 hover:scale-105 shadow-lg"
              >
                {isLoading ? "Creating Account..." : t.signUp}
              </Button>
            </form>

            <div className="text-center">
              <p className="text-sm text-gray-600">
                {t.haveAccount}{" "}
                <Link href="/auth/signin" className="text-amber-600 hover:text-amber-700 font-semibold">
                  {t.signIn}
                </Link>
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
