"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import { AlertCircle, Plus, X, FileText, User, Stethoscope, CheckCircle } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"


interface CaseFormData {
  title: string
  age: number
  gender: string
  symptoms: string[]
  description: string
  phone: string
}

const commonSymptoms = [
  "Fever",
  "Headache",
  "Cough",
  "Shortness of breath",
  "Chest pain",
  "Nausea",
  "Vomiting",
  "Diarrhea",
  "Fatigue",
  "Dizziness",
  "Joint pain",
  "Muscle aches",
  "Sore throat",
  "Runny nose",
  "Skin rash",
  "Abdominal pain",
  "Back pain",
  "Vision problems",
  "Hearing problems",
  "Sleep problems",
]

export default function CaseSubmissionForm() {
  const [formData, setFormData] = useState<CaseFormData>({
    title: "",
    age: 0,
    gender: "",
    symptoms: [],
    description: "",
    phone: ""
  })

  const [customSymptom, setCustomSymptom] = useState("")
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isLoading, setLoading] = useState(false)

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.title.trim()) {
      newErrors.title = "Patient name is required"
    }

    if (!formData.age || formData.age < 1 || formData.age > 120) {
      newErrors.age = "Please enter a valid age between 1 and 120"
    }

    if (!formData.gender) {
      newErrors.gender = "Gender selection is required"
    }

    if (formData.symptoms.length === 0) {
      newErrors.symptoms = "Please select at least one symptom"
    }

    if (!formData.description.trim()) {
      newErrors.description = "Please provide a description of the condition"
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      console.log("Invalid")
      return
    }

    try {
      const res = await fetch('http://localhost:3001/cases', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          symptoms: formData.description,
          title: formData.title,
          age: formData.age,
          gender: formData.gender,
          phone: formData.phone,
          symArr: formData.symptoms
        }),
      });
      if (res.ok) {
        setIsSubmitted(true)
      } else {
        const data = await res.json();
        console.log(data)
      }
    } catch (error) {
      console.error("Error submitting case:", error)
    }
  }

  const addSymptom = (symptom: string) => {
    if (!formData.symptoms.includes(symptom)) {
      setFormData({
        ...formData,
        symptoms: [...formData.symptoms, symptom],
      })
    }
  }

  const removeSymptom = (symptom: string) => {
    setFormData({
      ...formData,
      symptoms: formData.symptoms.filter((s) => s !== symptom),
    })
  }

  const addCustomSymptom = () => {
    if (customSymptom.trim() && !formData.symptoms.includes(customSymptom.trim())) {
      addSymptom(customSymptom.trim())
      setCustomSymptom("")
    }
  }

  if (isSubmitted) {
    return (
      <Card className="max-w-2xl mx-auto mt-4">
        <CardContent className="p-8 text-center">
          <div className="mb-6">
            <CheckCircle className="h-16 w-16 text-green-600 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Case Submitted Successfully!</h2>
            <p className="text-gray-600">
              Your case has been submitted and will be reviewed by our AI system. You'll receive an update shortly.
            </p>
          </div>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
            <p className="text-blue-800 font-medium">What happens next?</p>
            <ul className="text-blue-700 text-sm mt-2 space-y-1">
              <li>• AI analysis will be completed within 30 seconds</li>
              <li>• You can see doctor recommendations via Dashboard</li>
              <li>• A healthcare professional will contact you if needed</li>
            </ul>
          </div>
          <a href="/user">
          <Button onClick={() => setIsSubmitted(false)} className="bg-blue-600 hover:bg-blue-700">
            Go to Dashboard
          </Button>
          </a>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Submit Medical Case</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Our AI will analyze the symptoms and connect you with the right healthcare professional
          </p>
        </div>
        <Card className="max-w-2xl mx-auto">
          <CardHeader>
            <div className="flex items-center space-x-2 mb-2">
              <FileText className="h-6 w-6 text-blue-600" />
              <CardTitle className="text-2xl">Submit New Case</CardTitle>
            </div>
            <CardDescription>
              Provide patient information and symptoms for AI-powered analysis and doctor matching
            </CardDescription>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Patient Information */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                  <User className="h-5 w-5 mr-2 text-blue-600" />
                  Patient Information
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="title">Patient Name *</Label>
                    <Input
                      id="title"
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      placeholder="Enter patient's full name"
                      className={errors.title ? "border-red-500" : ""}
                    />
                    {errors.title && <p className="text-red-500 text-sm">{errors.title}</p>}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="age">Age *</Label>
                    <Input
                      id="age"
                      type="number"
                      min="1"
                      max="120"
                      value={formData.age || ""}
                      onChange={(e) => setFormData({ ...formData, age: Number.parseInt(e.target.value) || 0 })}
                      placeholder="Enter age"
                      className={errors.age ? "border-red-500" : ""}
                    />
                    {errors.age && <p className="text-red-500 text-sm">{errors.age}</p>}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="gender">Gender *</Label>
                  <Select value={formData.gender} onValueChange={(value) => setFormData({ ...formData, gender: value })}>
                    <SelectTrigger className={errors.gender ? "border-red-500" : ""}>
                      <SelectValue placeholder="Select gender" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Male">Male</SelectItem>
                      <SelectItem value="Female">Female</SelectItem>
                      <SelectItem value="Other">Other</SelectItem>
                      <SelectItem value="Prefer not to say">Prefer not to say</SelectItem>
                    </SelectContent>
                  </Select>
                  {errors.gender && <p className="text-red-500 text-sm">{errors.gender}</p>}
                </div>
              </div>

              {/* Symptoms Section */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                  <Stethoscope className="h-5 w-5 mr-2 text-blue-600" />
                  Symptoms *
                </h3>

                {/* Selected Symptoms */}
                {formData.symptoms.length > 0 && (
                  <div className="space-y-2">
                    <Label>Selected Symptoms:</Label>
                    <div className="flex flex-wrap gap-2">
                      {formData.symptoms.map((symptom) => (
                        <Badge key={symptom} variant="secondary" className="flex items-center space-x-1">
                          <span>{symptom}</span>
                          <button type="button" onClick={() => removeSymptom(symptom)} className="ml-1 hover:text-red-600">
                            <X className="h-3 w-3" />
                          </button>
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}

                {/* Common Symptoms */}
                <div className="space-y-2">
                  <Label>Common Symptoms (click to add):</Label>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-2 max-h-40 overflow-y-auto border rounded-lg p-3">
                    {commonSymptoms.map((symptom) => (
                      <button
                        key={symptom}
                        type="button"
                        onClick={() => addSymptom(symptom)}
                        disabled={formData.symptoms.includes(symptom)}
                        className={`text-left p-2 rounded text-sm transition-colors ${
                          formData.symptoms.includes(symptom)
                            ? "bg-blue-100 text-blue-800 cursor-not-allowed"
                            : "hover:bg-gray-100 text-gray-700"
                        }`}
                      >
                        {symptom}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Custom Symptom */}
                <div className="space-y-2">
                  <Label>Add Custom Symptom:</Label>
                  <div className="flex space-x-2">
                    <Input
                      value={customSymptom}
                      onChange={(e) => setCustomSymptom(e.target.value)}
                      placeholder="Enter custom symptom"
                      onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addCustomSymptom())}
                    />
                    <Button type="button" onClick={addCustomSymptom} variant="outline" size="icon">
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                {errors.symptoms && <p className="text-red-500 text-sm">{errors.symptoms}</p>}
              </div>

              {/* Description */}
              <div className="space-y-2">
                <Label htmlFor="description">Detailed Description *</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Please describe the symptoms in detail, when they started, severity, and any other relevant information..."
                  rows={4}
                  className={errors.description ? "border-red-500" : ""}
                />
                {errors.description && <p className="text-red-500 text-sm">{errors.description}</p>}
              </div>

              {/* Contact Information */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900">Contact Information</h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number *</Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          phone: e.target.value,
                        })
                      }
                      placeholder="+1 (555) 123-4567"
                      className={errors.phone ? "border-red-500" : ""}
                    />
                    {errors.phone && <p className="text-red-500 text-sm">{errors.phone}</p>}
                  </div>
                </div>
              </div>

              {/* Emergency Notice */}
              <Alert>
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>
                  <strong>Emergency Notice:</strong> If this is a life-threatening emergency, please call 911 or go to your
                  nearest emergency room immediately. Do not wait for online consultation.
                </AlertDescription>
              </Alert>

              {/* Consent */}
              <div className="space-y-4">
                <div className="flex items-start space-x-2">
                  <Checkbox id="consent" required />
                  <div className="text-sm leading-5">
                    <label htmlFor="consent" className="text-gray-700 cursor-pointer">
                      I consent to the processing of this medical information for AI analysis and doctor matching. I
                      understand that this is not a substitute for emergency medical care.
                    </label>
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <Button type="submit" className="w-full h-12 bg-blue-600 hover:bg-blue-700 text-lg" disabled={isLoading}>
                {isLoading ? "Submitting Case..." : "Submit Case for Analysis"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

