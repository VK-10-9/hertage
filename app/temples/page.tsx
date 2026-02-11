"use client"

import { useState } from "react"
import { MapPin, Clock, Star, Filter, Search, Globe } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

const translations = {
  en: {
    title: "Sacred Temples",
    subtitle: "Explore the spiritual heritage of Hubballi-Dharwad",
    searchPlaceholder: "Search temples...",
    filterByEra: "Filter by Era",
    allEras: "All Eras",
    getDirections: "Get Directions",
    learnMore: "Learn More",
    openingHours: "Opening Hours",
    language: "ಕನ್ನಡ",
    backToHome: "← Back to Home",
  },
  kn: {
    title: "ಪವಿತ್ರ ದೇವಾಲಯಗಳು",
    subtitle: "ಹುಬ್ಬಳ್ಳಿ-ಧಾರವಾಡದ ಆಧ್ಯಾತ್ಮಿಕ ಪರಂಪರೆಯನ್ನು ಅನ್ವೇಷಿಸಿ",
    searchPlaceholder: "ದೇವಾಲಯಗಳನ್ನು ಹುಡುಕಿ...",
    filterByEra: "ಯುಗದ ಮೂಲಕ ಫಿಲ್ಟರ್ ಮಾಡಿ",
    allEras: "ಎಲ್ಲಾ ಯುಗಗಳು",
    getDirections: "ದಿಕ್ಕುಗಳನ್ನು ಪಡೆಯಿರಿ",
    learnMore: "ಇನ್ನಷ್ಟು ತಿಳಿಯಿರಿ",
    openingHours: "ತೆರೆಯುವ ಸಮಯ",
    language: "English",
    backToHome: "← ಮುಖ್ಯ ಪುಟಕ್ಕೆ ಹಿಂತಿರುಗಿ",
  },
}

const temples = [
  {
    id: 1,
    name: { en: "Chandramouleshwar Temple", kn: "ಚಂದ್ರಮೌಳೇಶ್ವರ ದೇವಾಲಯ" },
    location: { en: "Unkal, Hubballi", kn: "ಉಂಕಲ್, ಹುಬ್ಬಳ್ಳಿ" },
    description: {
      en: "Ancient temple with rare four-faced Lingam, situated on the banks of Unkal Lake",
      kn: "ಉಂಕಲ್ ಸರೋವರದ ದಡದಲ್ಲಿರುವ ಅಪರೂಪದ ಚತುರ್ಮುಖ ಲಿಂಗವಿರುವ ಪ್ರಾಚೀನ ದೇವಾಲಯ",
    },
    era: "12th Century",
    deity: { en: "Lord Shiva", kn: "ಶಿವ" },
    timings: { en: "6:00 AM - 8:00 PM", kn: "ಬೆಳಿಗ್ಗೆ 6:00 - ಸಂಜೆ 8:00" },
    image: "/placeholder.svg?height=250&width=400",
    rating: 4.8,
    specialFeatures: {
      en: ["Four-faced Lingam", "Lake view", "Ancient architecture"],
      kn: ["ಚತುರ್ಮುಖ ಲಿಂಗ", "ಸರೋವರ ದೃಶ್ಯ", "ಪ್ರಾಚೀನ ವಾಸ್ತುಶಿಲ್ಪ"],
    },
  },
  {
    id: 2,
    name: { en: "Siddharoodha Math", kn: "ಸಿದ್ಧರೂಢ ಮಠ" },
    location: { en: "Dharwad", kn: "ಧಾರವಾಡ" },
    description: {
      en: "Sacred pilgrimage site and spiritual center dedicated to Saint Siddharoodha",
      kn: "ಸಂತ ಸಿದ್ಧರೂಢರಿಗೆ ಸಮರ್ಪಿತ ಪವಿತ್ರ ತೀರ್ಥಕ್ಷೇತ್ರ ಮತ್ತು ಆಧ್ಯಾತ್ಮಿಕ ಕೇಂದ್ರ",
    },
    era: "Modern",
    deity: { en: "Saint Siddharoodha", kn: "ಸಂತ ಸಿದ್ಧರೂಢ" },
    timings: { en: "5:00 AM - 9:00 PM", kn: "ಬೆಳಿಗ್ಗೆ 5:00 - ರಾತ್ರಿ 9:00" },
    image: "/placeholder.svg?height=250&width=400",
    rating: 4.9,
    specialFeatures: {
      en: ["Spiritual center", "Daily prayers", "Community kitchen"],
      kn: ["ಆಧ್ಯಾತ್ಮಿಕ ಕೇಂದ್ರ", "ದೈನಂದಿನ ಪೂಜೆ", "ಸಮುದಾಯ ಅಡುಗೆ"],
    },
  },
  {
    id: 3,
    name: { en: "Banashankari Temple", kn: "ಬನಶಂಕರಿ ದೇವಾಲಯ" },
    location: { en: "Dharwad", kn: "ಧಾರವಾಡ" },
    description: {
      en: "Ancient temple dedicated to Goddess Banashankari, patron deity of the region",
      kn: "ಪ್ರದೇಶದ ಕುಲದೇವತೆ ಬನಶಂಕರಿ ದೇವಿಗೆ ಸಮರ್ಪಿತ ಪ್ರಾಚೀನ ದೇವಾಲಯ",
    },
    era: "14th Century",
    deity: { en: "Goddess Banashankari", kn: "ಬನಶಂಕರಿ ದೇವಿ" },
    timings: { en: "6:00 AM - 12:00 PM, 4:00 PM - 8:00 PM", kn: "ಬೆಳಿಗ್ಗೆ 6:00 - 12:00, ಮಧ್ಯಾಹ್ನ 4:00 - ಸಂಜೆ 8:00" },
    image: "/placeholder.svg?height=250&width=400",
    rating: 4.7,
    specialFeatures: {
      en: ["Goddess temple", "Traditional festivals", "Historical significance"],
      kn: ["ದೇವಿ ದೇವಾಲಯ", "ಸಾಂಪ್ರದಾಯಿಕ ಹಬ್ಬಗಳು", "ಐತಿಹಾಸಿಕ ಮಹತ್ವ"],
    },
  },
  {
    id: 4,
    name: { en: "Murugha Math", kn: "ಮುರುಗ ಮಠ" },
    location: { en: "Dharwad", kn: "ಧಾರವಾಡ" },
    description: {
      en: "Important Lingayat religious center with rich spiritual heritage",
      kn: "ಶ್ರೀಮಂತ ಆಧ್ಯಾತ್ಮಿಕ ಪರಂಪರೆಯೊಂದಿಗೆ ಪ್ರಮುಖ ಲಿಂಗಾಯತ ಧರ್ಮ ಕೇಂದ್ರ",
    },
    era: "16th Century",
    deity: { en: "Lord Shiva", kn: "ಶಿವ" },
    timings: { en: "5:30 AM - 8:30 PM", kn: "ಬೆಳಿಗ್ಗೆ 5:30 - ಸಂಜೆ 8:30" },
    image: "/placeholder.svg?height=250&width=400",
    rating: 4.6,
    specialFeatures: {
      en: ["Lingayat tradition", "Educational center", "Cultural programs"],
      kn: ["ಲಿಂಗಾಯತ ಸಂಪ್ರದಾಯ", "ಶಿಕ್ಷಣ ಕೇಂದ್ರ", "ಸಾಂಸ್ಕೃತಿಕ ಕಾರ್ಯಕ್ರಮಗಳು"],
    },
  },
]

export default function TemplesPage() {
  const [language, setLanguage] = useState<"en" | "kn">("en")
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedEra, setSelectedEra] = useState("all")

  const t = translations[language]

  const toggleLanguage = () => {
    setLanguage(language === "en" ? "kn" : "en")
  }

  const filteredTemples = temples.filter((temple) => {
    const matchesSearch =
      temple.name[language].toLowerCase().includes(searchQuery.toLowerCase()) ||
      temple.location[language].toLowerCase().includes(searchQuery.toLowerCase())
    const matchesEra = selectedEra === "all" || temple.era === selectedEra
    return matchesSearch && matchesEra
  })

  const eras = [...new Set(temples.map((temple) => temple.era))]

  return (
    <div className="min-h-screen heritage-pattern">
      {/* Header */}
      <header className="heritage-header">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <Link href="/" className="text-orange-600 hover:text-orange-700 font-medium">
                {t.backToHome}
              </Link>
              <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-red-600 rounded-lg flex items-center justify-center">
                <Globe className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-xl font-bold text-gray-900">{t.title}</h1>
            </div>
            <Button variant="outline" onClick={toggleLanguage} className="heritage-button bg-transparent">
              <Globe className="w-4 h-4 mr-2" />
              {t.language}
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">{t.title}</h2>
          <p className="text-xl text-gray-600 mb-8">{t.subtitle}</p>

          {/* Search and Filter */}
          <div className="flex flex-col md:flex-row gap-4 max-w-2xl mx-auto">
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
            <Select value={selectedEra} onValueChange={setSelectedEra}>
              <SelectTrigger className="w-full md:w-48 border-2 border-orange-200 focus:border-orange-400">
                <Filter className="w-4 h-4 mr-2" />
                <SelectValue placeholder={t.filterByEra} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t.allEras}</SelectItem>
                {eras.map((era) => (
                  <SelectItem key={era} value={era}>
                    {era}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </section>

      {/* Temples Grid */}
      <section className="py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
            {filteredTemples.map((temple) => (
              <Card key={temple.id} className="heritage-card">
                <div className="md:flex">
                  <div className="md:w-2/5">
                    <Image
                      src={temple.image || "/placeholder.svg"}
                      alt={temple.name[language]}
                      width={400}
                      height={250}
                      className="w-full h-64 md:h-full object-cover"
                    />
                  </div>
                  <div className="md:w-3/5 p-6">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-2">{temple.name[language]}</h3>
                        <p className="text-gray-600 flex items-center mb-2">
                          <MapPin className="w-4 h-4 mr-2" />
                          {temple.location[language]}
                        </p>
                      </div>
                      <div className="flex items-center bg-yellow-50 px-2 py-1 rounded-lg">
                        <Star className="w-4 h-4 text-yellow-500 fill-current mr-1" />
                        <span className="text-sm font-semibold text-yellow-700">{temple.rating}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 mb-4">
                      <Badge variant="secondary" className="bg-orange-100 text-orange-800">
                        {temple.era}
                      </Badge>
                      <Badge variant="outline" className="border-orange-200">
                        {temple.deity[language]}
                      </Badge>
                    </div>

                    <p className="text-gray-700 mb-4 line-clamp-3">{temple.description[language]}</p>

                    <div className="mb-4">
                      <p className="text-sm text-gray-600 flex items-center">
                        <Clock className="w-4 h-4 mr-2" />
                        <span className="font-medium">{t.openingHours}:</span>
                        <span className="ml-2">{temple.timings[language]}</span>
                      </p>
                    </div>

                    <div className="mb-4">
                      <div className="flex flex-wrap gap-2">
                        {temple.specialFeatures[language].map((feature, index) => (
                          <Badge key={index} variant="outline" className="text-xs border-orange-200 text-orange-700">
                            {feature}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <Button size="sm" className="heritage-button flex-1">
                        {t.learnMore}
                      </Button>
                      <Button size="sm" variant="outline" className="heritage-button flex-1 bg-transparent">
                        {t.getDirections}
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {filteredTemples.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No temples found matching your search criteria.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
