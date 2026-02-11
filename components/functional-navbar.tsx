"use client"

import { useState, useEffect, useRef } from "react"
import {
  Menu,
  X,
  Search,
  Globe,
  MapPin,
  Users,
  Calendar,
  Home,
  ChevronDown,
  Bell,
  UserIcon,
  Settings,
  LogOut,
  History,
  Clock,
  Star,
} from "lucide-react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuLabel,
} from "@/components/ui/dropdown-menu"

interface NavbarProps {
  language: "en" | "kn"
  onLanguageToggle: () => void
}

interface SearchResult {
  id: string
  title: { en: string; kn: string }
  type: "temple" | "hotel" | "event"
  location: { en: string; kn: string }
  image: string
  rating?: number
}

interface Notification {
  id: string
  title: { en: string; kn: string }
  message: { en: string; kn: string }
  type: "info" | "success" | "warning" | "error"
  timestamp: Date
  read: boolean
  actionUrl?: string
}

interface UserProfile {
  id: string
  name: string
  email: string
  avatar: string
  role: "user" | "admin"
}

const translations = {
  en: {
    home: "Home",
    temples: "Sacred Temples",
    hotels: "Heritage Hotels",
    events: "Cultural Events",
    map: "Interactive Map",
    admin: "Admin",
    search: "Search temples, hotels, events...",
    language: "ಕನ್ನಡ",
    notifications: "Notifications",
    profile: "Profile",
    settings: "Settings",
    signOut: "Sign Out",
    signIn: "Sign In",
    signUp: "Sign Up",
    menu: "Menu",
    close: "Close",
    searchResults: "Search Results",
    noResults: "No results found",
    recentSearches: "Recent Searches",
    clearHistory: "Clear History",
    markAllRead: "Mark All Read",
    viewAll: "View All",
    seeMore: "See More",
    loading: "Loading...",
  },
  kn: {
    home: "ಮುಖ್ಯ ಪುಟ",
    temples: "ಪವಿತ್ರ ದೇವಾಲಯಗಳು",
    hotels: "ಪರಂಪರೆ ಹೋಟೆಲ್‌ಗಳು",
    events: "ಸಾಂಸ್ಕೃತಿಕ ಕಾರ್ಯಕ್ರಮಗಳು",
    map: "ಸಂವಾದಾತ್ಮಕ ನಕ್ಷೆ",
    admin: "ನಿರ್ವಾಹಕ",
    search: "ದೇವಾಲಯಗಳು, ಹೋಟೆಲ್‌ಗಳು, ಕಾರ್ಯಕ್ರಮಗಳನ್ನು ಹುಡುಕಿ...",
    language: "English",
    notifications: "ಅಧಿಸೂಚನೆಗಳು",
    profile: "ಪ್ರೊಫೈಲ್",
    settings: "ಸೆಟ್ಟಿಂಗ್‌ಗಳು",
    signOut: "ಸೈನ್ ಔಟ್",
    signIn: "ಸೈನ್ ಇನ್",
    signUp: "ಸೈನ್ ಅಪ್",
    menu: "ಮೆನು",
    close: "ಮುಚ್ಚಿ",
    searchResults: "ಹುಡುಕಾಟ ಫಲಿತಾಂಶಗಳು",
    noResults: "ಯಾವುದೇ ಫಲಿತಾಂಶಗಳು ಕಂಡುಬಂದಿಲ್ಲ",
    recentSearches: "ಇತ್ತೀಚಿನ ಹುಡುಕಾಟಗಳು",
    clearHistory: "ಇತಿಹಾಸ ತೆರವುಗೊಳಿಸಿ",
    markAllRead: "ಎಲ್ಲವನ್ನೂ ಓದಲಾಗಿದೆ ಎಂದು ಗುರುತಿಸಿ",
    viewAll: "ಎಲ್ಲವನ್ನೂ ನೋಡಿ",
    seeMore: "ಇನ್ನಷ್ಟು ನೋಡಿ",
    loading: "ಲೋಡ್ ಆಗುತ್ತಿದೆ...",
  },
}

const navItems = [
  { href: "/", icon: Home, key: "home" },
  { href: "/temples", icon: MapPin, key: "temples" },
  { href: "/hotels", icon: Users, key: "hotels" },
  { href: "/events", icon: Calendar, key: "events" },
  { href: "/map", icon: Globe, key: "map" },
]

// Mock data
const mockSearchResults: SearchResult[] = [
  {
    id: "1",
    title: { en: "Chandramouleshwar Temple", kn: "ಚಂದ್ರಮೌಳೇಶ್ವರ ದೇವಾಲಯ" },
    type: "temple",
    location: { en: "Unkal, Hubballi", kn: "ಉಂಕಲ್, ಹುಬ್ಬಳ್ಳಿ" },
    image: "/placeholder.svg?height=60&width=60",
    rating: 4.8,
  },
  {
    id: "2",
    title: { en: "Hotel Naveen", kn: "ಹೋಟೆಲ್ ನವೀನ್" },
    type: "hotel",
    location: { en: "Dharwad", kn: "ಧಾರವಾಡ" },
    image: "/placeholder.svg?height=60&width=60",
    rating: 4.6,
  },
  {
    id: "3",
    title: { en: "Dharwad Utsav", kn: "ಧಾರವಾಡ ಉತ್ಸವ" },
    type: "event",
    location: { en: "Dharwad", kn: "ಧಾರವಾಡ" },
    image: "/placeholder.svg?height=60&width=60",
  },
]

const mockNotifications: Notification[] = [
  {
    id: "1",
    title: { en: "New Temple Added", kn: "ಹೊಸ ದೇವಾಲಯ ಸೇರಿಸಲಾಗಿದೆ" },
    message: { en: "Banashankari Temple has been added to our listings", kn: "ಬನಶಂಕರಿ ದೇವಾಲಯವನ್ನು ನಮ್ಮ ಪಟ್ಟಿಗೆ ಸೇರಿಸಲಾಗಿದೆ" },
    type: "info",
    timestamp: new Date(Date.now() - 1000 * 60 * 30), // 30 minutes ago
    read: false,
    actionUrl: "/temples",
  },
  {
    id: "2",
    title: { en: "Event Reminder", kn: "ಕಾರ್ಯಕ್ರಮದ ಜ್ಞಾಪನೆ" },
    message: { en: "Dharwad Utsav starts tomorrow at 6 PM", kn: "ಧಾರವಾಡ ಉತ್ಸವ ನಾಳೆ ಸಂಜೆ 6 ಗಂಟೆಗೆ ಪ್ರಾರಂಭವಾಗುತ್ತದೆ" },
    type: "warning",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
    read: false,
    actionUrl: "/events",
  },
  {
    id: "3",
    title: { en: "Profile Updated", kn: "ಪ್ರೊಫೈಲ್ ನವೀಕರಿಸಲಾಗಿದೆ" },
    message: {
      en: "Your profile information has been successfully updated",
      kn: "ನಿಮ್ಮ ಪ್ರೊಫೈಲ್ ಮಾಹಿತಿಯನ್ನು ಯಶಸ್ವಿಯಾಗಿ ನವೀಕರಿಸಲಾಗಿದೆ",
    },
    type: "success",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24), // 1 day ago
    read: true,
  },
]

const mockUser: UserProfile = {
  id: "1",
  name: "Rajesh Kumar",
  email: "rajesh@example.com",
  avatar: "/placeholder.svg?height=40&width=40",
  role: "user",
}

export function FunctionalNavbar({ language, onLanguageToggle }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [showSearch, setShowSearch] = useState(false)
  const [searchResults, setSearchResults] = useState<SearchResult[]>([])
  const [isSearching, setIsSearching] = useState(false)
  const [searchHistory, setSearchHistory] = useState<string[]>([])
  const [notifications, setNotifications] = useState<Notification[]>(mockNotifications)
  const [user, setUser] = useState<UserProfile | null>(null)
  const [showSearchResults, setShowSearchResults] = useState(false)

  const pathname = usePathname()
  const router = useRouter()
  const searchRef = useRef<HTMLDivElement>(null)
  const t = translations[language]

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Handle click outside search
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowSearchResults(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  // Load search history from localStorage
  useEffect(() => {
    const savedHistory = localStorage.getItem("searchHistory")
    if (savedHistory) {
      setSearchHistory(JSON.parse(savedHistory))
    }
  }, [])

  // Add this useEffect after the existing useEffects
  useEffect(() => {
    // Check for stored user on component mount
    const storedUser = localStorage.getItem("user")
    const authToken = localStorage.getItem("authToken")

    if (storedUser && authToken) {
      try {
        const userData = JSON.parse(storedUser)
        setUser(userData)
      } catch (error) {
        console.error("Error parsing stored user data:", error)
        localStorage.removeItem("user")
        localStorage.removeItem("authToken")
      }
    }
  }, [])

  // Search functionality
  const handleSearch = async (query: string) => {
    setSearchQuery(query)
    if (query.trim().length < 2) {
      setSearchResults([])
      setShowSearchResults(false)
      return
    }

    setIsSearching(true)
    setShowSearchResults(true)

    // Simulate API call
    setTimeout(() => {
      const filtered = mockSearchResults.filter(
        (item) =>
          item.title[language].toLowerCase().includes(query.toLowerCase()) ||
          item.location[language].toLowerCase().includes(query.toLowerCase()),
      )
      setSearchResults(filtered)
      setIsSearching(false)
    }, 300)
  }

  const handleSearchSubmit = (query: string) => {
    if (query.trim()) {
      // Add to search history
      const newHistory = [query, ...searchHistory.filter((h) => h !== query)].slice(0, 5)
      setSearchHistory(newHistory)
      localStorage.setItem("searchHistory", JSON.stringify(newHistory))

      // Navigate to search results page
      router.push(`/search?q=${encodeURIComponent(query)}`)
      setShowSearch(false)
      setShowSearchResults(false)
    }
  }

  const clearSearchHistory = () => {
    setSearchHistory([])
    localStorage.removeItem("searchHistory")
  }

  // Notification functions
  const markNotificationAsRead = (id: string) => {
    setNotifications((prev) => prev.map((notif) => (notif.id === id ? { ...notif, read: true } : notif)))
  }

  const markAllNotificationsAsRead = () => {
    setNotifications((prev) => prev.map((notif) => ({ ...notif, read: true })))
  }

  const unreadCount = notifications.filter((n) => !n.read).length

  const handleSignOut = () => {
    setUser(null)
    // Clear any stored user data
    localStorage.removeItem("user")
    localStorage.removeItem("authToken")
    // Show success message (you can add a toast notification here)
    console.log("User signed out successfully")
    // Redirect to home page
    router.push("/")
  }

  const handleSignIn = () => {
    // For demo purposes, we'll simulate sign in
    // In a real app, this would redirect to a sign-in page
    router.push("/auth/signin")
  }

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/"
    return pathname.startsWith(href)
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "temple":
        return <MapPin className="w-4 h-4" />
      case "hotel":
        return <Users className="w-4 h-4" />
      case "event":
        return <Calendar className="w-4 h-4" />
      default:
        return <Search className="w-4 h-4" />
    }
  }

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "success":
        return "🎉"
      case "warning":
        return "⚠️"
      case "error":
        return "❌"
      default:
        return "ℹ️"
    }
  }

  const formatTimestamp = (timestamp: Date) => {
    const now = new Date()
    const diff = now.getTime() - timestamp.getTime()
    const minutes = Math.floor(diff / (1000 * 60))
    const hours = Math.floor(diff / (1000 * 60 * 60))
    const days = Math.floor(diff / (1000 * 60 * 60 * 24))

    if (minutes < 60) return `${minutes}m ago`
    if (hours < 24) return `${hours}h ago`
    return `${days}d ago`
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
                            : "text-white hover:bg-white/10"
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
              <div className="relative" ref={searchRef}>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setShowSearch(!showSearch)
                    setShowSearchResults(false)
                  }}
                  className={`hidden md:flex transition-all duration-300 ${
                    isScrolled ? "text-gray-700 hover:bg-amber-50 hover:text-amber-800" : "text-white hover:bg-white/10"
                  }`}
                >
                  <Search className="w-4 h-4" />
                </Button>

                {/* Desktop Search Dropdown */}
                {showSearch && (
                  <div className="absolute top-full right-0 mt-2 w-96 bg-white rounded-xl shadow-xl border border-gray-200 z-50">
                    <div className="p-4">
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                        <Input
                          type="text"
                          placeholder={t.search}
                          value={searchQuery}
                          onChange={(e) => handleSearch(e.target.value)}
                          onKeyPress={(e) => e.key === "Enter" && handleSearchSubmit(searchQuery)}
                          className="pl-10 pr-4 py-2 border-2 border-amber-200 focus:border-amber-400 rounded-lg"
                          autoFocus
                        />
                      </div>

                      {/* Search Results */}
                      {showSearchResults && (
                        <div className="mt-4 max-h-80 overflow-y-auto">
                          {isSearching ? (
                            <div className="text-center py-4 text-gray-500">{t.loading}</div>
                          ) : searchResults.length > 0 ? (
                            <div className="space-y-2">
                              <h4 className="text-sm font-semibold text-gray-700 mb-2">{t.searchResults}</h4>
                              {searchResults.map((result) => (
                                <Link
                                  key={result.id}
                                  href={`/${result.type}s/${result.id}`}
                                  onClick={() => {
                                    setShowSearch(false)
                                    setShowSearchResults(false)
                                    handleSearchSubmit(searchQuery)
                                  }}
                                >
                                  <div className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-50 transition-colors">
                                    <img
                                      src={result.image || "/placeholder.svg"}
                                      alt={result.title[language]}
                                      className="w-12 h-12 rounded-lg object-cover"
                                    />
                                    <div className="flex-1">
                                      <h5 className="font-medium text-gray-900">{result.title[language]}</h5>
                                      <p className="text-sm text-gray-500 flex items-center">
                                        {getTypeIcon(result.type)}
                                        <span className="ml-1">{result.location[language]}</span>
                                      </p>
                                    </div>
                                    {result.rating && (
                                      <div className="flex items-center">
                                        <Star className="w-4 h-4 text-yellow-500 fill-current" />
                                        <span className="text-sm text-gray-600 ml-1">{result.rating}</span>
                                      </div>
                                    )}
                                  </div>
                                </Link>
                              ))}
                            </div>
                          ) : searchQuery.length >= 2 ? (
                            <div className="text-center py-4 text-gray-500">{t.noResults}</div>
                          ) : null}

                          {/* Search History */}
                          {searchQuery.length < 2 && searchHistory.length > 0 && (
                            <div className="space-y-2">
                              <div className="flex items-center justify-between">
                                <h4 className="text-sm font-semibold text-gray-700">{t.recentSearches}</h4>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={clearSearchHistory}
                                  className="text-xs text-gray-500 hover:text-gray-700"
                                >
                                  {t.clearHistory}
                                </Button>
                              </div>
                              {searchHistory.map((query, index) => (
                                <button
                                  key={index}
                                  onClick={() => {
                                    setSearchQuery(query)
                                    handleSearch(query)
                                  }}
                                  className="flex items-center space-x-2 w-full p-2 rounded-lg hover:bg-gray-50 transition-colors text-left"
                                >
                                  <History className="w-4 h-4 text-gray-400" />
                                  <span className="text-sm text-gray-700">{query}</span>
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>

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
                    {unreadCount > 0 && (
                      <Badge className="absolute -top-1 -right-1 w-5 h-5 p-0 bg-red-500 text-white text-xs flex items-center justify-center">
                        {unreadCount}
                      </Badge>
                    )}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-80">
                  <div className="p-4">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-semibold text-gray-900">{t.notifications}</h3>
                      {unreadCount > 0 && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={(e) => {
                            e.preventDefault()
                            markAllNotificationsAsRead()
                          }}
                          className="text-xs text-blue-600 hover:text-blue-700"
                        >
                          {t.markAllRead}
                        </Button>
                      )}
                    </div>
                    <div className="space-y-3 max-h-80 overflow-y-auto">
                      {notifications.slice(0, 5).map((notification) => (
                        <div
                          key={notification.id}
                          className={`p-3 rounded-lg border transition-colors cursor-pointer ${
                            notification.read ? "bg-gray-50 border-gray-200" : "bg-blue-50 border-blue-200"
                          }`}
                          onClick={(e) => {
                            e.preventDefault()
                            markNotificationAsRead(notification.id)
                            if (notification.actionUrl) {
                              router.push(notification.actionUrl)
                            }
                          }}
                        >
                          <div className="flex items-start space-x-3">
                            <span className="text-lg">{getNotificationIcon(notification.type)}</span>
                            <div className="flex-1">
                              <h4 className="font-medium text-gray-900 text-sm">{notification.title[language]}</h4>
                              <p className="text-xs text-gray-600 mt-1">{notification.message[language]}</p>
                              <div className="flex items-center mt-2 text-xs text-gray-500">
                                <Clock className="w-3 h-3 mr-1" />
                                {formatTimestamp(notification.timestamp)}
                              </div>
                            </div>
                            {!notification.read && <div className="w-2 h-2 bg-blue-500 rounded-full"></div>}
                          </div>
                        </div>
                      ))}
                    </div>
                    {notifications.length > 5 && (
                      <div className="mt-4 text-center">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-blue-600 hover:text-blue-700"
                          onClick={(e) => {
                            e.preventDefault()
                            router.push("/notifications")
                          }}
                        >
                          {t.viewAll}
                        </Button>
                      </div>
                    )}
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
              {user ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="ghost"
                      size="sm"
                      className={`flex items-center space-x-2 transition-all duration-300 ${
                        isScrolled
                          ? "text-gray-700 hover:bg-amber-50 hover:text-amber-800"
                          : "text-white hover:bg-white/10"
                      }`}
                    >
                      <Avatar className="w-6 h-6">
                        <AvatarImage src={user.avatar || "/placeholder.svg"} alt={user.name} />
                        <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <span className="hidden sm:block text-sm font-medium">{user.name.split(" ")[0]}</span>
                      <ChevronDown className="w-3 h-3" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56">
                    <DropdownMenuLabel>
                      <div className="flex flex-col space-y-1">
                        <p className="text-sm font-medium">{user.name}</p>
                        <p className="text-xs text-gray-500">{user.email}</p>
                      </div>
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      onClick={(e) => {
                        e.preventDefault()
                        router.push("/profile")
                      }}
                    >
                      <UserIcon className="w-4 h-4 mr-2" />
                      {t.profile}
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onClick={(e) => {
                        e.preventDefault()
                        router.push("/settings")
                      }}
                    >
                      <Settings className="w-4 h-4 mr-2" />
                      {t.settings}
                    </DropdownMenuItem>
                    {user.role === "admin" && (
                      <DropdownMenuItem
                        onClick={(e) => {
                          e.preventDefault()
                          router.push("/admin")
                        }}
                      >
                        <Globe className="w-4 h-4 mr-2" />
                        {t.admin}
                      </DropdownMenuItem>
                    )}
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      onClick={(e) => {
                        e.preventDefault()
                        handleSignOut()
                      }}
                      className="text-red-600"
                    >
                      <LogOut className="w-4 h-4 mr-2" />
                      {t.signOut}
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <div className="flex items-center space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => router.push("/auth/signin")}
                    className={`transition-all duration-300 ${
                      isScrolled
                        ? "border-amber-300 text-amber-700 hover:bg-amber-50 bg-white/80"
                        : "border-amber-300 text-white hover:bg-amber-600 bg-transparent backdrop-blur-sm"
                    }`}
                  >
                    <UserIcon className="w-4 h-4 mr-2" />
                    {t.signIn}
                  </Button>
                  <Button
                    size="sm"
                    onClick={() => router.push("/auth/signup")}
                    className={`transition-all duration-300 ${
                      isScrolled
                        ? "bg-amber-500 hover:bg-amber-600 text-white"
                        : "bg-white/20 hover:bg-white/30 text-white backdrop-blur-sm"
                    }`}
                  >
                    {t.signUp || "Sign Up"}
                  </Button>
                </div>
              )}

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
      </nav>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setIsOpen(false)}></div>
          <div className="fixed top-16 left-0 right-0 bg-white/95 backdrop-blur-md border-b border-amber-200 shadow-xl max-h-[calc(100vh-4rem)] overflow-y-auto">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
              {/* Mobile Search */}
              <div className="mb-6">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <Input
                    type="text"
                    placeholder={t.search}
                    value={searchQuery}
                    onChange={(e) => handleSearch(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && handleSearchSubmit(searchQuery)}
                    className="pl-10 pr-4 py-3 border-2 border-amber-200 focus:border-amber-400 rounded-lg w-full"
                  />
                </div>

                {/* Mobile Search Results */}
                {showSearchResults && searchResults.length > 0 && (
                  <div className="mt-4 space-y-2">
                    {searchResults.map((result) => (
                      <Link
                        key={result.id}
                        href={`/${result.type}s/${result.id}`}
                        onClick={() => {
                          setIsOpen(false)
                          handleSearchSubmit(searchQuery)
                        }}
                      >
                        <div className="flex items-center space-x-3 p-3 rounded-lg bg-white border border-gray-200 hover:border-amber-300 transition-all duration-300">
                          <img
                            src={result.image || "/placeholder.svg"}
                            alt={result.title[language]}
                            className="w-12 h-12 rounded-lg object-cover"
                          />
                          <div className="flex-1">
                            <h5 className="font-medium text-gray-900">{result.title[language]}</h5>
                            <p className="text-sm text-gray-500 flex items-center">
                              {getTypeIcon(result.type)}
                              <span className="ml-1">{result.location[language]}</span>
                            </p>
                          </div>
                          {result.rating && (
                            <div className="flex items-center">
                              <Star className="w-4 h-4 text-yellow-500 fill-current" />
                              <span className="text-sm text-gray-600 ml-1">{result.rating}</span>
                            </div>
                          )}
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Mobile Navigation Links */}
              <div className="space-y-2 mb-6">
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
              {user ? (
                <div className="border-t border-amber-200 pt-6">
                  <div className="flex items-center space-x-3 mb-4">
                    <Avatar className="w-10 h-10">
                      <AvatarImage src={user.avatar || "/placeholder.svg"} alt={user.name} />
                      <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium text-gray-900">{user.name}</p>
                      <p className="text-sm text-gray-500">{user.email}</p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Link href="/profile" onClick={() => setIsOpen(false)}>
                      <div className="flex items-center space-x-3 px-4 py-3 rounded-xl text-gray-700 hover:bg-amber-50 hover:text-amber-800 transition-all duration-300">
                        <UserIcon className="w-5 h-5" />
                        <span className="font-medium">{t.profile}</span>
                      </div>
                    </Link>
                    <Link href="/settings" onClick={() => setIsOpen(false)}>
                      <div className="flex items-center space-x-3 px-4 py-3 rounded-xl text-gray-700 hover:bg-amber-50 hover:text-amber-800 transition-all duration-300">
                        <Settings className="w-5 h-5" />
                        <span className="font-medium">{t.settings}</span>
                      </div>
                    </Link>
                    {user.role === "admin" && (
                      <Link href="/admin" onClick={() => setIsOpen(false)}>
                        <div className="flex items-center space-x-3 px-4 py-3 rounded-xl text-gray-700 hover:bg-amber-50 hover:text-amber-800 transition-all duration-300">
                          <Globe className="w-5 h-5" />
                          <span className="font-medium">{t.admin}</span>
                        </div>
                      </Link>
                    )}
                    <button
                      onClick={() => {
                        handleSignOut()
                        setIsOpen(false)
                      }}
                      className="flex items-center space-x-3 px-4 py-3 rounded-xl text-red-600 hover:bg-red-50 transition-all duration-300 w-full text-left"
                    >
                      <LogOut className="w-5 h-5" />
                      <span className="font-medium">{t.signOut}</span>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="border-t border-amber-200 pt-6 space-y-3">
                  <Button
                    onClick={() => {
                      router.push("/auth/signin")
                      setIsOpen(false)
                    }}
                    variant="outline"
                    className="w-full border-amber-300 text-amber-700 hover:bg-amber-50 bg-transparent"
                  >
                    <UserIcon className="w-4 h-4 mr-2" />
                    {t.signIn}
                  </Button>
                  <Button
                    onClick={() => {
                      router.push("/auth/signup")
                      setIsOpen(false)
                    }}
                    className="w-full bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white"
                  >
                    {t.signUp}
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Spacer for fixed navbar */}
      <div className="h-16"></div>
    </>
  )
}
