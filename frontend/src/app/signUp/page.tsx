"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Stethoscope, Eye, EyeOff, ArrowLeft, Shield, UserPlus } from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useRouter } from "next/navigation"

const SPECIALTIES = [
    "Cardiology", "Neurology", "Dermatology", "General Medicine",
    "Internal Medicine", "Family Medicine", "Pediatrics", "Psychiatry",
    "Oncology", "Orthopedics", "Gastroenterology", "Endocrinology",
    "Pulmonology", "Rheumatology", "Nephrology", "Ophthalmology",
    "ENT", "Urology", "Emergency Medicine", "Radiology", "Surgery",
    "Primary Care", "Urgent Care", "Obstetrics and Gynecology"
]

export default function SignUpPage() {
  const [form, setForm] = useState({
    fname: '',
    lname: '',
    email: '',
    password: '',
    role: '',
    specialty: '',
    cpassword: ''
  });
  const [selectedRole, setSelectedRole] = useState<string>("")
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()
  
  const handleChange = (field: string, value: string) => {
    setForm(prev => ({
      ...prev,
      [field]: value,
      // Reset specialty if role changes to patient
      ...(field === 'role' && value !== 'doctor' ? { specialty: '' } : {}),
    }));
  };


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (form.password !== form.cpassword) {
        setError("Passwords are different")
        return
    }
    const payload: any = {
        name: form.fname + " " + form.lname,
        role: selectedRole.toUpperCase(),
        specialty: form.specialty,
        email: form.email,
        password: form.password,
    };

    const res = await fetch("http://localhost:3001/auth/register", {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
    });

    if (res.ok) {
        router.push("/login")
    } else {
        const data = await res.json()
        setError(data.message || "Something went wrong")
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center my-8">
          <Link href={"/"} className="flex items-center justify-center space-x-2 mb-4">
            <div className="bg-blue-600 p-2 rounded-lg">
              <Stethoscope className="h-6 w-6 text-white" />
            </div>
            <span className="text-2xl font-bold text-gray-900">MedQueue</span>
          </Link>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Create Your Account</h1>
          <p className="text-gray-600">Join thousands of patients using AI-powered healthcare</p>
        </div>

        <Card className="shadow-xl border-0">
          <CardHeader className="space-y-1 pb-4">
            <div className="flex items-center justify-center mb-2">
              <UserPlus className="h-8 w-8 text-blue-600" />
            </div>
            <CardTitle className="text-2xl text-center">Sign Up</CardTitle>
            <CardDescription className="text-center">
                {selectedRole === "doctor"
                    ? "Join our network of healthcare professionals"
                    : selectedRole === "patient"
                    ? "Create your patient account to get started"
                    : "Choose your role and enter your information to create your account"
                }
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="role">I am a</Label>
                <Select value={selectedRole} onValueChange={setSelectedRole} required>
                  <SelectTrigger className="h-11">
                    <SelectValue placeholder="Select your role" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="patient">Patient</SelectItem>
                    <SelectItem value="doctor">Doctor / Healthcare Provider</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName">First Name</Label>
                  <Input id="firstName" name="firstName" type="text" placeholder="John" required className="h-11" 
                   value={form.fname}
                   onChange={e => handleChange('fname', e.target.value)}/>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Last Name</Label>
                  <Input id="lastName" name="lastName" type="text" placeholder="Doe" required className="h-11" 
                   value={form.lname}
                   onChange={e => handleChange('lname', e.target.value)}/>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="john.doe@example.com"
                  required
                  className="h-11"
                  value={form.email}
                  onChange={e => handleChange('email', e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input id="phone" name="phone" type="tel" placeholder="+1 (555) 123-4567" required className="h-11" />
              </div>

              {selectedRole === "doctor" && (
                <div className="space-y-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <h3 className="font-semibold text-blue-900 mb-2">Healthcare Provider Information</h3>

                  <div className="space-y-2">
                    <Label htmlFor="specialty">Medical Specialty</Label>
                    <Select name="specialty"
                     value={form.specialty}
                     onValueChange={value => handleChange('specialty', value)}
                     required>
                      <SelectTrigger className="bg-white h-11">
                        <SelectValue placeholder="Select your specialty" />
                      </SelectTrigger>
                      <SelectContent>
                        {SPECIALTIES.map((speciality) => {
                            return <SelectItem key={speciality} value={speciality}>{speciality}</SelectItem>
                        })}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="licenseNumber">Medical License Number</Label>
                    <Input
                      id="licenseNumber"
                      name="licenseNumber"
                      type="text"
                      placeholder="Enter your license number"
                      required
                      className="bg-white h-11"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="licenseState">License State/Province</Label>
                    <Input
                      id="licenseState"
                      name="licenseState"
                      type="text"
                      placeholder="e.g., California, Ontario"
                      required
                      className="bg-white h-11"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="hospitalAffiliation">Hospital/Clinic Affiliation</Label>
                    <Input
                      id="hospitalAffiliation"
                      name="hospitalAffiliation"
                      type="text"
                      placeholder="Primary workplace or affiliation"
                      required
                      className="bg-white h-11"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="yearsExperience">Years of Experience</Label>
                    <Select name="yearsExperience" required>
                      <SelectTrigger className="bg-white h-11">
                        <SelectValue placeholder="Select experience level" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="0-2">0-2 years</SelectItem>
                        <SelectItem value="3-5">3-5 years</SelectItem>
                        <SelectItem value="6-10">6-10 years</SelectItem>
                        <SelectItem value="11-15">11-15 years</SelectItem>
                        <SelectItem value="16-20">16-20 years</SelectItem>
                        <SelectItem value="20+">20+ years</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              )}

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Create a strong password"
                    required
                    className="h-11 pr-10"
                    value={form.password}
                    onChange={e => handleChange('password', e.target.value)}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                <p className="text-xs text-gray-500">
                  Must be at least 8 characters with uppercase, lowercase, and numbers
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="confirmPassword">Confirm Password</Label>
                <div className="relative">
                  <Input
                    id="confirmPassword"
                    name="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="Confirm your password"
                    required
                    className="h-11 pr-10"
                    value={form.cpassword}
                    onChange={e => handleChange('cpassword', e.target.value)}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
                  >
                    {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>
              <Button type="submit" className="w-full h-11 bg-blue-600 hover:bg-blue-700" disabled={isLoading}>
                {isLoading ? "Creating Account..." : "Create Account"}
              </Button>
            </form>
            <div><p className="text-red-500 mt-4 text-center">{error}</p></div>
            <div className="mt-6 text-center">
              <p className="text-sm text-gray-600">
                Already have an account?{" "}
                <Link href="/login" className="text-blue-600 hover:underline font-medium">
                  Sign in here
                </Link>
              </p>
            </div>
          </CardContent>
        </Card>
        {/* Quick Access for future use */}
        {/* <div className="mt-6 bg-blue-50 border border-blue-200 text-center rounded-lg p-4">
          <h3 className="font-medium text-blue-900 mb-2">Quick Access</h3>
          <div className="space-y-2 text-sm">
            <Link href="/symptom-checker" className="block text-blue-600 hover:underline">
              Try our symptom checker (no account needed)
            </Link>
          </div>
        </div> */}
      </div>
    </div>
  )
}
