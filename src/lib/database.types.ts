export interface Database {
  public: {
    Tables: {
      feedback_submissions: {
        Row: {
          id: string
          content: string
          title: string | null
          category: 'Complaint' | 'Suggestion' | 'Idea' | 'Praise' | 'Other' | null
          audience: 'Faculty' | 'General' | null
          sentiment: 'Positive' | 'Negative' | 'Neutral' | null
          tags: string[] | null
          impact: 'QuickFix' | 'NeedsReview' | 'LongTerm' | null
          votes: number
          status: 'New' | 'Seen' | 'InReview' | 'Resolved'
          ai_suggested_fix: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          content: string
          title?: string | null
          category?: 'Complaint' | 'Suggestion' | 'Idea' | 'Praise' | 'Other' | null
          audience?: 'Faculty' | 'General' | null
          sentiment?: 'Positive' | 'Negative' | 'Neutral' | null
          tags?: string[] | null
          impact?: 'QuickFix' | 'NeedsReview' | 'LongTerm' | null
          votes?: number
          status?: 'New' | 'Seen' | 'InReview' | 'Resolved'
          ai_suggested_fix?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          content?: string
          title?: string | null
          category?: 'Complaint' | 'Suggestion' | 'Idea' | 'Praise' | 'Other' | null
          audience?: 'Faculty' | 'General' | null
          sentiment?: 'Positive' | 'Negative' | 'Neutral' | null
          tags?: string[] | null
          impact?: 'QuickFix' | 'NeedsReview' | 'LongTerm' | null
          votes?: number
          status?: 'New' | 'Seen' | 'InReview' | 'Resolved'
          ai_suggested_fix?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      feedback_votes: {
        Row: {
          id: string
          feedback_id: string
          user_session: string
          vote_type: 'upvote' | 'downvote'
          created_at: string
        }
        Insert: {
          id?: string
          feedback_id: string
          user_session: string
          vote_type: 'upvote' | 'downvote'
          created_at?: string
        }
        Update: {
          id?: string
          feedback_id?: string
          user_session?: string
          vote_type?: 'upvote' | 'downvote'
          created_at?: string
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
  }
}

export type FeedbackSubmission = Database['public']['Tables']['feedback_submissions']['Row']
export type FeedbackVote = Database['public']['Tables']['feedback_votes']['Row']

export interface AIClassification {
  category: 'Complaint' | 'Suggestion' | 'Idea' | 'Praise' | 'Other'
  audience: 'Faculty' | 'General'
  sentiment: 'Positive' | 'Negative' | 'Neutral'
  tags: string[]
  impact: 'QuickFix' | 'NeedsReview' | 'LongTerm'
  title: string
  suggestedFix?: string
}

export interface AnalyticsData {
  volumeOverTime: { date: string; count: number }[]
  categoryBreakdown: { category: string; count: number }[]
  topTags: { tag: string; count: number }[]
  sentimentDistribution: { sentiment: string; count: number }[]
  quickFixItems: FeedbackSubmission[]
}

export type ThemeType = 'light' | 'dark' | 'solarized' | 'pastel' | 'highContrast' | 'gradientDynamic'

export interface UserSession {
  id: string
  createdAt: number
}