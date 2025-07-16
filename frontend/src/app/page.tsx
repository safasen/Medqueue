import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight, Brain, Stethoscope } from "lucide-react";


export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="bg-blue-600 p-2 rounded-lg">
              <Stethoscope className="h-6 w-6 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900">MedAI</span>
          </div>
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#features" className="text-gray-600 hover:text-blue-600 transition-colors">
              Features
            </a>
            <a href="#how-it-works" className="text-gray-600 hover:text-blue-600 transition-colors">
              How It Works
            </a>
            <a href="#security" className="text-gray-600 hover:text-blue-600 transition-colors">
              Security
            </a>
            <Button variant="outline" className="mr-2 bg-transparent">
              <a href="/login">Sign In</a>
            </Button>
            <Button><a href="/signUp">Get Started</a></Button>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center max-w-4xl">
          <Badge className="mb-4 bg-blue-100 text-blue-800 hover:bg-blue-100">
            <Brain className="h-4 w-4 mr-1" />
            AI-Powered Healthcare
          </Badge>
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Smart Symptom Analysis,
            <span className="text-blue-600"> Instant Doctor Matching</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 leading-relaxed">
            Our advanced AI analyzes your symptoms in seconds and connects you with the right specialist. Get accurate
            medical guidance faster than ever before.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-lg px-8 py-3">
              <a href="/signUp">Start Symptom Check</a>
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
          {/* <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-3xl mx-auto">
            <img src="/placeholder.svg?height=400&width=600" alt="MedAI Dashboard" className="w-full rounded-lg" />
          </div> */}
        </div>
      </section>
    </div>
  );
}
