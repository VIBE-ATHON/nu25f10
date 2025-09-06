import React, { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { MessageSquare, Plus, BarChart3, Palette, Sparkles, Users, Settings } from 'lucide-react'
import { ThemeProvider, useTheme } from '../components/ThemeProvider'
import { InteractiveBackground } from '../components/InteractiveBackground'
import { FeedbackSubmissionForm } from '../components/FeedbackSubmissionForm'
import { FeedbackFeed } from '../components/FeedbackFeed'
import { FacultyDashboard } from '../components/FacultyDashboard'

const ThemeSelector: React.FC = () => {
  const { theme, setTheme, themes } = useTheme()

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-[rgb(var(--text-primary))]">Choose Your Theme</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {themes.map(({ value, label, description }) => (
          <Card 
            key={value}
            className={`cursor-pointer transition-all duration-200 hover:scale-105 hover:shadow-lg ${
              theme === value 
                ? 'ring-2 ring-[rgb(var(--accent))] bg-[rgb(var(--accent))]/10' 
                : 'hover:bg-[rgb(var(--bg-secondary))]'
            }`}
            onClick={() => setTheme(value)}
          >
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium text-[rgb(var(--text-primary))]">{label}</h4>
                  <p className="text-sm text-[rgb(var(--text-secondary))]">{description}</p>
                </div>
                {theme === value && (
                  <Badge className="bg-[rgb(var(--accent))] text-white">Active</Badge>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}

const MainContent: React.FC = () => {
  const [activeTab, setActiveTab] = useState('feed')
  const [showSubmissionForm, setShowSubmissionForm] = useState(false)
  const [refreshKey, setRefreshKey] = useState(0)

  const handleSubmissionSuccess = () => {
    setShowSubmissionForm(false)
    setRefreshKey(prev => prev + 1)
    setActiveTab('feed')
  }

  return (
    <div className="min-h-screen relative">
      <InteractiveBackground />
      
      <div className="relative z-10">
        <header className="sticky top-0 z-50 backdrop-blur-md bg-[rgb(var(--bg-primary))]/80 border-b border-[rgb(var(--border))]">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-[rgb(var(--accent))] text-white">
                  <MessageSquare className="h-6 w-6" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-[rgb(var(--text-primary))]">
                    Suggestion Platform
                  </h1>
                  <p className="text-sm text-[rgb(var(--text-secondary))]">
                    Anonymous feedback made simple
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Dialog>
                  <DialogTrigger asChild>
                    <Button variant="outline" size="sm" className="hover:scale-105 transition-transform">
                      <Palette className="h-4 w-4 mr-2" />
                      Themes
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-2xl">
                    <DialogHeader>
                      <DialogTitle className="flex items-center gap-2">
                        <Palette className="h-5 w-5" />
                        Advanced Theme Settings
                      </DialogTitle>
                    </DialogHeader>
                    <ThemeSelector />
                  </DialogContent>
                </Dialog>

                <Dialog open={showSubmissionForm} onOpenChange={setShowSubmissionForm}>
                  <DialogTrigger asChild>
                    <Button className="bg-[rgb(var(--accent))] hover:bg-[rgb(var(--accent-hover))] text-white hover:scale-105 transition-all duration-200 shadow-lg">
                      <Plus className="h-4 w-4 mr-2" />
                      Submit Feedback
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                      <DialogTitle className="flex items-center gap-2">
                        <Sparkles className="h-5 w-5 text-[rgb(var(--accent))]" />
                        Submit Anonymous Feedback
                      </DialogTitle>
                    </DialogHeader>
                    <FeedbackSubmissionForm onSubmissionSuccess={handleSubmissionSuccess} />
                  </DialogContent>
                </Dialog>
              </div>
            </div>
          </div>
        </header>

        <main className="container mx-auto px-4 py-8">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="grid w-full grid-cols-3 bg-[rgb(var(--bg-secondary))] border border-[rgb(var(--border))]">
              <TabsTrigger 
                value="feed" 
                className="data-[state=active]:bg-[rgb(var(--accent))] data-[state=active]:text-white transition-all duration-200"
              >
                <MessageSquare className="h-4 w-4 mr-2" />
                Public Feed
              </TabsTrigger>
              <TabsTrigger 
                value="dashboard"
                className="data-[state=active]:bg-[rgb(var(--accent))] data-[state=active]:text-white transition-all duration-200"
              >
                <BarChart3 className="h-4 w-4 mr-2" />
                Faculty Dashboard
              </TabsTrigger>
              <TabsTrigger 
                value="about"
                className="data-[state=active]:bg-[rgb(var(--accent))] data-[state=active]:text-white transition-all duration-200"
              >
                <Users className="h-4 w-4 mr-2" />
                About
              </TabsTrigger>
            </TabsList>

            <TabsContent value="feed" className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-3xl font-bold text-[rgb(var(--text-primary))] mb-2">
                    Community Feedback
                  </h2>
                  <p className="text-[rgb(var(--text-secondary))]">
                    Browse, vote, and engage with community suggestions
                  </p>
                </div>
                <Button
                  onClick={() => setShowSubmissionForm(true)}
                  className="bg-[rgb(var(--accent))] hover:bg-[rgb(var(--accent-hover))] text-white hover:scale-105 transition-all duration-200"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add Feedback
                </Button>
              </div>
              <FeedbackFeed key={refreshKey} />
            </TabsContent>

            <TabsContent value="dashboard" className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-3xl font-bold text-[rgb(var(--text-primary))] mb-2">
                    Faculty Dashboard
                  </h2>
                  <p className="text-[rgb(var(--text-secondary))]">
                    Analytics, insights, and feedback management
                  </p>
                </div>
                <Badge variant="outline" className="border-[rgb(var(--accent))] text-[rgb(var(--accent))]">
                  <Settings className="h-3 w-3 mr-1" />
                  Admin View
                </Badge>
              </div>
              <FacultyDashboard />
            </TabsContent>

            <TabsContent value="about" className="space-y-6">
              <div className="max-w-4xl mx-auto space-y-6">
                <h2 className="text-3xl font-bold text-[rgb(var(--text-primary))] mb-6 text-center">
                  About Our Platform
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card className="backdrop-blur-sm bg-[rgb(var(--card-bg))] border-[rgb(var(--border))] hover:shadow-lg transition-all duration-300">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-[rgb(var(--text-primary))]">
                        <MessageSquare className="h-5 w-5 text-[rgb(var(--accent))]" />
                        Anonymous Feedback
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-[rgb(var(--text-secondary))]">
                        Submit suggestions, complaints, and ideas completely anonymously. 
                        No accounts required, no tracking, just honest feedback.
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="backdrop-blur-sm bg-[rgb(var(--card-bg))] border-[rgb(var(--border))] hover:shadow-lg transition-all duration-300">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-[rgb(var(--text-primary))]">
                        <Sparkles className="h-5 w-5 text-[rgb(var(--accent))]" />
                        AI-Powered Classification
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-[rgb(var(--text-secondary))]">
                        Our AI automatically categorizes feedback, analyzes sentiment, 
                        and generates suggested fixes for efficient processing.
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="backdrop-blur-sm bg-[rgb(var(--card-bg))] border-[rgb(var(--border))] hover:shadow-lg transition-all duration-300">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-[rgb(var(--text-primary))]">
                        <BarChart3 className="h-5 w-5 text-[rgb(var(--accent))]" />
                        Analytics Dashboard
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-[rgb(var(--text-secondary))]">
                        Faculty can access comprehensive analytics with 5 different 
                        chart types to understand feedback trends and patterns.
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="backdrop-blur-sm bg-[rgb(var(--card-bg))] border-[rgb(var(--border))] hover:shadow-lg transition-all duration-300">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-[rgb(var(--text-primary))]">
                        <Palette className="h-5 w-5 text-[rgb(var(--accent))]" />
                        6 Beautiful Themes
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-[rgb(var(--text-secondary))]">
                        Choose from 6 carefully crafted themes including our signature 
                        Gradient Dynamic theme with interactive backgrounds.
                      </p>
                    </CardContent>
                  </Card>
                </div>

                <Card className="backdrop-blur-sm bg-[rgb(var(--card-bg))] border-[rgb(var(--border))] hover:shadow-lg transition-all duration-300">
                  <CardHeader>
                    <CardTitle className="text-center text-[rgb(var(--text-primary))]">
                      Status Workflow
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex justify-center items-center space-x-4">
                      <Badge className="bg-blue-100 text-blue-800">New</Badge>
                      <span className="text-[rgb(var(--text-secondary))]">→</span>
                      <Badge className="bg-yellow-100 text-yellow-800">Seen</Badge>
                      <span className="text-[rgb(var(--text-secondary))]">→</span>
                      <Badge className="bg-orange-100 text-orange-800">In Review</Badge>
                      <span className="text-[rgb(var(--text-secondary))]">→</span>
                      <Badge className="bg-green-100 text-green-800">Resolved</Badge>
                    </div>
                    <p className="text-center text-[rgb(var(--text-secondary))] mt-4">
                      Track feedback from submission to resolution with our clear status workflow
                    </p>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </div>
  )
}

export default function Index() {
  return (
    <ThemeProvider>
      <MainContent />
    </ThemeProvider>
  )
}