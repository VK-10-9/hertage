"use client"

import { useState, useEffect } from "react"
import { Menu, X, Search, Globe, MapPin, Users, Calendar, Home, ChevronDown, Bell, User } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"

interface NavbarProps {
  language: "en" | "kn"
  onLanguageToggle: () => void
}

const translations = {
  en: {
    home: "Home",
    temples: "Sacred Temples",
    hotels: "Heritage Hotels",
    events: "Cultural Events",
    map: "Interactive Map",
    admin: "Admin",
    search: "Search...",
    language: "ಕನ್ನಡ",
    notifications: "Notifications",
    profile: "Profile",
    settings: "Settings",
    signOut: "Sign Out",
    menu: "Menu",
    close: "Close",
  },
  kn: {
    home: "ಮುಖ್ಯ ಪುಟ",
    temples: "ಪವಿತ್ರ ದೇವಾಲಯಗಳು",
    hotels: "ಪರಂಪರೆ ಹೋಟೆಲ್‌ಗಳು",
    events: "ಸಾಂಸ್ಕೃತಿಕ ಕಾರ್ಯಕ್ರಮಗಳು",
    map: "ಸಂವಾದಾತ್ಮಕ ನಕ್ಷೆ",
    admin: "ನಿರ್ವಾಹಕ",
    search: "ಹುಡುಕಿ...",
    language: "English",
    notifications: "ಅಧಿಸೂಚನೆಗಳು",
    profile: "ಪ್ರೊಫೈಲ್",
    settings: "ಸೆಟ್ಟಿಂಗ್‌ಗಳು",
    signOut: "ಸೈನ್ ಔಟ್",
    menu: "ಮೆನು",
    close: "ಮುಚ್ಚಿ",
  },
}

const navItems = [
  { href: "/", icon: Home, key: "home" },
  { href: "/temples", icon: MapPin, key: "temples" },
  { href: "/hotels", icon: Users, key: "hotels" },
  { href: "/events", icon: Calendar, key: "events" },
  { href: "/map", icon: Globe, key: "map" },
]

export function EnhancedNavbar({ language, onLanguageToggle }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [showSearch, setShowSearch] = useState(false)
  const pathname = usePathname()

  const t = translations[language]

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/"
    return pathname.startsWith(href)
  }

  return (
    <>
      {/* Main Navigation */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-white/95 backdrop-blur-md shadow-lg border-b border-amber-200"
            : "bg-gradient-to-r from-amber-900 via-orange-800 to-red-900"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo Section */}
            <Link href="/" className="flex items-center space-x-3 group">
              <div className="relative">
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110 ${
                    isScrolled
                      ? "bg-gradient-to-br from-amber-500 to-orange-600"
                      : "bg-gradient-to-br from-yellow-400 via-amber-500 to-orange-600 border-2 border-yellow-300"
                  }`}
                >
                  <Globe className="w-6 h-6 text-white drop-shadow-sm" />
                </div>
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full border-2 border-white animate-pulse"></div>
              </div>
              <div className="hidden sm:block">
                <h1
                  className={`text-lg font-bold heritage-title transition-colors duration-300 ${
                    isScrolled ? "text-gray-900" : "text-white"
                  }`}
                >
                  Cultural Guide
                </h1>
                <p
                  className={`text-xs heritage-subtitle transition-colors duration-300 ${
                    isScrolled ? "text-amber-600" : "text-amber-200"
                  }`}
                >
                  Hubballi-Dharwad
                </p>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-1">
              {navItems.map((item) => {
                const Icon = item.icon
                const active = isActive(item.href)
                return (
                  <Link key={item.href} href={item.href}>
                    <div
                      className={`relative px-4 py-2 rounded-xl transition-all duration-300 group ${
                        active
                          ? isScrolled
                            ? "bg-amber-100 text-amber-800"
                            : "bg-white/20 text-white"
                          : isScrolled
                            ? "text-gray-700 hover:bg-amber-50 hover:text-amber-800"
                            : "text-white/90 hover:bg-white/10 hover:text-white"
                      }`}
                    >
                      <div className="flex items-center space-x-2">
                        <Icon className="w-4 h-4" />
                        <span className="font-medium heritage-title text-sm">{t[item.key as keyof typeof t]}</span>
                      </div>
                      {active && (
                        <div
                          className={`absolute bottom-0 left-1/2 transform -translate-x-1/2 w-1 h-1 rounded-full transition-all duration-300 ${
                            isScrolled ? "bg-amber-600" : "bg-white"
                          }`}
                        ></div>
                      )}
                    </div>
                  </Link>
                )
              })}
            </div>

            {/* Right Section */}
            <div className="flex items-center space-x-3">
              {/* Search Toggle */}
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowSearch(!showSearch)}
                className={`hidden md:flex transition-all duration-300 ${
                  isScrolled ? "text-gray-700 hover:bg-amber-50 hover:text-amber-800" : "text-white hover:bg-white/10"
                }`}
              >
                <Search className="w-4 h-4" />
              </Button>

              {/* Notifications */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    size="sm"
                    className={`relative transition-all duration-300 ${
                      isScrolled
                        ? "text-gray-700 hover:bg-amber-50 hover:text-amber-800"
                        : "text-white hover:bg-white/10"
                    }`}
                  >
                    <Bell className="w-4 h-4" />
                    <Badge className="absolute -top-1 -right-1 w-2 h-2 p-0 bg-red-500 border-2 border-white">
                      <span className="sr-only">New notifications</span>
                    </Badge>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-80">
                  <div className="p-4">
                    <h3 className="font-semibold text-gray-900 mb-2">{t.notifications}</h3>
                    <div className="space-y-3">
                      <div className="flex items-start space-x-3 p-2 rounded-lg hover:bg-gray-50">
                        <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                        <div>
                          <p className="text-sm font-medium text-gray-900">New temple added</p>
                          <p className="text-xs text-gray-500">Banashankari Temple in Dharwad</p>
                        </div>
                      </div>
                      <div className="flex items-start space-x-3 p-2 rounded-lg hover:bg-gray-50">
                        <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                        <div>
                          <p className="text-sm font-medium text-gray-900">Event reminder</p>
                          <p className="text-xs text-gray-500">Dharwad Utsav starts tomorrow</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </DropdownMenuContent>
              </DropdownMenu>

              {/* Language Toggle */}
              <Button
                variant="outline"
                size="sm"
                onClick={onLanguageToggle}
                className={`transition-all duration-300 ${
                  isScrolled
                    ? "border-amber-300 text-amber-700 hover:bg-amber-50 bg-white/80"
                    : "border-amber-300 text-white hover:bg-amber-600 bg-transparent backdrop-blur-sm"
                }`}
              >
                <Globe className="w-4 h-4 mr-2" />
                {t.language}
              </Button>

              {/* User Menu */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    size="sm"
                    className={`transition-all duration-300 ${
                      isScrolled
                        ? "text-gray-700 hover:bg-amber-50 hover:text-amber-800"
                        : "text-white hover:bg-white/10"
                    }`}
                  >
                    <User className="w-4 h-4 mr-2" />
                    <ChevronDown className="w-3 h-3" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem>
                    <User className="w-4 h-4 mr-2" />
                    {t.profile}
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Link href="/admin" className="flex items-center w-full">
                      <Globe className="w-4 h-4 mr-2" />
                      {t.admin}
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem className="text-red-600">{t.signOut}</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              {/* Mobile Menu Toggle */}
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsOpen(!isOpen)}
                className={`lg:hidden transition-all duration-300 ${
                  isScrolled ? "text-gray-700 hover:bg-amber-50 hover:text-amber-800" : "text-white hover:bg-white/10"
                }`}
              >
                {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                <span className="sr-only">{isOpen ? t.close : t.menu}</span>
              </Button>
            </div>
          </div>
        </div>

        {/* Search Bar */}
        {showSearch && (
          <div className="border-t border-amber-200 bg-white/95 backdrop-blur-md">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
              <div className="relative max-w-md mx-auto">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  type="text"
                  placeholder={t.search}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-4 py-2 border-2 border-amber-200 focus:border-amber-400 rounded-lg"
                />
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setIsOpen(false)}></div>
          <div className="fixed top-16 left-0 right-0 bg-white/95 backdrop-blur-md border-b border-amber-200 shadow-xl">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
              {/* Mobile Search */}
              <div className="mb-6">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <Input
                    type="text"
                    placeholder={t.search}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 pr-4 py-3 border-2 border-amber-200 focus:border-amber-400 rounded-lg w-full"
                  />
                </div>
              </div>

              {/* Mobile Navigation Links */}
              <div className="space-y-2">
                {navItems.map((item) => {
                  const Icon = item.icon
                  const active = isActive(item.href)
                  return (
                    <Link key={item.href} href={item.href} onClick={() => setIsOpen(false)}>
                      <div
                        className={`flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                          active
                            ? "bg-amber-100 text-amber-800 border-l-4 border-amber-600"
                            : "text-gray-700 hover:bg-amber-50 hover:text-amber-800"
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                        <span className="font-medium heritage-title">{t[item.key as keyof typeof t]}</span>
                        {active && <Badge className="ml-auto bg-amber-600 text-white">Active</Badge>}
                      </div>
                    </Link>
                  )
                })}
              </div>

              {/* Mobile User Section */}
              <div className="mt-6 pt-6 border-t border-amber-200">
                <div className="space-y-2">
                  <Link href="/profile" onClick={() => setIsOpen(false)}>
                    <div className="flex items-center space-x-3 px-4 py-3 rounded-xl text-gray-700 hover:bg-amber-50 hover:text-amber-800 transition-all duration-300">
                      <User className="w-5 h-5" />
                      <span className="font-medium">{t.profile}</span>
                    </div>
                  </Link>
                  <Link href="/admin" onClick={() => setIsOpen(false)}>
                    <div className="flex items-center space-x-3 px-4 py-3 rounded-xl text-gray-700 hover:bg-amber-50 hover:text-amber-800 transition-all duration-300">
                      <Globe className="w-5 h-5" />
                      <span className="font-medium">{t.admin}</span>
                    </div>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Spacer for fixed navbar */}
      <div className="h-16"></div>
    </>
  )
}
