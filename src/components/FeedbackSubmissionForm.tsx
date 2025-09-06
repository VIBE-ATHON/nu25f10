import React, { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Loader2, Send, Sparkles } from 'lucide-react'
import { classifyFeedback } from '../lib/supabase'
import { getFeedbackFromStorage, saveFeedbackToStorage } from '../lib/mockData'
import { AIClassification } from '../lib/database.types'
import { toast } from 'sonner'

interface FeedbackSubmissionFormProps {
  onSubmissionSuccess?: () => void
}

export const FeedbackSubmissionForm: React.FC<FeedbackSubmissionFormProps> = ({
  onSubmissionSuccess
}) => {
  const [content, setContent] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isClassifying, setIsClassifying] = useState(false)
  const [classification, setClassification] = useState<AIClassification | null>(null)

  const handleClassify = async () => {
    if (!content.trim() || content.length < 10) {
      toast.error('Please enter at least 10 characters for classification')
      return
    }

    setIsClassifying(true)
    try {
      const result = await classifyFeedback(content)
      setClassification(result)
      toast.success('Content classified successfully!')
    } catch (error) {
      toast.error('Failed to classify content. You can still submit.')
    } finally {
      setIsClassifying(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!content.trim()) {
      toast.error('Please enter your feedback')
      return
    }

    if (content.length < 10) {
      toast.error('Feedback must be at least 10 characters long')
      return
    }

    setIsSubmitting(true)

    try {
      // Get classification if not already done
      let finalClassification = classification
      if (!finalClassification) {
        finalClassification = await classifyFeedback(content)
      }

      // Get existing feedback and add new one
      const existingFeedback = getFeedbackFromStorage()
      const newFeedback = {
        id: Date.now().toString(),
        content: content.trim(),
        title: finalClassification.title,
        category: finalClassification.category,
        audience: finalClassification.audience,
        sentiment: finalClassification.sentiment,
        tags: finalClassification.tags,
        impact: finalClassification.impact,
        ai_suggested_fix: finalClassification.suggestedFix || null,
        votes: 0,
        status: 'New' as const,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      }

      const updatedFeedback = [newFeedback, ...existingFeedback]
      saveFeedbackToStorage(updatedFeedback)

      toast.success('Feedback submitted successfully!')
      
      // Reset form
      setContent('')
      setClassification(null)
      
      // Callback for parent component
      onSubmissionSuccess?.()
      
    } catch (error) {
      console.error('Submission error:', error)
      toast.error('Failed to submit feedback. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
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

  const getSentimentColor = (sentiment: string) => {
    const colors = {
      Positive: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
      Negative: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
      Neutral: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
    }
    return colors[sentiment as keyof typeof colors] || colors.Neutral
  }

  return (
    <Card className="w-full max-w-2xl mx-auto backdrop-blur-sm bg-[rgb(var(--card-bg))] shadow-[var(--shadow)] border-[rgb(var(--border))] transition-all duration-300 hover:shadow-lg">
      <CardHeader>
        <CardTitle className="text-[rgb(var(--text-primary))] flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-[rgb(var(--accent))]" />
          Submit Anonymous Feedback
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Textarea
              placeholder="Share your thoughts, suggestions, or concerns anonymously..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="min-h-32 resize-none bg-[rgb(var(--bg-secondary))] border-[rgb(var(--border))] text-[rgb(var(--text-primary))] placeholder:text-[rgb(var(--text-secondary))] focus:border-[rgb(var(--accent))] transition-colors"
              maxLength={2000}
            />
            <div className="flex justify-between items-center text-sm text-[rgb(var(--text-secondary))]">
              <span>{content.length}/2000 characters</span>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleClassify}
                disabled={isClassifying || content.length < 10}
                className="hover:bg-[rgb(var(--accent))] hover:text-white transition-all duration-200 hover:scale-105"
              >
                {isClassifying ? (
                  <Loader2 className="h-4 w-4 animate-spin mr-2" />
                ) : (
                  <Sparkles className="h-4 w-4 mr-2" />
                )}
                Preview AI Classification
              </Button>
            </div>
          </div>

          {classification && (
            <Card className="bg-[rgb(var(--bg-secondary))] border-[rgb(var(--border))]">
              <CardContent className="pt-4">
                <h4 className="font-medium text-[rgb(var(--text-primary))] mb-3">AI Classification Preview</h4>
                <div className="space-y-3">
                  <div>
                    <p className="text-sm font-medium text-[rgb(var(--text-primary))] mb-1">Title:</p>
                    <p className="text-sm text-[rgb(var(--text-secondary))]">{classification.title}</p>
                  </div>
                  
                  <div className="flex flex-wrap gap-2">
                    <Badge className={getCategoryColor(classification.category)}>
                      {classification.category}
                    </Badge>
                    <Badge className={getSentimentColor(classification.sentiment)}>
                      {classification.sentiment}
                    </Badge>
                    <Badge variant="outline" className="border-[rgb(var(--border))] text-[rgb(var(--text-secondary))]">
                      {classification.audience}
                    </Badge>
                    <Badge variant="outline" className="border-[rgb(var(--border))] text-[rgb(var(--text-secondary))]">
                      {classification.impact}
                    </Badge>
                  </div>

                  {classification.tags && classification.tags.length > 0 && (
                    <div>
                      <p className="text-sm font-medium text-[rgb(var(--text-primary))] mb-1">Tags:</p>
                      <div className="flex flex-wrap gap-1">
                        {classification.tags.map((tag, index) => (
                          <Badge key={index} variant="secondary" className="text-xs">
                            #{tag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}

                  {classification.suggestedFix && (
                    <div>
                      <p className="text-sm font-medium text-[rgb(var(--text-primary))] mb-1">AI Suggested Fix:</p>
                      <p className="text-sm text-[rgb(var(--text-secondary))] italic bg-[rgb(var(--bg-primary))] p-2 rounded border-l-4 border-[rgb(var(--accent))]">
                        {classification.suggestedFix}
                      </p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          )}

          <Button
            type="submit"
            disabled={isSubmitting || !content.trim() || content.length < 10}
            className="w-full bg-[rgb(var(--accent))] hover:bg-[rgb(var(--accent-hover))] text-white transition-all duration-200 hover:scale-[1.02] hover:shadow-lg"
          >
            {isSubmitting ? (
              <Loader2 className="h-4 w-4 animate-spin mr-2" />
            ) : (
              <Send className="h-4 w-4 mr-2" />
            )}
            {isSubmitting ? 'Submitting...' : 'Submit Feedback'}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}