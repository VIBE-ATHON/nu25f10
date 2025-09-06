import React, { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar } from 'recharts'
import { Calendar, TrendingUp, MessageSquare, Tag, Zap, Eye, Clock, CheckCircle } from 'lucide-react'
import { FeedbackSubmission, AnalyticsData } from '../lib/database.types'
import { getFeedbackFromStorage, saveFeedbackToStorage, generateMockAnalytics } from '../lib/mockData'
import { toast } from 'sonner'

export const FacultyDashboard: React.FC = () => {
  const [feedback, setFeedback] = useState<FeedbackSubmission[]>([])
  const [analytics, setAnalytics] = useState<AnalyticsData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchFeedback()
    fetchAnalytics()
  }, [])

  const fetchFeedback = () => {
    try {
      const data = getFeedbackFromStorage()
      setFeedback(data)
    } catch (error) {
      console.error('Error fetching feedback:', error)
      toast.error('Failed to load feedback')
    }
  }

  const fetchAnalytics = () => {
    try {
      const feedbackData = getFeedbackFromStorage()
      const analyticsData = generateMockAnalytics(feedbackData)
      setAnalytics(analyticsData)
    } catch (error) {
      console.error('Error fetching analytics:', error)
      toast.error('Failed to load analytics')
    } finally {
      setLoading(false)
    }
  }

  const updateFeedbackStatus = (id: string, status: 'New' | 'Seen' | 'InReview' | 'Resolved') => {
    try {
      const allFeedback = getFeedbackFromStorage()
      const updatedFeedback = allFeedback.map(f => 
        f.id === id ? { ...f, status, updated_at: new Date().toISOString() } : f
      )
      
      saveFeedbackToStorage(updatedFeedback)
      setFeedback(updatedFeedback)
      toast.success('Status updated successfully')
    } catch (error) {
      console.error('Error updating status:', error)
      toast.error('Failed to update status')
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

  const COLORS = ['#8884d8', '#82ca9d', '#ffc658', '#ff7c7c', '#8dd1e1']

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[rgb(var(--accent))]"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="backdrop-blur-sm bg-[rgb(var(--card-bg))] border-[rgb(var(--border))]">
          <CardContent className="p-6">
            <div className="flex items-center">
              <MessageSquare className="h-8 w-8 text-[rgb(var(--accent))]" />
              <div className="ml-4">
                <p className="text-sm font-medium text-[rgb(var(--text-secondary))]">Total Feedback</p>
                <p className="text-2xl font-bold text-[rgb(var(--text-primary))]">{feedback.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="backdrop-blur-sm bg-[rgb(var(--card-bg))] border-[rgb(var(--border))]">
          <CardContent className="p-6">
            <div className="flex items-center">
              <Eye className="h-8 w-8 text-yellow-500" />
              <div className="ml-4">
                <p className="text-sm font-medium text-[rgb(var(--text-secondary))]">New Items</p>
                <p className="text-2xl font-bold text-[rgb(var(--text-primary))]">
                  {feedback.filter(f => f.status === 'New').length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="backdrop-blur-sm bg-[rgb(var(--card-bg))] border-[rgb(var(--border))]">
          <CardContent className="p-6">
            <div className="flex items-center">
              <Clock className="h-8 w-8 text-orange-500" />
              <div className="ml-4">
                <p className="text-sm font-medium text-[rgb(var(--text-secondary))]">In Review</p>
                <p className="text-2xl font-bold text-[rgb(var(--text-primary))]">
                  {feedback.filter(f => f.status === 'InReview').length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="backdrop-blur-sm bg-[rgb(var(--card-bg))] border-[rgb(var(--border))]">
          <CardContent className="p-6">
            <div className="flex items-center">
              <CheckCircle className="h-8 w-8 text-green-500" />
              <div className="ml-4">
                <p className="text-sm font-medium text-[rgb(var(--text-secondary))]">Resolved</p>
                <p className="text-2xl font-bold text-[rgb(var(--text-primary))]">
                  {feedback.filter(f => f.status === 'Resolved').length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Analytics Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Volume Over Time */}
        <Card className="backdrop-blur-sm bg-[rgb(var(--card-bg))] border-[rgb(var(--border))]">
          <CardHeader>
            <CardTitle className="text-[rgb(var(--text-primary))] flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Feedback Volume (Last 30 Days)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={analytics?.volumeOverTime}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgb(var(--border))" />
                <XAxis dataKey="date" stroke="rgb(var(--text-secondary))" />
                <YAxis stroke="rgb(var(--text-secondary))" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'rgb(var(--card-bg))', 
                    border: '1px solid rgb(var(--border))',
                    color: 'rgb(var(--text-primary))'
                  }} 
                />
                <Line type="monotone" dataKey="count" stroke="rgb(var(--accent))" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Category Breakdown */}
        <Card className="backdrop-blur-sm bg-[rgb(var(--card-bg))] border-[rgb(var(--border))]">
          <CardHeader>
            <CardTitle className="text-[rgb(var(--text-primary))] flex items-center gap-2">
              <MessageSquare className="h-5 w-5" />
              Category Breakdown
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={analytics?.categoryBreakdown}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="count"
                >
                  {analytics?.categoryBreakdown.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'rgb(var(--card-bg))', 
                    border: '1px solid rgb(var(--border))',
                    color: 'rgb(var(--text-primary))'
                  }} 
                />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Top Tags */}
        <Card className="backdrop-blur-sm bg-[rgb(var(--card-bg))] border-[rgb(var(--border))]">
          <CardHeader>
            <CardTitle className="text-[rgb(var(--text-primary))] flex items-center gap-2">
              <Tag className="h-5 w-5" />
              Top Tags
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={analytics?.topTags}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgb(var(--border))" />
                <XAxis dataKey="tag" stroke="rgb(var(--text-secondary))" />
                <YAxis stroke="rgb(var(--text-secondary))" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'rgb(var(--card-bg))', 
                    border: '1px solid rgb(var(--border))',
                    color: 'rgb(var(--text-primary))'
                  }} 
                />
                <Bar dataKey="count" fill="rgb(var(--accent))" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Sentiment Distribution */}
        <Card className="backdrop-blur-sm bg-[rgb(var(--card-bg))] border-[rgb(var(--border))]">
          <CardHeader>
            <CardTitle className="text-[rgb(var(--text-primary))] flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Sentiment Distribution
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={analytics?.sentimentDistribution}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="count"
                >
                  {analytics?.sentimentDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'rgb(var(--card-bg))', 
                    border: '1px solid rgb(var(--border))',
                    color: 'rgb(var(--text-primary))'
                  }} 
                />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* QuickFix Items & Status Management */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="backdrop-blur-sm bg-[rgb(var(--card-bg))] border-[rgb(var(--border))]">
          <CardHeader>
            <CardTitle className="text-[rgb(var(--text-primary))] flex items-center gap-2">
              <Zap className="h-5 w-5" />
              QuickFix Items ({analytics?.quickFixItems.length || 0})
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {analytics?.quickFixItems.map((item) => (
                <div key={item.id} className="p-3 bg-[rgb(var(--bg-secondary))] rounded border border-[rgb(var(--border))]">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-medium text-[rgb(var(--text-primary))] text-sm">{item.title}</h4>
                    <Badge className={getStatusColor(item.status)} variant="secondary">
                      {item.status}
                    </Badge>
                  </div>
                  <p className="text-xs text-[rgb(var(--text-secondary))] mb-2 line-clamp-2">{item.content}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-[rgb(var(--text-secondary))]">
                      {new Date(item.created_at).toLocaleDateString()}
                    </span>
                    <Select 
                      value={item.status} 
                      onValueChange={(value) => updateFeedbackStatus(item.id, value as 'New' | 'Seen' | 'InReview' | 'Resolved')}
                    >
                      <SelectTrigger className="w-24 h-6 text-xs">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="New">New</SelectItem>
                        <SelectItem value="Seen">Seen</SelectItem>
                        <SelectItem value="InReview">In Review</SelectItem>
                        <SelectItem value="Resolved">Resolved</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              ))}
              {(!analytics?.quickFixItems || analytics.quickFixItems.length === 0) && (
                <p className="text-[rgb(var(--text-secondary))] text-center py-8">No QuickFix items found</p>
              )}
            </div>
          </CardContent>
        </Card>

        <Card className="backdrop-blur-sm bg-[rgb(var(--card-bg))] border-[rgb(var(--border))]">
          <CardHeader>
            <CardTitle className="text-[rgb(var(--text-primary))] flex items-center gap-2">
              <MessageSquare className="h-5 w-5" />
              Recent Feedback
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {feedback.slice(0, 10).map((item) => (
                <div key={item.id} className="p-3 bg-[rgb(var(--bg-secondary))] rounded border border-[rgb(var(--border))]">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-medium text-[rgb(var(--text-primary))] text-sm">{item.title}</h4>
                    <Badge className={getStatusColor(item.status)} variant="secondary">
                      {item.status}
                    </Badge>
                  </div>
                  <p className="text-xs text-[rgb(var(--text-secondary))] mb-2 line-clamp-2">{item.content}</p>
                  <div className="flex justify-between items-center">
                    <div className="flex gap-1">
                      {item.category && (
                        <Badge variant="outline" className="text-xs px-1 py-0">
                          {item.category}
                        </Badge>
                      )}
                      <span className="text-xs text-[rgb(var(--text-secondary))]">
                        {item.votes} votes
                      </span>
                    </div>
                    <Select 
                      value={item.status} 
                      onValueChange={(value) => updateFeedbackStatus(item.id, value as 'New' | 'Seen' | 'InReview' | 'Resolved')}
                    >
                      <SelectTrigger className="w-24 h-6 text-xs">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="New">New</SelectItem>
                        <SelectItem value="Seen">Seen</SelectItem>
                        <SelectItem value="InReview">In Review</SelectItem>
                        <SelectItem value="Resolved">Resolved</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}