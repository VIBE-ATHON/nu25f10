# MVP Suggestion Platform - Implementation TODO

## Core Files to Create (Max 8 files)

### 1. Database & Types
- `src/lib/database.types.ts` - TypeScript interfaces for database schema
- `src/lib/supabase.ts` - Supabase client configuration

### 2. Core Components
- `src/components/FeedbackSubmissionForm.tsx` - Anonymous feedback form with AI classification
- `src/components/FeedbackFeed.tsx` - Public feed with voting, search, filtering, sorting
- `src/components/FacultyDashboard.tsx` - Analytics dashboard with 5 charts and status management

### 3. Theme & UI System
- `src/components/ThemeProvider.tsx` - 6-theme system with interactive gradient backgrounds
- `src/components/InteractiveBackground.tsx` - Dynamic gradient background responding to mouse

### 4. Main Application
- `src/pages/Index.tsx` - Main application layout and routing

## Key Features Implementation:

### Anonymous Feedback System
- Form validation and submission
- AI classification integration (category, audience, sentiment, tags, impact, title)
- AI suggested fix generation for complaints/suggestions

### Public Feed
- Display all feedback with title, content, tags, category, sentiment, impact, status
- Upvote/downvote system (anonymous, session-based)
- Search by tag/title, filter by Faculty/General
- Sort by votes (descending)

### Theme System (6 themes)
1. Light - Clean whites, soft grays, blue accents
2. Dark - Deep blacks, charcoal grays, cyan accents
3. Solarized - Ethan Schoonover's color palette
4. Pastel - Soft pinks, blues, greens
5. High Contrast - Maximum accessibility
6. Gradient Dynamic - Interactive animated gradients

### Interactive Background
- Mouse-responsive gradient animations
- Smooth color transitions
- Performance-optimized rendering
- Theme-aware color schemes

### Faculty Dashboard
- 5 Analytics Charts:
  1. Line chart: feedback volume over time
  2. Pie chart: category breakdown
  3. Bar chart: top tags
  4. Sentiment distribution chart
  5. QuickFix-only filter view
- Status management (New → Seen → InReview → Resolved)
- Real-time updates

### UI/UX Enhancements
- Hover animations (scale, ripple, glow effects)
- Smooth transitions and micro-interactions
- Responsive design for all screen sizes
- Accessibility features (WCAG compliance)

## Implementation Priority:
1. Database setup and types
2. Theme system with interactive background
3. Feedback submission form
4. Public feed with voting
5. Faculty dashboard with analytics
6. Polish and animations