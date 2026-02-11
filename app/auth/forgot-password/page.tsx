"use client"

import type React from "react"

import { useState } from "react"
import { ArrowLeft, Mail, Globe } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [language, setLanguage] = useState<"en" | "kn">("en")

  const translations = {
    en: {
      title: "Reset Password",
      subtitle: "Enter your email to receive reset instructions",
      email: "Email Address",
      sendInstructions: "Send Instructions",
      backToSignIn: "Back to Sign In",
      checkEmail: "Check Your Email",
      emailSent: "We've sent password reset instructions to your email address.",
      language: "ಕನ್ನಡ",
    },
    kn: {
      title: "ಪಾಸ್‌ವರ್ಡ್ ಮರುಹೊಂದಿಸಿ",
      subtitle: "ಮರುಹೊಂದಿಸುವ ಸೂಚನೆಗಳನ್ನು ಸ್ವೀಕರಿಸಲು ನಿಮ್ಮ ಇಮೇಲ್ ನಮೂದಿಸಿ",
      email: "ಇಮೇಲ್ ವಿಳಾಸ",
      sendInstructions: "ಸೂಚನೆಗಳನ್ನು ಕಳುಹಿಸಿ",
      backToSignIn: "ಸೈನ್ ಇನ್‌ಗೆ ಹಿಂತಿರುಗಿ",
      checkEmail: "ನಿಮ್ಮ ಇಮೇಲ್ ಪರಿಶೀಲಿಸಿ",
      emailSent: "ನಿಮ್ಮ ಇಮೇಲ್ ವಿಳಾಸಕ್ಕೆ ಪಾಸ್‌ವರ್ಡ್ ಮರುಹೊಂದಿಸುವ ಸೂಚನೆಗಳನ್ನು ಕಳುಹಿಸಿದ್ದೇವೆ.",
      language: "English",
    },
  }

  const t = translations[language]

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500))

    setIsSubmitted(true)
    setIsLoading(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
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

            {!isSubmitted ? (
              <>
                <CardTitle className="text-2xl heritage-title">{t.title}</CardTitle>
                <CardDescription>{t.subtitle}</CardDescription>
              </>
            ) : (
              <>
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Mail className="w-8 h-8 text-green-600" />
                </div>
                <CardTitle className="text-2xl heritage-title">{t.checkEmail}</CardTitle>
                <CardDescription>{t.emailSent}</CardDescription>
              </>
            )}
          </CardHeader>

          <CardContent>
            {!isSubmitted ? (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">{t.email}</Label>
                  <Input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="border-2 border-amber-200 focus:border-amber-400"
                    required
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white py-3 text-lg font-semibold transition-all duration-300 hover:scale-105 shadow-lg"
                >
                  {isLoading ? "Sending..." : t.sendInstructions}
                </Button>
              </form>
            ) : (
              <div className="text-center">
                <Link href="/auth/signin">
                  <Button className="bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white">
                    {t.backToSignIn}
                  </Button>
                </Link>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
