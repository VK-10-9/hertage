"use client"

import { useState } from "react"
import { MapPin, Star, Users, Globe, Search, Filter } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

const translations = {
  en: {
    title: "Heritage Hotels",
    subtitle: "Experience authentic North Karnataka hospitality",
    searchPlaceholder: "Search hotels...",
    filterByType: "Filter by Type",
    allTypes: "All Types",
    bookNow: "Book Now",
    viewDetails: "View Details",
    pricePerNight: "per night",
    amenities: "Amenities",
    language: "ಕನ್ನಡ",
    backToHome: "← Back to Home",
  },
  kn: {
    title: "ಪರಂಪರೆ ಹೋಟೆಲ್‌ಗಳು",
    subtitle: "ಅಸಲಿ ಉತ್ತರ ಕರ್ನಾಟಕ ಆತಿಥ್ಯವನ್ನು ಅನುಭವಿಸಿ",
    searchPlaceholder: "ಹೋಟೆಲ್‌ಗಳನ್ನು ಹುಡುಕಿ...",
    filterByType: "ಪ್ರಕಾರದ ಮೂಲಕ ಫಿಲ್ಟರ್ ಮಾಡಿ",
    allTypes: "ಎಲ್ಲಾ ಪ್ರಕಾರಗಳು",
    bookNow: "ಈಗ ಬುಕ್ ಮಾಡಿ",
    viewDetails: "ವಿವರಗಳನ್ನು ನೋಡಿ",
    pricePerNight: "ಪ್ರತಿ ರಾತ್ರಿ",
    amenities: "ಸೌಕರ್ಯಗಳು",
    language: "English",
    backToHome: "← ಮುಖ್ಯ ಪುಟಕ್ಕೆ ಹಿಂತಿರುಗಿ",
  },
}

const hotels = [
  {
    id: 1,
    name: { en: "Hotel Naveen", kn: "ಹೋಟೆಲ್ ನವೀನ್" },
    location: { en: "Dharwad", kn: "ಧಾರವಾಡ" },
    description: {
      en: "Heritage hotel famous for authentic North Karnataka cuisine and traditional hospitality",
      kn: "ಅಸಲಿ ಉತ್ತರ ಕರ್ನಾಟಕ ಪಾಕಪದ್ಧತಿ ಮತ್ತು ಸಾಂಪ್ರದಾಯಿಕ ಆತಿಥ್ಯಕ್ಕೆ ಪ್ರಸಿದ್ಧವಾದ ಪರಂಪರೆ ಹೋಟೆಲ್",
    },
    type: "Heritage",
    price: { en: "₹2,500", kn: "₹೨,೫೦೦" },
    rating: 4.6,
    image: "/placeholder.svg?height=250&width=400",
    amenities: {
      en: ["Traditional Cuisine", "AC Rooms", "Parking", "WiFi"],
      kn: ["ಸಾಂಪ್ರದಾಯಿಕ ಪಾಕಪದ್ಧತಿ", "ಎಸಿ ಕೊಠಡಿಗಳು", "ಪಾರ್ಕಿಂಗ್", "ವೈಫೈ"],
    },
    specialties: {
      en: ["Jolada Rotti", "Ennegai", "Traditional Sweets"],
      kn: ["ಜೋಳದ ರೊಟ್ಟಿ", "ಎಣ್ಣೆಗಾಯಿ", "ಸಾಂಪ್ರದಾಯಿಕ ಸಿಹಿತಿಂಡಿಗಳು"],
    },
  },
  {
    id: 2,
    name: { en: "Kamat Hotel", kn: "ಕಾಮತ್ ಹೋಟೆಲ್" },
    location: { en: "Hubballi", kn: "ಹುಬ್ಬಳ್ಳಿ" },
    description: {
      en: "Family-run hotel serving authentic vegetarian meals for over 50 years",
      kn: "೫೦ ವರ್ಷಗಳಿಂದ ಅಸಲಿ ಸಸ್ಯಾಹಾರಿ ಊಟವನ್ನು ಬಡಿಸುತ್ತಿರುವ ಕುಟುಂಬ ನಡೆಸುವ ಹೋಟೆಲ್",
    },
    type: "Traditional",
    price: { en: "₹1,800", kn: "₹೧,೮೦೦" },
    rating: 4.4,
    image: "/placeholder.svg?height=250&width=400",
    amenities: {
      en: ["Vegetarian Only", "Family Rooms", "Traditional Decor", "Local Guides"],
      kn: ["ಸಸ್ಯಾಹಾರಿ ಮಾತ್ರ", "ಕುಟುಂಬ ಕೊಠಡಿಗಳು", "ಸಾಂಪ್ರದಾಯಿಕ ಅಲಂಕಾರ", "ಸ್ಥಳೀಯ ಮಾರ್ಗದರ್ಶಕರು"],
    },
    specialties: {
      en: ["South Indian Breakfast", "Thali Meals", "Filter Coffee"],
      kn: ["ದಕ್ಷಿಣ ಭಾರತೀಯ ಉಪಾಹಾರ", "ಥಾಲಿ ಊಟ", "ಫಿಲ್ಟರ್ ಕಾಫಿ"],
    },
  },
  {
    id: 3,
    name: { en: "Sankam Residency", kn: "ಸಂಕಮ್ ರೆಸಿಡೆನ್ಸಿ" },
    location: { en: "Dharwad", kn: "ಧಾರವಾಡ" },
    description: {
      en: "Modern hotel with traditional touches, perfect for business and leisure travelers",
      kn: "ಸಾಂಪ್ರದಾಯಿಕ ಸ್ಪರ್ಶದೊಂದಿಗೆ ಆಧುನಿಕ ಹೋಟೆಲ್, ವ್ಯಾಪಾರ ಮತ್ತು ವಿನೋದ ಪ್ರಯಾಣಿಕರಿಗೆ ಸೂಕ್ತ",
    },
    type: "Modern",
    price: { en: "₹3,200", kn: "₹೩,೨೦೦" },
    rating: 4.5,
    image: "/placeholder.svg?height=250&width=400",
    amenities: {
      en: ["Conference Hall", "Gym", "Restaurant", "24/7 Service"],
      kn: ["ಸಮ್ಮೇಳನ ಸಭಾಂಗಣ", "ಜಿಮ್", "ರೆಸ್ಟೋರೆಂಟ್", "೨೪/೭ ಸೇವೆ"],
    },
    specialties: {
      en: ["Multi-cuisine", "Banquet Facilities", "Corporate Events"],
      kn: ["ಬಹು-ಪಾಕಪದ್ಧತಿ", "ಔತಣ ಸೌಲಭ್ಯಗಳು", "ಕಾರ್ಪೊರೇಟ್ ಕಾರ್ಯಕ್ರಮಗಳು"],
    },
  },
  {
    id: 4,
    name: { en: "Mayura Adilshahi", kn: "ಮಯೂರ ಆದಿಲ್‌ಶಾಹಿ" },
    location: { en: "Hubballi", kn: "ಹುಬ್ಬಳ್ಳಿ" },
    description: {
      en: "Government-run heritage hotel showcasing local architecture and culture",
      kn: "ಸ್ಥಳೀಯ ವಾಸ್ತುಶಿಲ್ಪ ಮತ್ತು ಸಂಸ್ಕೃತಿಯನ್ನು ಪ್ರದರ್ಶಿಸುವ ಸರ್ಕಾರಿ ಪರಂಪರೆ ಹೋಟೆಲ್",
    },
    type: "Government",
    price: { en: "₹2,000", kn: "₹೨,೦೦೦" },
    rating: 4.2,
    image: "/placeholder.svg?height=250&width=400",
    amenities: {
      en: ["Cultural Programs", "Garden", "Local Art", "Tourist Information"],
      kn: ["ಸಾಂಸ್ಕೃತಿಕ ಕಾರ್ಯಕ್ರಮಗಳು", "ಉದ್ಯಾನ", "ಸ್ಥಳೀಯ ಕಲೆ", "ಪ್ರವಾಸಿ ಮಾಹಿತಿ"],
    },
    specialties: {
      en: ["Cultural Shows", "Local Handicrafts", "Heritage Tours"],
      kn: ["ಸಾಂಸ್ಕೃತಿಕ ಪ್ರದರ್ಶನಗಳು", "ಸ್ಥಳೀಯ ಕರಕುಶಲ", "ಪರಂಪರೆ ಪ್ರವಾಸಗಳು"],
    },
  },
]

export default function HotelsPage() {
  const [language, setLanguage] = useState<"en" | "kn">("en")
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedType, setSelectedType] = useState("all")

  const t = translations[language]

  const toggleLanguage = () => {
    setLanguage(language === "en" ? "kn" : "en")
  }

  const filteredHotels = hotels.filter((hotel) => {
    const matchesSearch =
      hotel.name[language].toLowerCase().includes(searchQuery.toLowerCase()) ||
      hotel.location[language].toLowerCase().includes(searchQuery.toLowerCase())
    const matchesType = selectedType === "all" || hotel.type === selectedType
    return matchesSearch && matchesType
  })

  const types = [...new Set(hotels.map((hotel) => hotel.type))]

  return (
    <div className="min-h-screen bg-[url('/bg-texture.svg')] bg-cover bg-center">
      {/* Header */}
      <header className="bg-white/90 backdrop-blur-md shadow-sm border-b border-amber-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <Link href="/" className="text-amber-600 hover:text-amber-700 font-medium">
                {t.backToHome}
              </Link>
              <div className="w-8 h-8 bg-gradient-to-br from-amber-500 to-orange-600 rounded-lg flex items-center justify-center">
                <Users className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-xl font-bold text-gray-900">{t.title}</h1>
            </div>
            <Button
              variant="outline"
              onClick={toggleLanguage}
              className="border-amber-200 hover:bg-amber-50 bg-transparent"
            >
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
                className="pl-12 pr-4 py-3 border-2 border-amber-200 focus:border-amber-400 rounded-lg"
              />
            </div>
            <Select value={selectedType} onValueChange={setSelectedType}>
              <SelectTrigger className="w-full md:w-48 border-2 border-amber-200 focus:border-amber-400">
                <Filter className="w-4 h-4 mr-2" />
                <SelectValue placeholder={t.filterByType} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t.allTypes}</SelectItem>
                {types.map((type) => (
                  <SelectItem key={type} value={type}>
                    {type}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </section>

      {/* Hotels Grid */}
      <section className="py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {filteredHotels.map((hotel) => (
              <Card
                key={hotel.id}
                className="overflow-hidden hover:shadow-xl transition-shadow border-2 border-amber-100 bg-white/80 backdrop-blur-sm"
              >
                <div className="md:flex">
                  <div className="md:w-2/5">
                    <Image
                      src={hotel.image || "/placeholder.svg"}
                      alt={hotel.name[language]}
                      width={400}
                      height={250}
                      className="w-full h-64 md:h-full object-cover"
                    />
                  </div>
                  <div className="md:w-3/5 p-6">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-2">{hotel.name[language]}</h3>
                        <p className="text-gray-600 flex items-center mb-2">
                          <MapPin className="w-4 h-4 mr-2" />
                          {hotel.location[language]}
                        </p>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center bg-yellow-50 px-2 py-1 rounded-lg mb-2">
                          <Star className="w-4 h-4 text-yellow-500 fill-current mr-1" />
                          <span className="text-sm font-semibold text-yellow-700">{hotel.rating}</span>
                        </div>
                        <div className="text-2xl font-bold text-orange-600">
                          {hotel.price[language]}
                          <div className="text-sm text-gray-500 font-normal">{t.pricePerNight}</div>
                        </div>
                      </div>
                    </div>

                    <Badge variant="secondary" className="bg-amber-100 text-amber-800 mb-4">
                      {hotel.type}
                    </Badge>

                    <p className="text-gray-700 mb-4 line-clamp-2">{hotel.description[language]}</p>

                    <div className="mb-4">
                      <h4 className="font-semibold text-gray-900 mb-2">{t.amenities}:</h4>
                      <div className="flex flex-wrap gap-2">
                        {hotel.amenities[language].map((amenity, index) => (
                          <Badge key={index} variant="outline" className="text-xs border-amber-200 text-amber-700">
                            {amenity}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="mb-4">
                      <div className="flex flex-wrap gap-2">
                        {hotel.specialties[language].slice(0, 3).map((specialty, index) => (
                          <Badge
                            key={index}
                            variant="outline"
                            className="text-xs border-green-200 text-green-700 bg-green-50"
                          >
                            {specialty}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <Button size="sm" className="bg-amber-500 hover:bg-amber-600 flex-1">
                        {t.bookNow}
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        className="border-amber-200 hover:bg-amber-50 flex-1 bg-transparent"
                      >
                        {t.viewDetails}
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {filteredHotels.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No hotels found matching your search criteria.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
