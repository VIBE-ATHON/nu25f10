import React, { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { ChevronUp, ChevronDown, Search, Clock, User, Tag } from 'lucide-react'
import { dbClient, getUserSession } from '../lib/supabase'
import { FeedbackSubmission } from '../lib/database.types'
import { getFeedbackFromStorage, saveFeedbackToStorage, getUserVotesFromStorage, saveUserVotesToStorage } from '../lib/mockData'
import { toast } from 'sonner'

export const FeedbackFeed: React.FC = () => {
  const [feedback, setFeedback] = useState<FeedbackSubmission[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [audienceFilter, setAudienceFilter] = useState<string>('all')
  const [categoryFilter, setCategoryFilter] = useState<string>('all')
  const [sortBy, setSortBy] = useState<string>('votes')
  const [userVotes, setUserVotes] = useState<Record<string, 'upvote' | 'downvote'>>({})

  useEffect(() => {
    fetchFeedback()
    fetchUserVotes()
  }, [])

  const fetchFeedback = async () => {
    try {
      setLoading(true)
      
      // Use localStorage data directly for immediate response
      const data = getFeedbackFromStorage()
      
      let filteredData = [...data]
      
      // Apply filters
      if (audienceFilter !== 'all') {
        filteredData = filteredData.filter(item => item.audience === audienceFilter)
      }
      if (categoryFilter !== 'all') {
        filteredData = filteredData.filter(item => item.category === categoryFilter)
      }
      if (searchTerm) {
        filteredData = filteredData.filter(item =>
          item.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          item.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
          item.tags?.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
        )
      }

      // Apply sorting
      if (sortBy === 'votes') {
        filteredData.sort((a, b) => b.votes - a.votes)
      } else {
        filteredData.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
      }

      setFeedback(filteredData)
    } catch (error) {
      console.error('Error fetching feedback:', error)
      toast.error('Failed to load feedback')
    } finally {
      setLoading(false)
    }
  }

  const fetchUserVotes = () => {
    const votes = getUserVotesFromStorage()
    setUserVotes(votes)
  }

  useEffect(() => {
    fetchFeedback()
  }, [searchTerm, audienceFilter, categoryFilter, sortBy])

  const handleVote = async (feedbackId: string, voteType: 'upvote' | 'downvote') => {
    try {
      const currentVote = userVotes[feedbackId]
      const allFeedback = getFeedbackFromStorage()
      const currentFeedback = allFeedback.find(f => f.id === feedbackId)
      
      if (!currentFeedback) return

      let newVotes = currentFeedback.votes
      let updatedUserVotes = { ...userVotes }

      if (currentVote === voteType) {
        // Remove vote
        delete updatedUserVotes[feedbackId]
        newVotes += currentVote === 'upvote' ? -1 : 1
      } else if (currentVote) {
        // Change vote
        updatedUserVotes[feedbackId] = voteType
        newVotes += voteType === 'upvote' ? 2 : -2
      } else {
        // Add new vote
        updatedUserVotes[feedbackId] = voteType
        newVotes += voteType === 'upvote' ? 1 : -1
      }

      // Update feedback data
      const updatedFeedback = allFeedback.map(f => 
        f.id === feedbackId ? { ...f, votes: newVotes } : f
      )
      
      saveFeedbackToStorage(updatedFeedback)
      saveUserVotesToStorage(updatedUserVotes)
      setUserVotes(updatedUserVotes)
      
      // Refresh the display
      fetchFeedback()
      
      toast.success('Vote registered successfully!')
    } catch (error) {
      console.error('Error voting:', error)
      toast.error('Failed to register vote')
    }
  }

  const getStatusColor = (status: string) => {
    const colors = {
      New: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
      Seen: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
      InReview: 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200',
      Resolved: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
    }
    return colors[status as keyof typeof colors] || colors.New
  }

  const getCategoryColor = (category: string) => {
    const colors = {
      Complaint: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
      Suggestion: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
      Idea: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
      Praise: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
      Other: 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
    }
    return colors[category as keyof typeof colors] || colors.Other
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[rgb(var(--accent))]"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Search and Filters */}
      <Card className="backdrop-blur-sm bg-[rgb(var(--card-bg))] border-[rgb(var(--border))]">
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-[rgb(var(--text-secondary))]" />
              <Input
                placeholder="Search by title, content, or tags..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-[rgb(var(--bg-secondary))] border-[rgb(var(--border))] text-[rgb(var(--text-primary))]"
              />
            </div>
            <Select value={audienceFilter} onValueChange={setAudienceFilter}>
              <SelectTrigger className="w-full md:w-40 bg-[rgb(var(--bg-secondary))] border-[rgb(var(--border))] text-[rgb(var(--text-primary))]">
                <SelectValue placeholder="Audience" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Audiences</SelectItem>
                <SelectItem value="Faculty">Faculty</SelectItem>
                <SelectItem value="General">General</SelectItem>
              </SelectContent>
            </Select>
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="w-full md:w-40 bg-[rgb(var(--bg-secondary))] border-[rgb(var(--border))] text-[rgb(var(--text-primary))]">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="Complaint">Complaints</SelectItem>
                <SelectItem value="Suggestion">Suggestions</SelectItem>
                <SelectItem value="Idea">Ideas</SelectItem>
                <SelectItem value="Praise">Praise</SelectItem>
                <SelectItem value="Other">Other</SelectItem>
              </SelectContent>
            </Select>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-full md:w-40 bg-[rgb(var(--bg-secondary))] border-[rgb(var(--border))] text-[rgb(var(--text-primary))]">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="votes">Most Voted</SelectItem>
                <SelectItem value="created_at">Most Recent</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Feedback Cards */}
      <div className="grid gap-4">
        {feedback.map((item) => (
          <Card key={item.id} className="backdrop-blur-sm bg-[rgb(var(--card-bg))] border-[rgb(var(--border))] hover:shadow-lg transition-all duration-300 hover:scale-[1.01]">
            <CardHeader className="pb-3">
              <div className="flex justify-between items-start gap-4">
                <div className="flex-1">
                  <h3 className="font-semibold text-[rgb(var(--text-primary))] mb-2">{item.title}</h3>
                  <div className="flex flex-wrap gap-2 mb-2">
                    {item.category && (
                      <Badge className={getCategoryColor(item.category)}>{item.category}</Badge>
                    )}
                    <Badge className={getStatusColor(item.status)}>{item.status}</Badge>
                    {item.audience && (
                      <Badge variant="outline" className="border-[rgb(var(--border))] text-[rgb(var(--text-secondary))]">
                        <User className="h-3 w-3 mr-1" />
                        {item.audience}
                      </Badge>
                    )}
                    {item.impact && (
                      <Badge variant="outline" className="border-[rgb(var(--border))] text-[rgb(var(--text-secondary))]">
                        {item.impact}
                      </Badge>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleVote(item.id, 'upvote')}
                    className={`hover:bg-green-100 hover:text-green-700 transition-all duration-200 hover:scale-110 ${
                      userVotes[item.id] === 'upvote' ? 'bg-green-100 text-green-700' : ''
                    }`}
                  >
                    <ChevronUp className="h-4 w-4" />
                  </Button>
                  <span className="font-medium text-[rgb(var(--text-primary))] min-w-8 text-center">
                    {item.votes}
                  </span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleVote(item.id, 'downvote')}
                    className={`hover:bg-red-100 hover:text-red-700 transition-all duration-200 hover:scale-110 ${
                      userVotes[item.id] === 'downvote' ? 'bg-red-100 text-red-700' : ''
                    }`}
                  >
                    <ChevronDown className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-[rgb(var(--text-secondary))] mb-4 leading-relaxed">{item.content}</p>
              
              {item.tags && item.tags.length > 0 && (
                <div className="flex flex-wrap gap-1 mb-3">
                  {item.tags.map((tag, index) => (
                    <Badge key={index} variant="secondary" className="text-xs">
                      <Tag className="h-3 w-3 mr-1" />
                      {tag}
                    </Badge>
                  ))}
                </div>
              )}

              {item.ai_suggested_fix && (
                <div className="bg-[rgb(var(--bg-secondary))] p-3 rounded border-l-4 border-[rgb(var(--accent))]">
                  <p className="text-sm font-medium text-[rgb(var(--text-primary))] mb-1">AI Suggested Fix:</p>
                  <p className="text-sm text-[rgb(var(--text-secondary))] italic">{item.ai_suggested_fix}</p>
                </div>
              )}

              <div className="flex items-center justify-between mt-4 pt-3 border-t border-[rgb(var(--border))]">
                <div className="flex items-center gap-2 text-sm text-[rgb(var(--text-secondary))]">
                  <Clock className="h-4 w-4" />
                  {new Date(item.created_at).toLocaleDateString()}
                </div>
                {item.sentiment && (
                  <Badge variant="outline" className="border-[rgb(var(--border))] text-[rgb(var(--text-secondary))]">
                    {item.sentiment}
                  </Badge>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {feedback.length === 0 && (
        <Card className="backdrop-blur-sm bg-[rgb(var(--card-bg))] border-[rgb(var(--border))]">
          <CardContent className="py-12 text-center">
            <p className="text-[rgb(var(--text-secondary))] text-lg">No feedback found matching your criteria.</p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}