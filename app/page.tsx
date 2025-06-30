"use client"

import { useState } from "react"
import { Calendar, MapPin, Users, Search, Globe, Heart, Star, ArrowRight, Sparkles, Award } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { FunctionalNavbar } from "@/components/functional-navbar"

const translations = {
  en: {
    title: "Hubballi-Dharwad Cultural Guide",
    subtitle: "Discover the authentic cultural heritage of twin cities",
    searchPlaceholder: "Search temples, hotels, events...",
    categories: {
      temples: "Sacred Temples",
      hotels: "Heritage Hotels",
      events: "Cultural Events",
    },
    featuredTitle: "Featured Cultural Sites",
    upcomingEvents: "Upcoming Events",
    viewAll: "View All",
    getDirections: "Get Directions",
    learnMore: "Learn More",
    language: "ಕನ್ನಡ",
    exploreNow: "Explore Now",
    discoverMore: "Discover More",
    culturalHeritage: "Cultural Heritage",
    authenticExperience: "Authentic Experience",
    localGuides: "Local Guides",
    stats: {
      temples: "50+ Temples",
      hotels: "25+ Hotels",
      events: "100+ Events",
      visitors: "10K+ Visitors",
    },
  },
  kn: {
    title: "ಹುಬ್ಬಳ್ಳಿ-ಧಾರವಾಡ ಸಾಂಸ್ಕೃತಿಕ ಮಾರ್ಗದರ್ಶಿ",
    subtitle: "ಅವಳಿ ನಗರಗಳ ಅಸಲಿ ಸಾಂಸ್ಕೃತಿಕ ಪರಂಪರೆಯನ್ನು ಅನ್ವೇಷಿಸಿ",
    searchPlaceholder: "ದೇವಾಲಯಗಳು, ಹೋಟೆಲ್‌ಗಳು, ಕಾರ್ಯಕ್ರಮಗಳನ್ನು ಹುಡುಕಿ...",
    categories: {
      temples: "ಪವಿತ್ರ ದೇವಾಲಯಗಳು",
      hotels: "ಪರಂಪರೆ ಹೋಟೆಲ್‌ಗಳು",
      events: "ಸಾಂಸ್ಕೃತಿಕ ಕಾರ್ಯಕ್ರಮಗಳು",
    },
    featuredTitle: "ವಿಶೇಷ ಸಾಂಸ್ಕೃತಿಕ ಸ್ಥಳಗಳು",
    upcomingEvents: "ಮುಂಬರುವ ಕಾರ್ಯಕ್ರಮಗಳು",
    viewAll: "ಎಲ್ಲವನ್ನೂ ನೋಡಿ",
    getDirections: "ದಿಕ್ಕುಗಳನ್ನು ಪಡೆಯಿರಿ",
    learnMore: "ಇನ್ನಷ್ಟು ತಿಳಿಯಿರಿ",
    language: "English",
    exploreNow: "ಈಗ ಅನ್ವೇಷಿಸಿ",
    discoverMore: "ಇನ್ನಷ್ಟು ಅನ್ವೇಷಿಸಿ",
    culturalHeritage: "ಸಾಂಸ್ಕೃತಿಕ ಪರಂಪರೆ",
    authenticExperience: "ಅಸಲಿ ಅನುಭವ",
    localGuides: "ಸ್ಥಳೀಯ ಮಾರ್ಗದರ್ಶಕರು",
    stats: {
      temples: "೫೦+ ದೇವಾಲಯಗಳು",
      hotels: "೨೫+ ಹೋಟೆಲ್‌ಗಳು",
      events: "೧೦೦+ ಕಾರ್ಯಕ್ರಮಗಳು",
      visitors: "೧೦ಕೆ+ ಸಂದರ್ಶಕರು",
    },
  },
}

const featuredSites = [
  {
    id: 1,
    name: { en: "Chandramouleshwar Temple", kn: "ಚಂದ್ರಮೌಳೇಶ್ವರ ದೇವಾಲಯ" },
    location: { en: "Unkal, Hubballi", kn: "ಉಂಕಲ್, ಹುಬ್ಬಳ್ಳಿ" },
    description: {
      en: "Ancient temple with rare four-faced Lingam",
      kn: "ಅಪರೂಪದ ಚತುರ್ಮುಖ ಲಿಂಗವಿರುವ ಪ್ರಾಚೀನ ದೇವಾಲಯ",
    },
    category: "temple",
    era: "12th Century",
    image: "/placeholder.svg?height=300&width=400",
    rating: 4.8,
    featured: true,
  },
  {
    id: 2,
    name: { en: "Siddharoodha Math", kn: "ಸಿದ್ಧರೂಢ ಮಠ" },
    location: { en: "Dharwad", kn: "ಧಾರವಾಡ" },
    description: {
      en: "Sacred pilgrimage site and spiritual center",
      kn: "ಪವಿತ್ರ ತೀರ್ಥಕ್ಷೇತ್ರ ಮತ್ತು ಆಧ್ಯಾತ್ಮಿಕ ಕೇಂದ್ರ",
    },
    category: "temple",
    era: "Modern",
    image: "/placeholder.svg?height=300&width=400",
    rating: 4.9,
    featured: true,
  },
  {
    id: 3,
    name: { en: "Hotel Naveen", kn: "ಹೋಟೆಲ್ ನವೀನ್" },
    location: { en: "Dharwad", kn: "ಧಾರವಾಡ" },
    description: {
      en: "Heritage hotel with traditional North Karnataka cuisine",
      kn: "ಸಾಂಪ್ರದಾಯಿಕ ಉತ್ತರ ಕರ್ನಾಟಕ ಪಾಕಪದ್ಧತಿಯ ಪರಂಪರೆ ಹೋಟೆಲ್",
    },
    category: "hotel",
    era: "Heritage",
    image: "/placeholder.svg?height=300&width=400",
    rating: 4.6,
    featured: true,
  },
]

const upcomingEvents = [
  {
    id: 1,
    name: { en: "Chabbi Ganeshotsava", kn: "ಚಬ್ಬಿ ಗಣೇಶೋತ್ಸವ" },
    date: "2024-08-15",
    location: { en: "Hubballi", kn: "ಹುಬ್ಬಳ್ಳಿ" },
    description: {
      en: "Community-driven Ganesh festival celebration",
      kn: "ಸಮುದಾಯ ಚಾಲಿತ ಗಣೇಶ ಹಬ್ಬದ ಆಚರಣೆ",
    },
    image: "/placeholder.svg?height=200&width=300",
  },
  {
    id: 2,
    name: { en: "Dharwad Utsav", kn: "ಧಾರವಾಡ ಉತ್ಸವ" },
    date: "2024-09-10",
    location: { en: "Dharwad", kn: "ಧಾರವಾಡ" },
    description: {
      en: "Annual cultural festival showcasing local arts",
      kn: "ಸ್ಥಳೀಯ ಕಲೆಗಳನ್ನು ಪ್ರದರ್ಶಿಸುವ ವಾರ್ಷಿಕ ಸಾಂಸ್ಕೃತಿಕ ಉತ್ಸವ",
    },
    image: "/placeholder.svg?height=200&width=300",
  },
]

export default function HomePage() {
  const [language, setLanguage] = useState<"en" | "kn">("en")
  const [searchQuery, setSearchQuery] = useState("")

  const t = translations[language]

  const toggleLanguage = () => {
    setLanguage(language === "en" ? "kn" : "en")
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50">
      {/* Functional Navigation */}
      <FunctionalNavbar language={language} onLanguageToggle={toggleLanguage} />

      {/* Enhanced Hero Section */}
      <section className="relative py-32 px-4 sm:px-6 lg:px-8 overflow-hidden">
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

        <div className="relative max-w-6xl mx-auto text-center">
          {/* Floating Elements */}
          <div className="absolute top-10 left-10 w-20 h-20 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full opacity-20 animate-bounce"></div>
          <div className="absolute top-20 right-20 w-16 h-16 bg-gradient-to-br from-red-400 to-pink-500 rounded-full opacity-20 animate-pulse"></div>
          <div className="absolute bottom-10 left-1/4 w-12 h-12 bg-gradient-to-br from-amber-400 to-yellow-500 rounded-full opacity-20 animate-bounce delay-1000"></div>

          <div className="mb-8">
            <Badge className="bg-gradient-to-r from-amber-500 to-orange-600 text-white px-6 py-2 text-lg font-semibold mb-6 shadow-lg">
              <Sparkles className="w-5 h-5 mr-2" />
              {t.authenticExperience}
            </Badge>
          </div>

          <h2 className="text-6xl md:text-8xl heritage-title bg-gradient-to-r from-amber-800 via-orange-700 to-red-800 bg-clip-text text-transparent mb-8 leading-tight">
            {t.title}
          </h2>

          <p className="text-2xl md:text-3xl heritage-subtitle text-gray-700 mb-12 max-w-4xl mx-auto leading-relaxed">
            {t.subtitle}
          </p>

          {/* Enhanced Search Bar */}
          <div className="max-w-3xl mx-auto mb-16">
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-amber-400 to-orange-500 rounded-2xl blur-lg opacity-30 group-hover:opacity-50 transition-opacity duration-300"></div>
              <div className="relative bg-white/90 backdrop-blur-md rounded-2xl p-2 shadow-2xl border border-amber-200">
                <div className="flex items-center">
                  <Search className="absolute left-6 text-amber-600 w-6 h-6 z-10" />
                  <Input
                    type="text"
                    placeholder={t.searchPlaceholder}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyPress={(e) => {
                      if (e.key === "Enter" && searchQuery.trim()) {
                        window.location.href = `/search?q=${encodeURIComponent(searchQuery)}`
                      }
                    }}
                    className="pl-16 pr-32 py-6 text-xl border-0 bg-transparent focus:ring-0 focus:outline-none placeholder:text-gray-500"
                  />
                  <Button
                    onClick={() => {
                      if (searchQuery.trim()) {
                        window.location.href = `/search?q=${encodeURIComponent(searchQuery)}`
                      }
                    }}
                    className="absolute right-2 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white px-8 py-3 rounded-xl transition-all duration-300 hover:scale-105 shadow-lg"
                  >
                    {t.exploreNow}
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Stats Section */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto mb-16">
            {Object.entries(t.stats).map(([key, value], index) => (
              <div key={key} className="text-center group">
                <div className="bg-white/80 backdrop-blur-md rounded-2xl p-6 shadow-lg border border-amber-200 hover:shadow-xl transition-all duration-300 hover:scale-105">
                  <div className="text-3xl font-bold text-amber-700 mb-2">{value.split(" ")[0]}</div>
                  <div className="text-gray-600 font-medium">{value.split(" ").slice(1).join(" ")}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Enhanced Category Cards */}
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <Link href="/temples" className="group">
              <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-amber-100 to-orange-200 p-8 shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-105 border border-amber-300">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full -translate-y-16 translate-x-16 opacity-20"></div>
                <div className="relative z-10">
                  <div className="w-20 h-20 bg-gradient-to-br from-amber-500 to-orange-600 rounded-2xl mx-auto mb-6 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                    <MapPin className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-2xl heritage-title text-amber-800 mb-4">{t.categories.temples}</h3>
                  <p className="text-amber-700 mb-6">Discover sacred heritage sites</p>
                  <div className="flex items-center justify-center text-amber-600 font-semibold group-hover:text-amber-800 transition-colors">
                    {t.exploreNow}
                    <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            </Link>

            <Link href="/hotels" className="group">
              <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-100 to-indigo-200 p-8 shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-105 border border-blue-300">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-full -translate-y-16 translate-x-16 opacity-20"></div>
                <div className="relative z-10">
                  <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl mx-auto mb-6 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                    <Users className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-2xl heritage-title text-blue-800 mb-4">{t.categories.hotels}</h3>
                  <p className="text-blue-700 mb-6">Experience traditional hospitality</p>
                  <div className="flex items-center justify-center text-blue-600 font-semibold group-hover:text-blue-800 transition-colors">
                    {t.exploreNow}
                    <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            </Link>

            <Link href="/events" className="group">
              <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-green-100 to-emerald-200 p-8 shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-105 border border-green-300">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full -translate-y-16 translate-x-16 opacity-20"></div>
                <div className="relative z-10">
                  <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl mx-auto mb-6 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                    <Calendar className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-2xl heritage-title text-green-800 mb-4">{t.categories.events}</h3>
                  <p className="text-green-700 mb-6">Celebrate cultural festivals</p>
                  <div className="flex items-center justify-center text-green-600 font-semibold group-hover:text-green-800 transition-colors">
                    {t.exploreNow}
                    <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Enhanced Featured Sites */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <Badge className="bg-gradient-to-r from-amber-500 to-orange-600 text-white px-6 py-2 text-lg font-semibold mb-6">
              <Award className="w-5 h-5 mr-2" />
              Featured
            </Badge>
            <h3 className="text-4xl md:text-5xl heritage-title text-gray-900 mb-6">{t.featuredTitle}</h3>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Handpicked cultural gems that showcase the authentic spirit of our twin cities
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredSites.map((site) => (
              <Card
                key={site.id}
                className="group overflow-hidden hover:shadow-2xl transition-all duration-500 hover:scale-105 border-0 bg-white/80 backdrop-blur-md"
              >
                <div className="relative overflow-hidden">
                  <Image
                    src={site.image || "/placeholder.svg"}
                    alt={site.name[language]}
                    width={400}
                    height={300}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
                  <Badge className="absolute top-4 left-4 bg-gradient-to-r from-amber-500 to-orange-600 text-white">
                    {site.era}
                  </Badge>
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md rounded-full p-2 group-hover:scale-110 transition-transform duration-300">
                    <Heart className="w-5 h-5 text-red-500" />
                  </div>
                  <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-md rounded-full px-3 py-1 flex items-center">
                    <Star className="w-4 h-4 text-yellow-500 fill-current mr-1" />
                    <span className="text-sm font-semibold text-gray-800">{site.rating}</span>
                  </div>
                </div>

                <CardContent className="p-6">
                  <h4 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-amber-700 transition-colors">
                    {site.name[language]}
                  </h4>
                  <p className="text-gray-600 mb-2 flex items-center">
                    <MapPin className="w-4 h-4 mr-2 text-amber-600" />
                    {site.location[language]}
                  </p>
                  <p className="text-gray-700 mb-6 line-clamp-2">{site.description[language]}</p>

                  <div className="flex gap-3">
                    <Button className="flex-1 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white transition-all duration-300 hover:scale-105">
                      {t.learnMore}
                    </Button>
                    <Button
                      variant="outline"
                      className="border-amber-300 text-amber-700 hover:bg-amber-50 transition-all duration-300 hover:scale-105 bg-transparent"
                    >
                      <MapPin className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Upcoming Events */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-orange-50 to-red-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <Badge className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-6 py-2 text-lg font-semibold mb-6">
              <Calendar className="w-5 h-5 mr-2" />
              Upcoming
            </Badge>
            <h3 className="text-4xl md:text-5xl heritage-title text-gray-900 mb-6">{t.upcomingEvents}</h3>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Join us in celebrating the vibrant cultural traditions of our region
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {upcomingEvents.map((event) => (
              <Card
                key={event.id}
                className="group overflow-hidden hover:shadow-2xl transition-all duration-500 hover:scale-105 border-0 bg-white/80 backdrop-blur-md"
              >
                <div className="md:flex">
                  <div className="md:w-2/5 relative overflow-hidden">
                    <Image
                      src={event.image || "/placeholder.svg"}
                      alt={event.name[language]}
                      width={300}
                      height={200}
                      className="w-full h-48 md:h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-black/30 to-transparent"></div>
                  </div>
                  <div className="md:w-3/5 p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <h4 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-green-700 transition-colors">
                          {event.name[language]}
                        </h4>
                        <p className="text-gray-600 flex items-center mb-2">
                          <Calendar className="w-4 h-4 mr-2 text-green-600" />
                          {new Date(event.date).toLocaleDateString(language === "kn" ? "kn-IN" : "en-IN")}
                        </p>
                        <p className="text-gray-600 flex items-center">
                          <MapPin className="w-4 h-4 mr-2 text-green-600" />
                          {event.location[language]}
                        </p>
                      </div>
                      <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                        <Calendar className="w-8 h-8 text-white" />
                      </div>
                    </div>
                    <p className="text-gray-700 mb-6 line-clamp-2">{event.description[language]}</p>
                    <Button className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white transition-all duration-300 hover:scale-105">
                      {t.learnMore}
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Footer */}
      <footer className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            <div className="md:col-span-2">
              <div className="flex items-center space-x-4 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-orange-600 rounded-2xl flex items-center justify-center shadow-lg">
                  <Globe className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h5 className="text-2xl heritage-title">{t.title}</h5>
                  <p className="text-gray-400">{t.culturalHeritage}</p>
                </div>
              </div>
              <p className="text-gray-300 mb-6 max-w-md">{t.subtitle}</p>
              <div className="flex space-x-4">
                <Button
                  variant="outline"
                  className="border-gray-600 text-gray-300 hover:text-white hover:border-white bg-transparent"
                >
                  Facebook
                </Button>
                <Button
                  variant="outline"
                  className="border-gray-600 text-gray-300 hover:text-white hover:border-white bg-transparent"
                >
                  Instagram
                </Button>
                <Button
                  variant="outline"
                  className="border-gray-600 text-gray-300 hover:text-white hover:border-white bg-transparent"
                >
                  Twitter
                </Button>
              </div>
            </div>

            <div>
              <h6 className="font-semibold mb-6 text-lg">Quick Links</h6>
              <ul className="space-y-3">
                <li>
                  <Link href="/temples" className="text-gray-400 hover:text-white transition-colors">
                    {t.categories.temples}
                  </Link>
                </li>
                <li>
                  <Link href="/hotels" className="text-gray-400 hover:text-white transition-colors">
                    {t.categories.hotels}
                  </Link>
                </li>
                <li>
                  <Link href="/events" className="text-gray-400 hover:text-white transition-colors">
                    {t.categories.events}
                  </Link>
                </li>
                <li>
                  <Link href="/map" className="text-gray-400 hover:text-white transition-colors">
                    Interactive Map
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h6 className="font-semibold mb-6 text-lg">Support</h6>
              <ul className="space-y-3">
                <li>
                  <Link href="/contact" className="text-gray-400 hover:text-white transition-colors">
                    Contact Us
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="text-gray-400 hover:text-white transition-colors">
                    About
                  </Link>
                </li>
                <li>
                  <Link href="/privacy" className="text-gray-400 hover:text-white transition-colors">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="text-gray-400 hover:text-white transition-colors">
                    Terms of Service
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-700 pt-8 text-center">
            <p className="text-gray-400">&copy; 2024 Hubballi-Dharwad Cultural Guide. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
