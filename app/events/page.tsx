"use client"

import { useState } from "react"
import { Calendar, MapPin, Clock, Globe, Search, Filter } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

const translations = {
  en: {
    title: "Cultural Events",
    subtitle: "Celebrate the vibrant festivals and cultural programs",
    searchPlaceholder: "Search events...",
    filterByType: "Filter by Type",
    allTypes: "All Types",
    addToCalendar: "Add to Calendar",
    getDirections: "Get Directions",
    eventDetails: "Event Details",
    language: "ಕನ್ನಡ",
    backToHome: "← Back to Home",
    upcoming: "Upcoming",
    ongoing: "Ongoing",
    past: "Past",
  },
  kn: {
    title: "ಸಾಂಸ್ಕೃತಿಕ ಕಾರ್ಯಕ್ರಮಗಳು",
    subtitle: "ರೋಮಾಂಚಕ ಹಬ್ಬಗಳು ಮತ್ತು ಸಾಂಸ್ಕೃತಿಕ ಕಾರ್ಯಕ್ರಮಗಳನ್ನು ಆಚರಿಸಿ",
    searchPlaceholder: "ಕಾರ್ಯಕ್ರಮಗಳನ್ನು ಹುಡುಕಿ...",
    filterByType: "ಪ್ರಕಾರದ ಮೂಲಕ ಫಿಲ್ಟರ್ ಮಾಡಿ",
    allTypes: "ಎಲ್ಲಾ ಪ್ರಕಾರಗಳು",
    addToCalendar: "ಕ್ಯಾಲೆಂಡರ್‌ಗೆ ಸೇರಿಸಿ",
    getDirections: "ದಿಕ್ಕುಗಳನ್ನು ಪಡೆಯಿರಿ",
    eventDetails: "ಕಾರ್ಯಕ್ರಮದ ವಿವರಗಳು",
    language: "English",
    backToHome: "← ಮುಖ್ಯ ಪುಟಕ್ಕೆ ಹಿಂತಿರುಗಿ",
    upcoming: "ಮುಂಬರುವ",
    ongoing: "ನಡೆಯುತ್ತಿರುವ",
    past: "ಕಳೆದ",
  },
}

const events = [
  {
    id: 1,
    name: { en: "Chabbi Ganeshotsava", kn: "ಚಬ್ಬಿ ಗಣೇಶೋತ್ಸವ" },
    location: { en: "Hubballi", kn: "ಹುಬ್ಬಳ್ಳಿ" },
    description: {
      en: "Community-driven Ganesh festival celebration with traditional processions and cultural programs",
      kn: "ಸಾಂಪ್ರದಾಯಿಕ ಮೆರವಣಿಗೆ ಮತ್ತು ಸಾಂಸ್ಕೃತಿಕ ಕಾರ್ಯಕ್ರಮಗಳೊಂದಿಗೆ ಸಮುದಾಯ ಚಾಲಿತ ಗಣೇಶ ಹಬ್ಬದ ಆಚರಣೆ",
    },
    type: "Festival",
    date: "2024-08-15",
    endDate: "2024-08-25",
    time: { en: "6:00 AM - 10:00 PM", kn: "ಬೆಳಿಗ್ಗೆ 6:00 - ರಾತ್ರಿ 10:00" },
    image: "/placeholder.svg?height=250&width=400",
    status: "upcoming",
    highlights: {
      en: ["Traditional Procession", "Cultural Programs", "Community Feast", "Art Exhibitions"],
      kn: ["ಸಾಂಪ್ರದಾಯಿಕ ಮೆರವಣಿಗೆ", "ಸಾಂಸ್ಕೃತಿಕ ಕಾರ್ಯಕ್ರಮಗಳು", "ಸಮುದಾಯ ಔತಣ", "ಕಲಾ ಪ್ರದರ್ಶನಗಳು"],
    },
  },
  {
    id: 2,
    name: { en: "Dharwad Utsav", kn: "ಧಾರವಾಡ ಉತ್ಸವ" },
    location: { en: "Dharwad", kn: "ಧಾರವಾಡ" },
    description: {
      en: "Annual cultural festival showcasing local arts, music, dance, and traditional crafts",
      kn: "ಸ್ಥಳೀಯ ಕಲೆಗಳು, ಸಂಗೀತ, ನೃತ್ಯ ಮತ್ತು ಸಾಂಪ್ರದಾಯಿಕ ಕರಕುಶಲವನ್ನು ಪ್ರದರ್ಶಿಸುವ ವಾರ್ಷಿಕ ಸಾಂಸ್ಕೃತಿಕ ಉತ್ಸವ",
    },
    type: "Cultural Festival",
    date: "2024-09-10",
    endDate: "2024-09-15",
    time: { en: "5:00 PM - 11:00 PM", kn: "ಸಂಜೆ 5:00 - ರಾತ್ರಿ 11:00" },
    image: "/placeholder.svg?height=250&width=400",
    status: "upcoming",
    highlights: {
      en: ["Classical Music", "Folk Dance", "Handicraft Fair", "Food Festival"],
      kn: ["ಶಾಸ್ತ್ರೀಯ ಸಂಗೀತ", "ಜಾನಪದ ನೃತ್ಯ", "ಕರಕುಶಲ ಮೇಳ", "ಆಹಾರ ಉತ್ಸವ"],
    },
  },
  {
    id: 3,
    name: { en: "Karaga Festival", kn: "ಕರಗ ಹಬ್ಬ" },
    location: { en: "Hubballi", kn: "ಹುಬ್ಬಳ್ಳಿ" },
    description: {
      en: "Traditional festival celebrating the divine feminine with colorful processions and rituals",
      kn: "ವರ್ಣರಂಜಿತ ಮೆರವಣಿಗೆ ಮತ್ತು ಆಚಾರಗಳೊಂದಿಗೆ ದೈವಿಕ ಸ್ತ್ರೀತ್ವವನ್ನು ಆಚರಿಸುವ ಸಾಂಪ್ರದಾಯಿಕ ಹಬ್ಬ",
    },
    type: "Religious Festival",
    date: "2024-07-20",
    endDate: "2024-07-22",
    time: { en: "7:00 PM - 12:00 AM", kn: "ಸಂಜೆ 7:00 - ಮಧ್ಯರಾತ್ರಿ 12:00" },
    image: "/placeholder.svg?height=250&width=400",
    status: "past",
    highlights: {
      en: ["Fire Walking", "Traditional Costumes", "Devotional Songs", "Community Participation"],
      kn: ["ಅಗ್ನಿ ನಡಿಗೆ", "ಸಾಂಪ್ರದಾಯಿಕ ವೇಷಭೂಷಣ", "ಭಕ್ತಿ ಗೀತೆಗಳು", "ಸಮುದಾಯ ಭಾಗವಹಿಸುವಿಕೆ"],
    },
  },
  {
    id: 4,
    name: { en: "Hindustani Music Festival", kn: "ಹಿಂದುಸ್ತಾನಿ ಸಂಗೀತ ಉತ್ಸವ" },
    location: { en: "Dharwad", kn: "ಧಾರವಾಡ" },
    description: {
      en: "Classical music festival featuring renowned artists from across India",
      kn: "ಭಾರತದಾದ್ಯಂತದ ಪ್ರಸಿದ್ಧ ಕಲಾವಿದರನ್ನು ಒಳಗೊಂಡ ಶಾಸ್ತ್ರೀಯ ಸಂಗೀತ ಉತ್ಸವ",
    },
    type: "Music Festival",
    date: "2024-12-01",
    endDate: "2024-12-03",
    time: { en: "6:00 PM - 10:00 PM", kn: "ಸಂಜೆ 6:00 - ರಾತ್ರಿ 10:00" },
    image: "/placeholder.svg?height=250&width=400",
    status: "upcoming",
    highlights: {
      en: ["Renowned Artists", "Classical Ragas", "Tabla Performances", "Music Workshops"],
      kn: ["ಪ್ರಸಿದ್ಧ ಕಲಾವಿದರು", "ಶಾಸ್ತ್ರೀಯ ರಾಗಗಳು", "ತಬಲಾ ಪ್ರದರ್ಶನಗಳು", "ಸಂಗೀತ ಕಾರ್ಯಾಗಾರಗಳು"],
    },
  },
]

export default function EventsPage() {
  const [language, setLanguage] = useState<"en" | "kn">("en")
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedType, setSelectedType] = useState("all")
  const [selectedStatus, setSelectedStatus] = useState("all")

  const t = translations[language]

  const toggleLanguage = () => {
    setLanguage(language === "en" ? "kn" : "en")
  }

  const filteredEvents = events.filter((event) => {
    const matchesSearch =
      event.name[language].toLowerCase().includes(searchQuery.toLowerCase()) ||
      event.location[language].toLowerCase().includes(searchQuery.toLowerCase())
    const matchesType = selectedType === "all" || event.type === selectedType
    const matchesStatus = selectedStatus === "all" || event.status === selectedStatus
    return matchesSearch && matchesType && matchesStatus
  })

  const types = [...new Set(events.map((event) => event.type))]
  const statuses = [...new Set(events.map((event) => event.status))]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "upcoming":
        return "bg-blue-100 text-blue-800"
      case "ongoing":
        return "bg-green-100 text-green-800"
      case "past":
        return "bg-gray-100 text-gray-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString(language === "kn" ? "kn-IN" : "en-IN", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }

  return (
    <div className="min-h-screen bg-orange-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b-2 border-orange-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <Link href="/" className="text-orange-600 hover:text-orange-700 font-medium">
                {t.backToHome}
              </Link>
              <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-red-600 rounded-lg flex items-center justify-center">
                <Calendar className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-xl font-bold text-gray-900">{t.title}</h1>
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
      </header>

      {/* Hero Section */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">{t.title}</h2>
          <p className="text-xl text-gray-600 mb-8">{t.subtitle}</p>

          {/* Search and Filters */}
          <div className="flex flex-col md:flex-row gap-4 max-w-3xl mx-auto">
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
            <Select value={selectedType} onValueChange={setSelectedType}>
              <SelectTrigger className="w-full md:w-48 border-2 border-orange-200 focus:border-orange-400">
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
            <Select value={selectedStatus} onValueChange={setSelectedStatus}>
              <SelectTrigger className="w-full md:w-40 border-2 border-orange-200 focus:border-orange-400">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                {statuses.map((status) => (
                  <SelectItem key={status} value={status}>
                    {t[status as keyof typeof t] || status}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </section>

      {/* Events Grid */}
      <section className="py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {filteredEvents.map((event) => (
              <Card
                key={event.id}
                className="overflow-hidden hover:shadow-xl transition-shadow border-2 border-orange-100 bg-white"
              >
                <div className="md:flex">
                  <div className="md:w-2/5">
                    <Image
                      src={event.image || "/placeholder.svg"}
                      alt={event.name[language]}
                      width={400}
                      height={250}
                      className="w-full h-64 md:h-full object-cover"
                    />
                  </div>
                  <div className="md:w-3/5 p-6">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <h3 className="text-2xl font-bold text-gray-900 mb-2">{event.name[language]}</h3>
                        <p className="text-gray-600 flex items-center mb-2">
                          <MapPin className="w-4 h-4 mr-2" />
                          {event.location[language]}
                        </p>
                      </div>
                      <Badge className={getStatusColor(event.status)}>
                        {t[event.status as keyof typeof t] || event.status}
                      </Badge>
                    </div>

                    <div className="flex items-center gap-4 mb-4">
                      <Badge variant="secondary" className="bg-orange-100 text-orange-800">
                        {event.type}
                      </Badge>
                    </div>

                    <div className="space-y-2 mb-4">
                      <p className="text-gray-600 flex items-center">
                        <Calendar className="w-4 h-4 mr-2" />
                        {formatDate(event.date)}
                        {event.endDate && event.endDate !== event.date && <span> - {formatDate(event.endDate)}</span>}
                      </p>
                      <p className="text-gray-600 flex items-center">
                        <Clock className="w-4 h-4 mr-2" />
                        {event.time[language]}
                      </p>
                    </div>

                    <p className="text-gray-700 mb-4 line-clamp-2">{event.description[language]}</p>

                    <div className="mb-4">
                      <div className="flex flex-wrap gap-2">
                        {event.highlights[language].slice(0, 3).map((highlight, index) => (
                          <Badge
                            key={index}
                            variant="outline"
                            className="text-xs border-purple-200 text-purple-700 bg-purple-50"
                          >
                            {highlight}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <Button size="sm" className="bg-orange-500 hover:bg-orange-600 flex-1">
                        {t.eventDetails}
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        className="border-orange-200 hover:bg-orange-50 bg-transparent"
                      >
                        {t.addToCalendar}
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {filteredEvents.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No events found matching your search criteria.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
