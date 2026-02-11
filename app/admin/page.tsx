"use client"

import { useState } from "react"
import { Plus, Edit, Trash2, Save, X, MapPin, Calendar, Globe, Users, Star } from "lucide-react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Label } from "@/components/ui/label"

interface ListingItem {
  id: number
  name: { en: string; kn: string }
  location: { en: string; kn: string }
  description: { en: string; kn: string }
  category: "temple" | "hotel" | "event"
  status: "active" | "draft" | "archived"
  image: string
  createdAt: string
  updatedAt: string
}

const mockListings: ListingItem[] = [
  {
    id: 1,
    name: { en: "Chandramouleshwar Temple", kn: "ಚಂದ್ರಮೌಳೇಶ್ವರ ದೇವಾಲಯ" },
    location: { en: "Unkal, Hubballi", kn: "ಉಂಕಲ್, ಹುಬ್ಬಳ್ಳಿ" },
    description: {
      en: "Ancient temple with rare four-faced Lingam",
      kn: "ಅಪರೂಪದ ಚತುರ್ಮುಖ ಲಿಂಗವಿರುವ ಪ್ರಾಚೀನ ದೇವಾಲಯ",
    },
    category: "temple",
    status: "active",
    image: "/placeholder.svg?height=100&width=150",
    createdAt: "2024-01-15",
    updatedAt: "2024-06-20",
  },
  {
    id: 2,
    name: { en: "Hotel Naveen", kn: "ಹೋಟೆಲ್ ನವೀನ್" },
    location: { en: "Dharwad", kn: "ಧಾರವಾಡ" },
    description: {
      en: "Heritage hotel with traditional North Karnataka cuisine",
      kn: "ಸಾಂಪ್ರದಾಯಿಕ ಉತ್ತರ ಕರ್ನಾಟಕ ಪಾಕಪದ್ಧತಿಯ ಪರಂಪರೆ ಹೋಟೆಲ್",
    },
    category: "hotel",
    status: "active",
    image: "/placeholder.svg?height=100&width=150",
    createdAt: "2024-02-10",
    updatedAt: "2024-06-18",
  },
  {
    id: 3,
    name: { en: "Dharwad Utsav", kn: "ಧಾರವಾಡ ಉತ್ಸವ" },
    location: { en: "Dharwad", kn: "ಧಾರವಾಡ" },
    description: {
      en: "Annual cultural festival showcasing local arts",
      kn: "ಸ್ಥಳೀಯ ಕಲೆಗಳನ್ನು ಪ್ರದರ್ಶಿಸುವ ವಾರ್ಷಿಕ ಸಾಂಸ್ಕೃತಿಕ ಉತ್ಸವ",
    },
    category: "event",
    status: "draft",
    image: "/placeholder.svg?height=100&width=150",
    createdAt: "2024-06-01",
    updatedAt: "2024-06-25",
  },
]

export default function AdminPage() {
  const [listings, setListings] = useState<ListingItem[]>(mockListings)
  const [isEditing, setIsEditing] = useState<number | null>(null)
  const [isCreating, setIsCreating] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState<string>("all")
  const [selectedStatus, setSelectedStatus] = useState<string>("all")

  const [newListing, setNewListing] = useState({
    name: { en: "", kn: "" },
    location: { en: "", kn: "" },
    description: { en: "", kn: "" },
    category: "temple" as "temple" | "hotel" | "event",
    status: "draft" as "active" | "draft" | "archived",
    image: "/placeholder.svg?height=100&width=150",
  })

  const filteredListings = listings.filter((listing) => {
    const categoryMatch = selectedCategory === "all" || listing.category === selectedCategory
    const statusMatch = selectedStatus === "all" || listing.status === selectedStatus
    return categoryMatch && statusMatch
  })

  const handleCreateListing = () => {
    const listing: ListingItem = {
      id: Math.max(...listings.map((l) => l.id)) + 1,
      ...newListing,
      createdAt: new Date().toISOString().split("T")[0],
      updatedAt: new Date().toISOString().split("T")[0],
    }
    setListings([...listings, listing])
    setNewListing({
      name: { en: "", kn: "" },
      location: { en: "", kn: "" },
      description: { en: "", kn: "" },
      category: "temple",
      status: "draft",
      image: "/placeholder.svg?height=100&width=150",
    })
    setIsCreating(false)
  }

  const handleDeleteListing = (id: number) => {
    setListings(listings.filter((listing) => listing.id !== id))
  }

  const handleStatusChange = (id: number, newStatus: "active" | "draft" | "archived") => {
    setListings(
      listings.map((listing) =>
        listing.id === id
          ? { ...listing, status: newStatus, updatedAt: new Date().toISOString().split("T")[0] }
          : listing,
      ),
    )
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800"
      case "draft":
        return "bg-yellow-100 text-yellow-800"
      case "archived":
        return "bg-gray-100 text-gray-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "temple":
        return <MapPin className="w-4 h-4" />
      case "hotel":
        return <Users className="w-4 h-4" />
      case "event":
        return <Calendar className="w-4 h-4" />
      default:
        return <MapPin className="w-4 h-4" />
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 bg-[url('/bg-texture.svg')]">
      {/* Header */}
      <header className="bg-white/90 backdrop-blur shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-red-600 rounded-lg flex items-center justify-center">
                <Globe className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-xl font-bold text-gray-900">Heritage Admin</h1>
            </div>
            <div className="flex items-center space-x-4">
              <Button onClick={() => setIsCreating(true)} className="bg-orange-500 hover:bg-orange-600">
                <Plus className="w-4 h-4 mr-2" />
                Add New
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-white/90 backdrop-blur border border-gray-200">
            <CardContent className="p-6">
              <div className="flex items-center">
                <MapPin className="w-8 h-8 text-orange-500" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Temples</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {listings.filter((l) => l.category === "temple").length}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/90 backdrop-blur border border-gray-200">
            <CardContent className="p-6">
              <div className="flex items-center">
                <Users className="w-8 h-8 text-blue-500" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Hotels</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {listings.filter((l) => l.category === "hotel").length}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/90 backdrop-blur border border-gray-200">
            <CardContent className="p-6">
              <div className="flex items-center">
                <Calendar className="w-8 h-8 text-green-500" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Events</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {listings.filter((l) => l.category === "event").length}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/90 backdrop-blur border border-gray-200">
            <CardContent className="p-6">
              <div className="flex items-center">
                <Star className="w-8 h-8 text-yellow-500" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Active</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {listings.filter((l) => l.status === "active").length}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <Select value={selectedCategory} onValueChange={setSelectedCategory}>
            <SelectTrigger className="w-full sm:w-48">
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              <SelectItem value="temple">Temples</SelectItem>
              <SelectItem value="hotel">Hotels</SelectItem>
              <SelectItem value="event">Events</SelectItem>
            </SelectContent>
          </Select>

          <Select value={selectedStatus} onValueChange={setSelectedStatus}>
            <SelectTrigger className="w-full sm:w-48">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="active">Active</SelectItem>
              <SelectItem value="draft">Draft</SelectItem>
              <SelectItem value="archived">Archived</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Create New Listing Modal */}
        {isCreating && (
          <Card className="mb-8 border-2 border-orange-200 bg-white/90 backdrop-blur border border-gray-200">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                Add New Listing
                <Button variant="ghost" size="sm" onClick={() => setIsCreating(false)}>
                  <X className="w-4 h-4" />
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="english" className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="english">English</TabsTrigger>
                  <TabsTrigger value="kannada">ಕನ್ನಡ</TabsTrigger>
                </TabsList>

                <TabsContent value="english" className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="name-en">Name (English)</Label>
                      <Input
                        id="name-en"
                        value={newListing.name.en}
                        onChange={(e) =>
                          setNewListing({
                            ...newListing,
                            name: { ...newListing.name, en: e.target.value },
                          })
                        }
                        placeholder="Enter name in English"
                      />
                    </div>
                    <div>
                      <Label htmlFor="location-en">Location (English)</Label>
                      <Input
                        id="location-en"
                        value={newListing.location.en}
                        onChange={(e) =>
                          setNewListing({
                            ...newListing,
                            location: { ...newListing.location, en: e.target.value },
                          })
                        }
                        placeholder="Enter location in English"
                      />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="description-en">Description (English)</Label>
                    <Textarea
                      id="description-en"
                      value={newListing.description.en}
                      onChange={(e) =>
                        setNewListing({
                          ...newListing,
                          description: { ...newListing.description, en: e.target.value },
                        })
                      }
                      placeholder="Enter description in English"
                      rows={3}
                    />
                  </div>
                </TabsContent>

                <TabsContent value="kannada" className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="name-kn">Name (ಕನ್ನಡ)</Label>
                      <Input
                        id="name-kn"
                        value={newListing.name.kn}
                        onChange={(e) =>
                          setNewListing({
                            ...newListing,
                            name: { ...newListing.name, kn: e.target.value },
                          })
                        }
                        placeholder="ಕನ್ನಡದಲ್ಲಿ ಹೆಸರು ನಮೂದಿಸಿ"
                      />
                    </div>
                    <div>
                      <Label htmlFor="location-kn">Location (ಕನ್ನಡ)</Label>
                      <Input
                        id="location-kn"
                        value={newListing.location.kn}
                        onChange={(e) =>
                          setNewListing({
                            ...newListing,
                            location: { ...newListing.location, kn: e.target.value },
                          })
                        }
                        placeholder="ಕನ್ನಡದಲ್ಲಿ ಸ್ಥಳ ನಮೂದಿಸಿ"
                      />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="description-kn">Description (ಕನ್ನಡ)</Label>
                    <Textarea
                      id="description-kn"
                      value={newListing.description.kn}
                      onChange={(e) =>
                        setNewListing({
                          ...newListing,
                          description: { ...newListing.description, kn: e.target.value },
                        })
                      }
                      placeholder="ಕನ್ನಡದಲ್ಲಿ ವಿವರಣೆ ನಮೂದಿಸಿ"
                      rows={3}
                    />
                  </div>
                </TabsContent>
              </Tabs>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                <div>
                  <Label htmlFor="category">Category</Label>
                  <Select
                    value={newListing.category}
                    onValueChange={(value: "temple" | "hotel" | "event") =>
                      setNewListing({ ...newListing, category: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="temple">Temple</SelectItem>
                      <SelectItem value="hotel">Hotel</SelectItem>
                      <SelectItem value="event">Event</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="status">Status</Label>
                  <Select
                    value={newListing.status}
                    onValueChange={(value: "active" | "draft" | "archived") =>
                      setNewListing({ ...newListing, status: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="draft">Draft</SelectItem>
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="archived">Archived</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="flex justify-end space-x-2 mt-6">
                <Button variant="outline" onClick={() => setIsCreating(false)}>
                  Cancel
                </Button>
                <Button onClick={handleCreateListing} className="bg-orange-500 hover:bg-orange-600">
                  <Save className="w-4 h-4 mr-2" />
                  Create
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Listings Table */}
        <Card className="bg-white/90 backdrop-blur border border-gray-200">
          <CardHeader>
            <CardTitle>All Listings ({filteredListings.length})</CardTitle>
            <CardDescription>Manage cultural sites, hotels, and events</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {filteredListings.map((listing) => (
                <div
                  key={listing.id}
                  className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50"
                >
                  <div className="flex items-center space-x-4">
                    <Image
                      src={listing.image || "/placeholder.svg"}
                      alt={listing.name.en}
                      width={80}
                      height={60}
                      className="rounded-lg object-cover"
                    />
                    <div>
                      <h3 className="font-semibold text-gray-900">{listing.name.en}</h3>
                      <p className="text-sm text-gray-600">{listing.name.kn}</p>
                      <p className="text-sm text-gray-500 flex items-center mt-1">
                        <MapPin className="w-3 h-3 mr-1" />
                        {listing.location.en}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-2">
                      {getCategoryIcon(listing.category)}
                      <span className="text-sm text-gray-600 capitalize">{listing.category}</span>
                    </div>

                    <Badge className={getStatusColor(listing.status)}>{listing.status}</Badge>

                    <div className="text-sm text-gray-500">Updated: {listing.updatedAt}</div>

                    <div className="flex items-center space-x-2">
                      <Select
                        value={listing.status}
                        onValueChange={(value: "active" | "draft" | "archived") =>
                          handleStatusChange(listing.id, value)
                        }
                      >
                        <SelectTrigger className="w-32">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="active">Active</SelectItem>
                          <SelectItem value="draft">Draft</SelectItem>
                          <SelectItem value="archived">Archived</SelectItem>
                        </SelectContent>
                      </Select>

                      <Button variant="outline" size="sm">
                        <Edit className="w-4 h-4" />
                      </Button>

                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleDeleteListing(listing.id)}
                        className="text-red-600 hover:text-red-700 hover:bg-red-50"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}

              {filteredListings.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-gray-500">No listings found.</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
