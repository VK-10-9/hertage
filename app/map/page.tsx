"use client"

import { useState, useEffect } from "react"
import { MapPin, Navigation, Search, Filter, Globe, Layers } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import Link from "next/link"

const translations = {
  en: {
    title: "Interactive Map",
    subtitle: "Explore cultural sites on the map",
    searchPlaceholder: "Search locations...",
    filterByCategory: "Filter by Category",
    allCategories: "All Categories",
    getDirections: "Get Directions",
    viewDetails: "View Details",
    language: "ಕನ್ನಡ",
    backToHome: "← Back to Home",
    temples: "Temples",
    hotels: "Hotels",
    events: "Events",
    currentLocation: "Current Location",
    mapView: "Map View",
    listView: "List View",
  },
  kn: {
    title: "ಸಂವಾದಾತ್ಮಕ ನಕ್ಷೆ",
    subtitle: "ನಕ್ಷೆಯಲ್ಲಿ ಸಾಂಸ್ಕೃತಿಕ ಸ್ಥಳಗಳನ್ನು ಅನ್ವೇಷಿಸಿ",
    searchPlaceholder: "ಸ್ಥಳಗಳನ್ನು ಹುಡುಕಿ...",
    filterByCategory: "ವರ್ಗದ ಮೂಲಕ ಫಿಲ್ಟರ್ ಮಾಡಿ",
    allCategories: "ಎಲ್ಲಾ ವರ್ಗಗಳು",
    getDirections: "ದಿಕ್ಕುಗಳನ್ನು ಪಡೆಯಿರಿ",
    viewDetails: "ವಿವರಗಳನ್ನು ನೋಡಿ",
    language: "English",
    backToHome: "← ಮುಖ್ಯ ಪುಟಕ್ಕೆ ಹಿಂತಿರುಗಿ",
    temples: "ದೇವಾಲಯಗಳು",
    hotels: "ಹೋಟೆಲ್‌ಗಳು",
    events: "ಕಾರ್ಯಕ್ರಮಗಳು",
    currentLocation: "ಪ್ರಸ್ತುತ ಸ್ಥಳ",
    mapView: "ನಕ್ಷೆ ದೃಶ್ಯ",
    listView: "ಪಟ್ಟಿ ದೃಶ್ಯ",
  },
}

const mapLocations = [
  {
    id: 1,
    name: { en: "Chandramouleshwar Temple", kn: "ಚಂದ್ರಮೌಳೇಶ್ವರ ದೇವಾಲಯ" },
    location: { en: "Unkal, Hubballi", kn: "ಉಂಕಲ್, ಹುಬ್ಬಳ್ಳಿ" },
    category: "temple",
    coordinates: { lat: 15.3647, lng: 75.124 },
    description: {
      en: "Ancient temple with rare four-faced Lingam",
      kn: "ಅಪರೂಪದ ಚತುರ್ಮುಖ ಲಿಂಗವಿರುವ ಪ್ರಾಚೀನ ದೇವಾಲಯ",
    },
  },
  {
    id: 2,
    name: { en: "Siddharoodha Math", kn: "ಸಿದ್ಧರೂಢ ಮಠ" },
    location: { en: "Dharwad", kn: "ಧಾರವಾಡ" },
    category: "temple",
    coordinates: { lat: 15.4589, lng: 75.0078 },
    description: {
      en: "Sacred pilgrimage site and spiritual center",
      kn: "ಪವಿತ್ರ ತೀರ್ಥಕ್ಷೇತ್ರ ಮತ್ತು ಆಧ್ಯಾತ್ಮಿಕ ಕೇಂದ್ರ",
    },
  },
  {
    id: 3,
    name: { en: "Hotel Naveen", kn: "ಹೋಟೆಲ್ ನವೀನ್" },
    location: { en: "Dharwad", kn: "ಧಾರವಾಡ" },
    category: "hotel",
    coordinates: { lat: 15.4589, lng: 75.0078 },
    description: {
      en: "Heritage hotel with traditional cuisine",
      kn: "ಸಾಂಪ್ರದಾಯಿಕ ಪಾಕಪದ್ಧತಿಯ ಪರಂಪರೆ ಹೋಟೆಲ್",
    },
  },
  {
    id: 4,
    name: { en: "Dharwad Utsav Venue", kn: "ಧಾರವಾಡ ಉತ್ಸವ ಸ್ಥಳ" },
    location: { en: "Dharwad", kn: "ಧಾರವಾಡ" },
    category: "event",
    coordinates: { lat: 15.4589, lng: 75.0078 },
    description: {
      en: "Cultural festival venue",
      kn: "ಸಾಂಸ್ಕೃತಿಕ ಉತ್ಸವ ಸ್ಥಳ",
    },
  },
]

export default function MapPage() {
  const [language, setLanguage] = useState<"en" | "kn">("en")
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [viewMode, setViewMode] = useState<"map" | "list">("map")
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null)

  const t = translations[language]

  const toggleLanguage = () => {
    setLanguage(language === "en" ? "kn" : "en")
  }

  useEffect(() => {
    // Get user's current location
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          })
        },
        (error) => {
          console.log("Error getting location:", error)
        },
      )
    }
  }, [])

  const filteredLocations = mapLocations.filter((location) => {
    const matchesSearch =
      location.name[language].toLowerCase().includes(searchQuery.toLowerCase()) ||
      location.location[language].toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === "all" || location.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "temple":
        return "bg-orange-500"
      case "hotel":
        return "bg-blue-500"
      case "event":
        return "bg-green-500"
      default:
        return "bg-gray-500"
    }
  }

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "temple":
        return "🕉️"
      case "hotel":
        return "🏨"
      case "event":
        return "🎭"
      default:
        return "📍"
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b-2 border-orange-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <Link href="/" className="text-orange-600 hover:text-orange-700 font-medium">
                {t.backToHome}
              </Link>
              <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-red-600 rounded-lg flex items-center justify-center">
                <MapPin className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-xl font-bold text-gray-900">{t.title}</h1>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex bg-gray-100 rounded-lg p-1">
                <Button
                  variant={viewMode === "map" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setViewMode("map")}
                  className={viewMode === "map" ? "bg-orange-500 hover:bg-orange-600" : ""}
                >
                  <MapPin className="w-4 h-4 mr-2" />
                  {t.mapView}
                </Button>
                <Button
                  variant={viewMode === "list" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setViewMode("list")}
                  className={viewMode === "list" ? "bg-orange-500 hover:bg-orange-600" : ""}
                >
                  <Layers className="w-4 h-4 mr-2" />
                  {t.listView}
                </Button>
              </div>
              <Button
                variant="outline"
                onClick={toggleLanguage}
                className="border-orange-200 hover:bg-orange-50 bg-transparent"
              >
                <Globe className="w-4 h-4 mr-2" />
                {t.language}
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Search and Filter Controls */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input
              type="text"
              placeholder={t.searchPlaceholder}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 pr-4 py-3 border-2 border-orange-200 focus:border-orange-400 rounded-lg"
            />
          </div>
          <Select value={selectedCategory} onValueChange={setSelectedCategory}>
            <SelectTrigger className="w-full md:w-48 border-2 border-orange-200 focus:border-orange-400">
              <Filter className="w-4 h-4 mr-2" />
              <SelectValue placeholder={t.filterByCategory} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{t.allCategories}</SelectItem>
              <SelectItem value="temple">{t.temples}</SelectItem>
              <SelectItem value="hotel">{t.hotels}</SelectItem>
              <SelectItem value="event">{t.events}</SelectItem>
            </SelectContent>
          </Select>
          {userLocation && (
            <Button variant="outline" className="border-orange-200 hover:bg-orange-50 bg-transparent">
              <Navigation className="w-4 h-4 mr-2" />
              {t.currentLocation}
            </Button>
          )}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Map/List View */}
          <div className="lg:col-span-2">
            {viewMode === "map" ? (
              <Card className="h-[600px]">
                <CardContent className="p-0 h-full">
                  <div className="w-full h-full bg-gradient-to-br from-green-100 to-blue-100 rounded-lg flex items-center justify-center relative overflow-hidden">
                    {/* Simulated Map Background */}
                    <div className="absolute inset-0 opacity-20">
                      <div className="w-full h-full bg-gradient-to-br from-green-200 via-blue-200 to-orange-200"></div>
                    </div>

                    {/* Map Pins */}
                    {filteredLocations.map((location, index) => (
                      <div
                        key={location.id}
                        className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer group"
                        style={{
                          left: `${30 + index * 15}%`,
                          top: `${40 + index * 10}%`,
                        }}
                      >
                        <div
                          className={`w-8 h-8 ${getCategoryColor(location.category)} rounded-full flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform`}
                        >
                          <span className="text-sm">{getCategoryIcon(location.category)}</span>
                        </div>
                        <div className="absolute top-10 left-1/2 transform -translate-x-1/2 bg-white rounded-lg shadow-lg p-3 min-w-48 opacity-0 group-hover:opacity-100 transition-opacity z-10">
                          <h4 className="font-semibold text-gray-900 mb-1">{location.name[language]}</h4>
                          <p className="text-sm text-gray-600 mb-2">{location.location[language]}</p>
                          <p className="text-xs text-gray-500 mb-3">{location.description[language]}</p>
                          <div className="flex gap-2">
                            <Button size="sm" className="bg-orange-500 hover:bg-orange-600 text-xs">
                              {t.viewDetails}
                            </Button>
                            <Button size="sm" variant="outline" className="text-xs bg-transparent">
                              {t.getDirections}
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}

                    {/* User Location Pin */}
                    {userLocation && (
                      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                        <div className="w-4 h-4 bg-red-500 rounded-full border-2 border-white shadow-lg animate-pulse"></div>
                      </div>
                    )}

                    <div className="text-center text-gray-600">
                      <MapPin className="w-16 h-16 mx-auto mb-4 text-orange-400" />
                      <p className="text-lg font-medium">Interactive Map View</p>
                      <p className="text-sm">Click on pins to see location details</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-4">
                {filteredLocations.map((location) => (
                  <Card key={location.id} className="hover:shadow-lg transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <div
                              className={`w-8 h-8 ${getCategoryColor(location.category)} rounded-full flex items-center justify-center text-white`}
                            >
                              <span className="text-sm">{getCategoryIcon(location.category)}</span>
                            </div>
                            <div>
                              <h3 className="text-lg font-semibold text-gray-900">{location.name[language]}</h3>
                              <p className="text-sm text-gray-600">{location.location[language]}</p>
                            </div>
                          </div>
                          <p className="text-gray-700 mb-4">{location.description[language]}</p>
                          <div className="flex gap-2">
                            <Button size="sm" className="bg-orange-500 hover:bg-orange-600">
                              {t.viewDetails}
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              className="border-orange-200 hover:bg-orange-50 bg-transparent"
                            >
                              {t.getDirections}
                            </Button>
                          </div>
                        </div>
                        <Badge variant="secondary" className="capitalize">
                          {location.category}
                        </Badge>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Legend */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Map Legend</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center text-white text-sm">
                    🕉️
                  </div>
                  <span className="text-sm">{t.temples}</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center text-white text-sm">
                    🏨
                  </div>
                  <span className="text-sm">{t.hotels}</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center text-white text-sm">
                    🎭
                  </div>
                  <span className="text-sm">{t.events}</span>
                </div>
                {userLocation && (
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 bg-red-500 rounded-full border-2 border-white"></div>
                    <span className="text-sm">{t.currentLocation}</span>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Location Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">{t.temples}:</span>
                  <span className="font-semibold">
                    {filteredLocations.filter((l) => l.category === "temple").length}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">{t.hotels}:</span>
                  <span className="font-semibold">
                    {filteredLocations.filter((l) => l.category === "hotel").length}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">{t.events}:</span>
                  <span className="font-semibold">
                    {filteredLocations.filter((l) => l.category === "event").length}
                  </span>
                </div>
                <div className="border-t pt-2 mt-2">
                  <div className="flex justify-between">
                    <span className="text-sm font-medium">Total Locations:</span>
                    <span className="font-bold text-orange-600">{filteredLocations.length}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Navigation Help */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">How to Use</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm text-gray-600">
                <p>• Click on map pins to see location details</p>
                <p>• Use search to find specific places</p>
                <p>• Filter by category to focus on specific types</p>
                <p>• Switch between map and list views</p>
                <p>• Click "Get Directions" for navigation</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
