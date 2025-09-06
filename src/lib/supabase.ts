import { createClient } from '@supabase/supabase-js'
import { Database, FeedbackSubmission } from './database.types'
import { getFeedbackFromStorage, saveFeedbackToStorage, mockFeedbackData, generateMockAnalytics } from './mockData'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://placeholder.supabase.co'
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'placeholder-key'

export const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey)

// Check if we're using mock data (when Supabase is not configured)
const isUsingMockData = supabaseUrl === 'https://placeholder.supabase.co'

// Generate or retrieve user session for anonymous voting
export const getUserSession = (): string => {
  let sessionId = localStorage.getItem('user_session_id')
  if (!sessionId) {
    sessionId = `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
    localStorage.setItem('user_session_id', sessionId)
  }
  return sessionId
}

// Mock Supabase-like API for local development
export const mockSupabase = {
  from: (table: string) => ({
    select: (columns = '*') => ({
      order: (column: string, options?: { ascending?: boolean }) => ({
        eq: (column: string, value: any) => mockSupabase.from(table).select(columns),
        then: (callback: (result: { data: any[], error: null }) => void) => {
          setTimeout(() => {
            const data = getFeedbackFromStorage()
            callback({ data, error: null })
          }, 100)
        }
      }),
      eq: (column: string, value: any) => ({
        then: (callback: (result: { data: any[], error: null }) => void) => {
          setTimeout(() => {
            const data = getFeedbackFromStorage()
            callback({ data, error: null })
          }, 100)
        }
      }),
      then: (callback: (result: { data: any[], error: null }) => void) => {
        setTimeout(() => {
          const data = getFeedbackFromStorage()
          callback({ data, error: null })
        }, 100)
      }
    }),
    insert: (data: any) => ({
      then: (callback: (result: { data: any, error: null }) => void) => {
        setTimeout(() => {
          const existingData = getFeedbackFromStorage()
          const newItem = {
            ...data,
            id: Date.now().toString(),
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString()
          }
          const updatedData = [newItem, ...existingData]
          saveFeedbackToStorage(updatedData)
          callback({ data: newItem, error: null })
        }, 100)
      }
    }),
    update: (data: any) => ({
      eq: (column: string, value: any) => ({
        then: (callback: (result: { data: any, error: null }) => void) => {
          setTimeout(() => {
            const existingData = getFeedbackFromStorage()
            const updatedData = existingData.map(item => 
              item.id === value ? { ...item, ...data, updated_at: new Date().toISOString() } : item
            )
            saveFeedbackToStorage(updatedData)
            callback({ data: updatedData.find(item => item.id === value), error: null })
          }, 100)
        }
      })
    }),
    upsert: (data: any) => ({
      then: (callback: (result: { data: any, error: null }) => void) => {
        setTimeout(() => {
          callback({ data, error: null })
        }, 100)
      }
    }),
    delete: () => ({
      eq: (column: string, value: any) => ({
        then: (callback: (result: { data: any, error: null }) => void) => {
          setTimeout(() => {
            callback({ data: null, error: null })
          }, 100)
        }
      })
    })
  }),
  channel: (name: string) => ({
    on: (event: string, options: any, callback: () => void) => ({
      subscribe: () => ({
        unsubscribe: () => {}
      })
    })
  }),
  functions: {
    invoke: (functionName: string, options: any) => {
      return new Promise((resolve) => {
        setTimeout(() => {
          // Mock AI classification
          const content = options.body?.content || ''
          resolve({
            data: {
              category: content.toLowerCase().includes('problem') || content.toLowerCase().includes('issue') ? 'Complaint' : 'Suggestion',
              audience: content.toLowerCase().includes('faculty') ? 'Faculty' : 'General',
              sentiment: content.toLowerCase().includes('great') || content.toLowerCase().includes('excellent') ? 'Positive' : 
                        content.toLowerCase().includes('bad') || content.toLowerCase().includes('problem') ? 'Negative' : 'Neutral',
              tags: content.toLowerCase().split(' ').filter(word => word.length > 4).slice(0, 3),
              impact: content.toLowerCase().includes('urgent') || content.toLowerCase().includes('quick') ? 'QuickFix' : 'NeedsReview',
              title: content.slice(0, 50) + (content.length > 50 ? '...' : ''),
              suggestedFix: content.toLowerCase().includes('complaint') || content.toLowerCase().includes('problem') ? 
                'Consider implementing a systematic approach to address this issue and gather additional feedback from stakeholders.' : null
            },
            error: null
          })
        }, 500)
      })
    }
  }
}

// AI Classification service
export const classifyFeedback = async (content: string) => {
  try {
    if (isUsingMockData) {
      const result = await mockSupabase.functions.invoke('classify-feedback', {
        body: { content }
      })
      return result.data
    }

    const { data, error } = await supabase.functions.invoke('classify-feedback', {
      body: { content }
    })
    
    if (error) throw error
    return data
  } catch (error) {
    console.error('AI classification failed:', error)
    // Fallback classification
    return {
      category: 'Other',
      audience: 'General',
      sentiment: 'Neutral',
      tags: ['general'],
      impact: 'NeedsReview',
      title: content.slice(0, 30).trim() + '...',
      suggestedFix: null
    }
  }
}

// Export the appropriate client based on configuration
export const dbClient = isUsingMockData ? mockSupabase : supabase