"use client"

import { useState, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import { Search, Filter, MapPin, Users, Calendar, Star, ArrowLeft } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { FunctionalNavbar } from "@/components/functional-navbar"

interface SearchResult {
  id: string
  title: { en: string; kn: string }
  type: "temple" | "hotel" | "event"
  location: { en: string; kn: string }
  description: { en: string; kn: string }
  image: string
  rating?: number
  price?: string
  date?: string
}

const mockResults: SearchResult[] = [
  {
    id: "1",
    title: { en: "Chandramouleshwar Temple", kn: "ಚಂದ್ರಮೌಳೇಶ್ವರ ದೇವಾಲಯ" },
    type: "temple",
    location: { en: "Unkal, Hubballi", kn: "ಉಂಕಲ್, ಹುಬ್ಬಳ್ಳಿ" },
    description: { en: "Ancient temple with rare four-faced Lingam", kn: "ಅಪರೂಪದ ಚತುರ್ಮುಖ ಲಿಂಗವಿರುವ ಪ್ರಾಚೀನ ದೇವಾಲಯ" },
    image: "/placeholder.svg?height=200&width=300",
    rating: 4.8,
  },
  {
    id: "2",
    title: { en: "Hotel Naveen", kn: "ಹೋಟೆಲ್ ನವೀನ್" },
    type: "hotel",
    location: { en: "Dharwad", kn: "ಧಾರವಾಡ" },
    description: { en: "Heritage hotel with traditional cuisine", kn: "ಸಾಂಪ್ರದಾಯಿಕ ಪಾಕಪದ್ಧತಿಯ ಪರಂಪರೆ ಹೋಟೆಲ್" },
    image: "/placeholder.svg?height=200&width=300",
    rating: 4.6,
    price: "₹2,500/night",
  },
  {
    id: "3",
    title: { en: "Dharwad Utsav", kn: "ಧಾರವಾಡ ಉತ್ಸವ" },
    type: "event",
    location: { en: "Dharwad", kn: "ಧಾರವಾಡ" },
    description: { en: "Annual cultural festival", kn: "ವಾರ್ಷಿಕ ಸಾಂಸ್ಕೃತಿಕ ಉತ್ಸವ" },
    image: "/placeholder.svg?height=200&width=300",
    date: "Sep 10-15, 2024",
  },
]

export default function SearchPage() {
  const [language, setLanguage] = useState<"en" | "kn">("en")
  const [searchQuery, setSearchQuery] = useState("")
  const [results, setResults] = useState<SearchResult[]>([])
  const [filteredResults, setFilteredResults] = useState<SearchResult[]>([])
  const [selectedType, setSelectedType] = useState("all")
  const [sortBy, setSortBy] = useState("relevance")
  const [isLoading, setIsLoading] = useState(false)

  const searchParams = useSearchParams()
  const query = searchParams.get("q") || ""

  useEffect(() => {
    if (query) {
      setSearchQuery(query)
      performSearch(query)
    }
  }, [query])

  useEffect(() => {
    filterAndSortResults()
  }, [results, selectedType, sortBy, language])

  const performSearch = async (searchTerm: string) => {
    setIsLoading(true)
    // Simulate API call
    setTimeout(() => {
      const filtered = mockResults.filter(
        (item) =>
          item.title[language].toLowerCase().includes(searchTerm.toLowerCase()) ||
          item.location[language].toLowerCase().includes(searchTerm.toLowerCase()) ||
          item.description[language].toLowerCase().includes(searchTerm.toLowerCase()),
      )
      setResults(filtered)
      setIsLoading(false)
    }, 500)
  }

  const filterAndSortResults = () => {
    let filtered = results

    // Filter by type
    if (selectedType !== "all") {
      filtered = filtered.filter((result) => result.type === selectedType)
    }

    // Sort results
    switch (sortBy) {
      case "rating":
        filtered = filtered.sort((a, b) => (b.rating || 0) - (a.rating || 0))
        break
      case "name":
        filtered = filtered.sort((a, b) => a.title[language].localeCompare(b.title[language]))
        break
      default: // relevance
        break
    }

    setFilteredResults(filtered)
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

  const getTypeColor = (type: string) => {
    switch (type) {
      case "temple":
        return "bg-orange-100 text-orange-800"
      case "hotel":
        return "bg-blue-100 text-blue-800"
      case "event":
        return "bg-green-100 text-green-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <FunctionalNavbar language={language} onLanguageToggle={() => setLanguage(language === "en" ? "kn" : "en")} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <Link href="/" className="inline-flex items-center text-amber-600 hover:text-amber-700 mb-4">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Link>

          <h1 className="text-3xl font-bold text-gray-900 mb-2">Search Results {query && `for "${query}"`}</h1>
          <p className="text-gray-600">{isLoading ? "Searching..." : `Found ${filteredResults.length} results`}</p>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search Input */}
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  type="text"
                  placeholder="Search temples, hotels, events..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && performSearch(searchQuery)}
                  className="pl-12 pr-4 py-3 border-2 border-gray-200 focus:border-amber-400 rounded-lg"
                />
              </div>
            </div>

            {/* Filters */}
            <div className="flex gap-4">
              <Select value={selectedType} onValueChange={setSelectedType}>
                <SelectTrigger className="w-40">
                  <Filter className="w-4 h-4 mr-2" />
                  <SelectValue placeholder="Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="temple">Temples</SelectItem>
                  <SelectItem value="hotel">Hotels</SelectItem>
                  <SelectItem value="event">Events</SelectItem>
                </SelectContent>
              </Select>

              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="relevance">Relevance</SelectItem>
                  <SelectItem value="rating">Rating</SelectItem>
                  <SelectItem value="name">Name</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Button
              onClick={() => performSearch(searchQuery)}
              className="bg-amber-500 hover:bg-amber-600 text-white px-8"
            >
              Search
            </Button>
          </div>
        </div>

        {/* Results */}
        {isLoading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-500 mx-auto"></div>
            <p className="text-gray-500 mt-4">Searching...</p>
          </div>
        ) : filteredResults.length > 0 ? (
          <div className="grid gap-6">
            {filteredResults.map((result) => (
              <Card key={result.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="md:flex">
                  <div className="md:w-1/3">
                    <Image
                      src={result.image || "/placeholder.svg"}
                      alt={result.title[language]}
                      width={300}
                      height={200}
                      className="w-full h-48 md:h-full object-cover"
                    />
                  </div>
                  <CardContent className="md:w-2/3 p-6">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge className={getTypeColor(result.type)}>
                            {getTypeIcon(result.type)}
                            <span className="ml-1 capitalize">{result.type}</span>
                          </Badge>
                          {result.rating && (
                            <div className="flex items-center">
                              <Star className="w-4 h-4 text-yellow-500 fill-current" />
                              <span className="text-sm font-medium ml-1">{result.rating}</span>
                            </div>
                          )}
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">{result.title[language]}</h3>
                        <p className="text-gray-600 flex items-center mb-2">
                          <MapPin className="w-4 h-4 mr-2" />
                          {result.location[language]}
                        </p>
                        <p className="text-gray-700 mb-4">{result.description[language]}</p>

                        {result.price && <p className="text-lg font-semibold text-amber-600 mb-4">{result.price}</p>}

                        {result.date && (
                          <p className="text-sm text-gray-600 mb-4">
                            <Calendar className="w-4 h-4 inline mr-1" />
                            {result.date}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <Button asChild className="bg-amber-500 hover:bg-amber-600 text-white">
                        <Link href={`/${result.type}s/${result.id}`}>View Details</Link>
                      </Button>
                      <Button
                        variant="outline"
                        className="border-amber-300 text-amber-700 hover:bg-amber-50 bg-transparent"
                      >
                        <MapPin className="w-4 h-4 mr-2" />
                        Directions
                      </Button>
                    </div>
                  </CardContent>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <Search className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No results found</h3>
            <p className="text-gray-500 mb-6">Try adjusting your search terms or filters</p>
            <Button
              onClick={() => {
                setSearchQuery("")
                setSelectedType("all")
                setResults(mockResults)
              }}
              variant="outline"
              className="border-amber-300 text-amber-700 hover:bg-amber-50"
            >
              Clear Filters
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
