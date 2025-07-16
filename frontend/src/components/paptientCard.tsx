import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { User, Calendar, UserCheck, Clock, AlertTriangle, CheckCircle, Pause, MoreHorizontal, Eye } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

interface PatientCaseCardProps {
  id: string
  title: string
  age: number
  gender: string
  status: "QUEUED" | "TRIAGED" | "ASSIGNED" | "COMPLETED"
  doctorAssigned?: {
    name: string
    speciality: string
    avatar?: string
  }
  urgency: string
  symptoms?: string
  symArray?: string[]
  createdAt: string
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

const getStatusColor = (status: string) => {
  switch (status) {
    case "ASSIGNED":
      return "bg-blue-100 text-blue-800"
    case "TRIAGED":
      return "bg-purple-100 text-purple-800"
    case "COMPLETED":
      return "bg-green-100 text-green-800"
    case "QUEUED":
      return "bg-gray-100 text-gray-800"
    default:
      return "bg-gray-100 text-gray-800"
  }
}

const getStatusIcon = (status: string) => {
  switch (status) {
    case "ASSIGNED":
      return <Clock className="h-3 w-3" />
    case "TRIAGED":
      return <AlertTriangle className="h-3 w-3" />
    case "COMPLETED":
      return <CheckCircle className="h-3 w-3" />
    case "QUEUED":
      return <Pause className="h-3 w-3" />
    default:
      return <Clock className="h-3 w-3" />
  }
}

const getUrgencyIcon = (urgency: string) => {
  switch (urgency) {
    case "Critical":
      return <AlertTriangle className="h-3 w-3" />
    case "High":
      return <AlertTriangle className="h-3 w-3" />
    case "Medium":
      return <Clock className="h-3 w-3" />
    case "Low":
      return <CheckCircle className="h-3 w-3" />
    default:
      return <Clock className="h-3 w-3" />
  }
}

export function PatientCaseCard({
  id,
  title,
  age,
  gender,
  status,
  doctorAssigned,
  urgency,
  symptoms = "",
  symArray = [],
  createdAt,
}: PatientCaseCardProps) {
  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
  }

  return (
    <Card className="hover:shadow-lg transition-shadow duration-200 border-l-4 border-l-blue-500">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-start space-x-3">
            <Avatar className="h-12 w-12">
              <AvatarImage src={doctorAssigned?.avatar} />
              <AvatarFallback className="bg-blue-100 text-blue-700">{getInitials(title)}</AvatarFallback>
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
                  <span>{new Date(createdAt).toLocaleDateString()}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Status and Urgency Badges */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Badge className={`${getStatusColor(status)} flex items-center space-x-1`}>
              {getStatusIcon(status)}
              <span>{status}</span>
            </Badge>
            <Badge className={`${getUrgencyColor(urgency)} flex items-center space-x-1 border`}>
              {getUrgencyIcon(urgency)}
              <span>{urgency} Priority</span>
            </Badge>
          </div>
        </div>

        {/* Symptoms */}
        {symArray.length > 0 && (
          <div>
            <p className="text-sm font-medium text-gray-700 mb-2">Reported Symptoms:</p>
            <div className="flex flex-wrap gap-1">
            {symArray.slice(0, 3).map((symptom, index) => (
                <Badge key={index} variant="outline" className="text-xs bg-gray-50">
                  {symptom}
                </Badge>
              ))}
              {symArray.length > 3 && (
                <Badge variant="outline" className="text-xs bg-gray-50">
                  +{symArray.length - 3} more
                </Badge>
              )}
            </div>
          </div>
        )}

        {/* Doctor Assignment */}
        <div className="border-t pt-3">
          {doctorAssigned ? (
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Avatar className="h-8 w-8">
                  <AvatarImage src={doctorAssigned?.avatar} />
                  <AvatarFallback className="bg-green-100 text-green-700 text-xs">
                    {getInitials(doctorAssigned.name)}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-sm font-medium text-gray-900">{doctorAssigned?.name}</p>
                  <p className="text-xs text-gray-600">{doctorAssigned?.speciality}</p>
                </div>
              </div>
              <Badge className="bg-green-100 text-green-800 flex items-center space-x-1">
                <UserCheck className="h-3 w-3" />
                <span>Assigned</span>
              </Badge>
            </div>
          ) : (
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="h-8 w-8 rounded-full bg-gray-200 flex items-center justify-center">
                  <User className="h-4 w-4 text-gray-500" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">No doctor assigned</p>
                  <p className="text-xs text-gray-500">Awaiting assignment</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer with timestamps */}
        <div className="flex items-center justify-between text-xs text-gray-500 pt-2 border-t">
          <span>Case ID: #{id}</span>
        </div>
      </CardContent>
    </Card>
  )
}
