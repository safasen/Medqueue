"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { User, Calendar, Phone, Stethoscope, Clock, FileText, AlertCircle } from "lucide-react"
import { Separator } from "@/components/ui/separator"

interface DoctorPatientCardProps {
  id: string
  title: string
  age: number
  gender: string
  createdAt: string
  symptoms: string[]
  phoneNumber: string
  detailedDescription: string
  urgency: string
  status: "QUEUED" | "TRIAGED" | "ASSIGNED" | "COMPLETED"
  lastUpdated?: string
}

const getUrgencyColor = (urgency: string) => {
  switch (urgency) {
    case "Critical":
      return "bg-red-100 text-red-800 border-red-200"
    case "High":
      return "bg-orange-100 text-orange-800 border-orange-200"
    case "Medium":
      return "bg-yellow-100 text-yellow-800 border-yellow-200"
    case "Low":
      return "bg-green-100 text-green-800 border-green-200"
    default:
      return "bg-gray-100 text-gray-800 border-gray-200"
  }
}

const getUrgencyIcon = (urgency: string) => {
  switch (urgency) {
    case "Critical":
      return <AlertCircle className="h-3 w-3" />
    case "High":
      return <AlertCircle className="h-3 w-3" />
    case "Medium":
      return <Clock className="h-3 w-3" />
    case "Low":
      return <Clock className="h-3 w-3" />
    default:
      return <Clock className="h-3 w-3" />
  }
}

export function DoctorPatientCard({
  id,
  title,
  age,
  gender,
  createdAt,
  symptoms,
  phoneNumber,
  detailedDescription,
  urgency,
  status,
  lastUpdated,
}: DoctorPatientCardProps) {
  const [isOpen, setIsOpen] = useState(false)

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  const formatPhoneNumber = (phone: string) => {
    // Simple phone number formatting
    const cleaned = phone.replace(/\D/g, "")
    if (cleaned.length === 10) {
      return `(${cleaned.slice(0, 3)}) ${cleaned.slice(3, 6)}-${cleaned.slice(6)}`
    }
    return phone
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Card className="hover:shadow-lg transition-all duration-200 cursor-pointer border-l-4 border-l-blue-500 hover:border-l-blue-600">
          <CardHeader className="pb-3">
            <div className="flex items-start justify-between">
              <div className="flex items-start space-x-3">
                <Avatar className="h-12 w-12">
                  <AvatarImage src="" />
                  <AvatarFallback className="bg-blue-100 text-blue-700 font-semibold">
                    {getInitials(title)}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-lg text-gray-900 truncate">{title}</h3>
                  <div className="flex items-center space-x-4 text-sm text-gray-600 mt-1">
                    <div className="flex items-center">
                      <User className="h-4 w-4 mr-1" />
                      <span>
                        {age} years, {gender}
                      </span>
                    </div>
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 mr-1" />
                      <span>{formatDate(createdAt)}</span>
                    </div>
                  </div>
                </div>
              </div>
              <Badge className={`${getUrgencyColor(urgency)} flex items-center space-x-1 border`}>
                {getUrgencyIcon(urgency)}
                <span>{urgency}</span>
              </Badge>
            </div>
          </CardHeader>

          <CardContent className="space-y-4">
            {/* Phone Number */}
            <div className="flex items-center space-x-2">
              <Phone className="h-4 w-4 text-gray-500" />
              <span className="text-sm font-medium text-gray-900">{formatPhoneNumber(phoneNumber)}</span>
            </div>

            {/* Symptoms */}
            <div>
              <div className="flex items-center space-x-2 mb-2">
                <Stethoscope className="h-4 w-4 text-gray-500" />
                <span className="text-sm font-medium text-gray-700">Symptoms:</span>
              </div>
              <div className="flex flex-wrap gap-1">
                {symptoms.slice(0,4).map((symptom, index) => (
                  <Badge key={index} variant="outline" className="text-xs bg-gray-50">
                    {symptom}
                  </Badge>
                ))}
                {symptoms.length > 4 && (
                  <Badge variant="outline" className="text-xs bg-blue-50 text-blue-700">
                    +{symptoms.length - 4} more
                  </Badge>
                )}
              </div>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between text-xs text-gray-500 pt-2 border-t">
              <span>Case ID: #{id}</span>
              <span className="flex items-center">
                <FileText className="h-3 w-3 mr-1" />
                Click to view details
              </span>
            </div>
          </CardContent>
        </Card>
      </DialogTrigger>

      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            <Avatar className="h-10 w-10">
              <AvatarImage src="" />
              <AvatarFallback className="bg-blue-100 text-blue-700 font-semibold">{getInitials(title)}</AvatarFallback>
            </Avatar>
            <div>
              <span className="text-xl">{title}</span>
              <div className="text-sm text-gray-600 font-normal">Case #{id}</div>
            </div>
          </DialogTitle>
          <DialogDescription>Detailed patient information and case description</DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Patient Overview */}
          <div className="grid grid-cols-2 gap-4 p-4 bg-gray-50 rounded-lg">
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">Patient Information</h4>
              <div className="space-y-1 text-sm">
                <div className="flex items-center">
                  <User className="h-4 w-4 mr-2 text-gray-500" />
                  <span>
                    {age} years old, {gender}
                  </span>
                </div>
                <div className="flex items-center">
                  <Phone className="h-4 w-4 mr-2 text-gray-500" />
                  <span>{formatPhoneNumber(phoneNumber)}</span>
                </div>
                <div className="flex items-center">
                  <Calendar className="h-4 w-4 mr-2 text-gray-500" />
                  <span>Submitted: {formatDate(createdAt)}</span>
                </div>
              </div>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">Case Status</h4>
              <div className="space-y-2">
                <Badge className={`${getUrgencyColor(urgency)} flex items-center space-x-1 border w-fit`}>
                  {getUrgencyIcon(urgency)}
                  <span>{urgency} Priority</span>
                </Badge>
                <div className="text-sm text-gray-600">
                  Status: <span className="font-medium">{status}</span>
                </div>
              </div>
            </div>
          </div>

          <Separator />

          {/* Symptoms Section */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
              <Stethoscope className="h-5 w-5 mr-2 text-blue-600" />
              Reported Symptoms
            </h4>
            <div className="flex flex-wrap gap-2">
              {symptoms.map((symptom, index) => (
                <Badge key={index} variant="outline" className="bg-blue-50 text-blue-800 border-blue-200">
                  {symptom}
                </Badge>
              ))}
            </div>
          </div>

          <Separator />

          {/* Detailed Description */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
              <FileText className="h-5 w-5 mr-2 text-blue-600" />
              Patient's Detailed Description
            </h4>
            <div className="bg-white border rounded-lg p-4">
              <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">{detailedDescription}</p>
            </div>
          </div>

          {/* Emergency Notice */}
          {urgency === "Critical" && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <div className="flex items-start">
                <AlertCircle className="h-5 w-5 text-red-600 mr-3 mt-0.5" />
                <div>
                  <p className="text-red-800 font-medium">Critical Priority Case</p>
                  <p className="text-red-700 text-sm mt-1">
                    This case requires immediate attention. Please review and respond as soon as possible.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
