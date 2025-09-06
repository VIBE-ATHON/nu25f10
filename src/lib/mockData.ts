import { FeedbackSubmission, AnalyticsData } from './database.types'

// Mock data for demonstration
export const mockFeedbackData: FeedbackSubmission[] = [
  {
    id: '1',
    content: 'The cafeteria food quality has declined significantly. Students are complaining about cold meals and limited healthy options.',
    title: 'Cafeteria Food Quality Issues',
    category: 'Complaint',
    audience: 'Faculty',
    sentiment: 'Negative',
    tags: ['cafeteria', 'food', 'quality', 'health'],
    impact: 'QuickFix',
    votes: 15,
    status: 'New',
    ai_suggested_fix: 'Implement a food temperature monitoring system and expand healthy meal options. Consider student feedback surveys for menu planning.',
    created_at: '2025-09-05T10:30:00Z',
    updated_at: '2025-09-05T10:30:00Z'
  },
  {
    id: '2',
    content: 'We need more study spaces in the library. During exam periods, students struggle to find quiet places to study.',
    title: 'Insufficient Library Study Spaces',
    category: 'Suggestion',
    audience: 'Faculty',
    sentiment: 'Neutral',
    tags: ['library', 'study', 'space', 'exams'],
    impact: 'LongTerm',
    votes: 23,
    status: 'InReview',
    ai_suggested_fix: 'Consider extending library hours and creating additional quiet study zones. Explore partnerships with other campus buildings for temporary study spaces.',
    created_at: '2025-09-04T14:15:00Z',
    updated_at: '2025-09-04T14:15:00Z'
  },
  {
    id: '3',
    content: 'The new online portal is fantastic! It makes course registration so much easier and faster.',
    title: 'Excellent New Online Portal',
    category: 'Praise',
    audience: 'General',
    sentiment: 'Positive',
    tags: ['portal', 'registration', 'technology', 'improvement'],
    impact: 'NeedsReview',
    votes: 8,
    status: 'Resolved',
    ai_suggested_fix: null,
    created_at: '2025-09-03T09:45:00Z',
    updated_at: '2025-09-03T09:45:00Z'
  },
  {
    id: '4',
    content: 'What if we had a mobile app for campus services? It could include maps, dining menus, event schedules, and more.',
    title: 'Campus Services Mobile App Idea',
    category: 'Idea',
    audience: 'General',
    sentiment: 'Positive',
    tags: ['mobile', 'app', 'services', 'convenience'],
    impact: 'LongTerm',
    votes: 12,
    status: 'Seen',
    ai_suggested_fix: 'Conduct a feasibility study for mobile app development. Survey students for desired features and prioritize based on usage patterns.',
    created_at: '2025-09-02T16:20:00Z',
    updated_at: '2025-09-02T16:20:00Z'
  },
  {
    id: '5',
    content: 'The WiFi in the dormitories keeps disconnecting. This affects online classes and study sessions.',
    title: 'Dormitory WiFi Connection Issues',
    category: 'Complaint',
    audience: 'Faculty',
    sentiment: 'Negative',
    tags: ['wifi', 'dormitory', 'internet', 'connectivity'],
    impact: 'QuickFix',
    votes: 31,
    status: 'New',
    ai_suggested_fix: 'Upgrade WiFi infrastructure in dormitories and increase bandwidth capacity. Implement network monitoring tools for proactive maintenance.',
    created_at: '2025-09-01T11:10:00Z',
    updated_at: '2025-09-01T11:10:00Z'
  }
]

export const generateMockAnalytics = (feedbackData: FeedbackSubmission[]): AnalyticsData => {
  // Volume over time (last 30 days)
  const thirtyDaysAgo = new Date()
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30)
  
  const volumeData = Array.from({ length: 30 }, (_, i) => {
    const date = new Date(thirtyDaysAgo)
    date.setDate(date.getDate() + i)
    const dateStr = date.toISOString().split('T')[0]
    // Generate some realistic data
    const count = Math.floor(Math.random() * 5) + (i > 20 ? 2 : 0)
    return { date: dateStr, count }
  })

  // Category breakdown
  const categoryData = ['Complaint', 'Suggestion', 'Idea', 'Praise', 'Other'].map(category => ({
    category,
    count: feedbackData.filter(f => f.category === category).length
  }))

  // Top tags
  const tagCounts: Record<string, number> = {}
  feedbackData.forEach(f => {
    f.tags?.forEach(tag => {
      tagCounts[tag] = (tagCounts[tag] || 0) + 1
    })
  })
  const topTags = Object.entries(tagCounts)
    .sort(([,a], [,b]) => b - a)
    .slice(0, 10)
    .map(([tag, count]) => ({ tag, count }))

  // Sentiment distribution
  const sentimentData = ['Positive', 'Negative', 'Neutral'].map(sentiment => ({
    sentiment,
    count: feedbackData.filter(f => f.sentiment === sentiment).length
  }))

  // QuickFix items
  const quickFixItems = feedbackData.filter(f => f.impact === 'QuickFix')

  return {
    volumeOverTime: volumeData,
    categoryBreakdown: categoryData,
    topTags,
    sentimentDistribution: sentimentData,
    quickFixItems
  }
}

// LocalStorage functions
export const getFeedbackFromStorage = (): FeedbackSubmission[] => {
  const stored = localStorage.getItem('feedback_data')
  if (stored) {
    return JSON.parse(stored)
  }
  // Initialize with mock data
  localStorage.setItem('feedback_data', JSON.stringify(mockFeedbackData))
  return mockFeedbackData
}

export const saveFeedbackToStorage = (feedback: FeedbackSubmission[]) => {
  localStorage.setItem('feedback_data', JSON.stringify(feedback))
}

export const getUserVotesFromStorage = (): Record<string, 'upvote' | 'downvote'> => {
  const stored = localStorage.getItem('user_votes')
  return stored ? JSON.parse(stored) : {}
}

export const saveUserVotesToStorage = (votes: Record<string, 'upvote' | 'downvote'>) => {
  localStorage.setItem('user_votes', JSON.stringify(votes))
}