"use client"

import { useState } from "react"
import { MapPin, Calendar, Users, Bell, Plus, Edit, Eye } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { FunctionalNavbar } from "@/components/functional-navbar"

export default function TempleDashboard() {
  const [language, setLanguage] = useState<"en" | "kn">("en")

  return (
    <div className="min-h-screen bg-gray-50">
      <FunctionalNavbar language={language} onLanguageToggle={() => setLanguage(language === "en" ? "kn" : "en")} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Temple Dashboard</h1>
          <p className="text-gray-600">Manage temple information and events</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <MapPin className="w-8 h-8 text-orange-500" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Visitors Today</p>
                  <p className="text-2xl font-bold text-gray-900">245</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Calendar className="w-8 h-8 text-green-500" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Events</p>
                  <p className="text-2xl font-bold text-gray-900">8</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Users className="w-8 h-8 text-blue-500" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Devotees</p>
                  <p className="text-2xl font-bold text-gray-900">1.2K</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Bell className="w-8 h-8 text-purple-500" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Notifications</p>
                  <p className="text-2xl font-bold text-gray-900">5</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Upcoming Events</CardTitle>
              <CardDescription>Temple festivals and ceremonies</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { name: "Maha Shivaratri", date: "March 8, 2024", status: "Upcoming" },
                  { name: "Ugadi Celebration", date: "April 9, 2024", status: "Planning" },
                  { name: "Ram Navami", date: "April 17, 2024", status: "Planning" },
                ].map((event, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <h4 className="font-semibold">{event.name}</h4>
                      <p className="text-sm text-gray-600">{event.date}</p>
                    </div>
                    <Badge variant={event.status === "Upcoming" ? "default" : "secondary"}>{event.status}</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button className="w-full justify-start">
                <Plus className="w-4 h-4 mr-2" />
                Add Event
              </Button>
              <Button variant="outline" className="w-full justify-start bg-transparent">
                <Edit className="w-4 h-4 mr-2" />
                Update Timings
              </Button>
              <Button variant="outline" className="w-full justify-start bg-transparent">
                <Eye className="w-4 h-4 mr-2" />
                View Statistics
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
