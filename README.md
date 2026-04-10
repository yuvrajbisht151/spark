# SPARK - Student Idea Submission Platform

A modern, dark-themed web platform for students to submit, discover, and upvote innovative startup ideas. Built with Next.js 15 and Tailwind CSS.

## Overview

SPARK (Student Platform for Aspiring and Rising Knowledge) enables students to:
- Submit their startup ideas with detailed descriptions
- Browse and discover ideas from fellow students
- Upvote promising ideas to help them gain traction
- Track ideas through stages: New → Validated → Funded

## Features

### Homepage (`/`)
- Hero section with animated gradient "SPARK" title and tagline "From idea to funded startup"
- Platform statistics (total ideas, upvotes, funded startups)
- "How It Works" section explaining the 3-step process
- Navigation to Ideas Explorer and Submit pages
- Ambient purple/blue gradient glow effects

### Ideas Explorer (`/ideas`)

#### Trending Bar
- Displays hot ideas gaining momentum with fire icons
- "Gaining momentum" badges for trending ideas

#### Three Tabs
- **New Ideas (Blue)** - Recently submitted ideas with public discussion
- **Validated (Purple)** - Ideas approved by mentors with expert opinions
- **Funded (Gold)** - Successfully funded startups with performance stats

#### Category Filters
All, Education, Health, FinTech, Business, Sustainability, Technology

#### Discussion System (All Stages)
- Public discussion thread below each card when expanded
- Comment input with "Share your thoughts on this idea..." placeholder
- User avatars with initials
- Username and timestamp display
- Like button on each comment
- "View all discussions" button (shows max 3 by default)
- Light purple left border to distinguish from card body

#### Expert Opinion Section (Validated & Funded)
- Gold "Expert" badge next to expert names
- Verified checkmark icon
- Expert designation (e.g., "Mentor - IIT Delhi", "VC Investor")
- Structured feedback notes
- Dark gold background (`#1a1500`) for expert comment cards
- "Only verified experts can post here" lock notice

#### Performance Dashboard (Funded Only)
- **Funding Progress Bar**: Shows "₹50,000 received of ₹2,00,000 goal" with animated gold progress
- **4 Metric Cards** (2x2 grid):
  - Monthly Active Users (with trend arrow)
  - Revenue Generated (in ₹)
  - Team Size
  - Milestones Completed (e.g., 3/5 with progress bar)
- **Growth Chart**: 6-month line chart using Recharts
- **Journey Timeline**: Idea Submitted → Validated → Funded → Launched with dates and checkmarks
- **Latest Update**: Founder's most recent progress post

### Submit Idea (`/submit`)

#### 4-Step Wizard
1. **Basic Info**: Title, category dropdown, one-line pitch
2. **Details**: Full description, problem statement, target audience, current stage
3. **Documents** (New): Supporting document upload section
4. **Review**: Preview card with terms acceptance

#### Document Upload Section (Step 3)
- Drag and drop upload area with dashed purple border
- Upload cloud icon
- "Drag & drop your files here" or "Browse Files" option
- Supported formats: PDF, DOC, DOCX, PPT
- Max file size: 10MB per file, max 3 files
- File card shows:
  - File type icon (PDF/DOC/PPT with color coding)
  - File name and size
  - Upload progress bar
  - Remove file (X) button

#### Patent Upload Option
- Toggle switch to enable patent fields
- Patent Number input (optional)
- Patent Status dropdown: Filed, Granted, Pending, Not Filed
- Patent badge appears on idea card after submission

#### AI Analysis Popup
- Animated loading state with bouncing dots
- Viability score out of 10 with progress bar
- 3 AI feedback points with checkmarks
- Patent badge displayed if applicable

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui
- **Charts**: Recharts
- **Icons**: Lucide React
- **Language**: TypeScript

## Color Palette

| Color | Hex | Usage |
|-------|-----|-------|
| Background | `#0a0a0a` | Main background |
| Card | `#111111` | Card backgrounds |
| Primary (Purple) | `#7C3AED` | Primary actions, validated stage |
| Accent (Blue) | `#3B82F6` | Secondary actions, new ideas |
| Gold | `#F59E0B` | Funded stage, expert badges |
| Expert Card BG | `#1a1500` | Expert opinion card background |
| Border | `#262626` | Borders and dividers |
| Muted Text | `#a1a1aa` | Secondary text |

## Project Structure

```
spark-platform/
├── app/
│   ├── globals.css          # Global styles and theme variables
│   ├── layout.tsx           # Root layout with metadata
│   ├── page.tsx             # Homepage
│   ├── ideas/
│   │   └── page.tsx         # Ideas Explorer with discussions & stats
│   └── submit/
│       └── page.tsx         # 4-step submission wizard with uploads
├── components/
│   ├── ui/                  # shadcn/ui components
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── badge.tsx
│   │   ├── input.tsx
│   │   ├── textarea.tsx
│   │   ├── select.tsx
│   │   ├── checkbox.tsx
│   │   ├── switch.tsx
│   │   └── ...
│   ├── hero-section.tsx     # Homepage hero component
│   ├── spark-header.tsx     # Navigation header
│   ├── spark-idea-card.tsx  # Idea card component
│   ├── submission-form.tsx  # Idea submission form
│   └── category-filter.tsx  # Category filter pills
├── lib/
│   └── utils.ts             # Utility functions (cn helper)
├── package.json
└── tsconfig.json
```

## Installation

### Prerequisites
- Node.js 18.17 or later
- npm, yarn, or pnpm

### Steps

1. **Extract the project** (if downloaded as ZIP):
   ```bash
   unzip spark-platform.zip
   cd spark-platform
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   ```

4. **Open in browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |

## Pages Overview

| Route | Description |
|-------|-------------|
| `/` | Homepage with hero, stats, and how-it-works |
| `/ideas` | Browse ideas with discussions, expert opinions, and performance stats |
| `/submit` | 4-step submission wizard with document uploads |

## Key Features by Tab

### New Ideas Tab
- Basic idea cards with upvotes
- Public discussion section
- Comment with likes

### Validated Tab
- All features from New Ideas
- Expert Opinion section with:
  - Gold badges for experts
  - Verified checkmarks
  - Expert designations
  - Structured feedback

### Funded Tab
- All features from Validated
- Performance Dashboard with:
  - Funding progress bar
  - 4 metric cards
  - Growth chart (Recharts)
  - Journey timeline
  - Latest founder update

## Component API

### Discussion Section
```tsx
interface Comment {
  id: string
  userName: string
  initials: string
  text: string
  timestamp: string
  likes: number
  hasLiked?: boolean
}
```

### Expert Comment
```tsx
interface ExpertComment {
  id: string
  expertName: string
  initials: string
  designation: string  // e.g., "Mentor - IIT Delhi"
  feedback: string
  timestamp: string
}
```

### Funding Stats
```tsx
interface FundingStats {
  received: number
  goal: number
  mau: number
  mauTrend: "up" | "down"
  revenue: string
  teamSize: number
  milestonesCompleted: number
  totalMilestones: number
  timeline: { stage: string; date: string; completed: boolean }[]
  latestUpdate: { text: string; date: string }
  growthData: { month: string; value: number }[]
}
```

### Uploaded File
```tsx
interface UploadedFile {
  id: string
  name: string
  size: string
  type: "pdf" | "doc" | "ppt"
  progress: number
}
```

## Customization

### Changing Colors
Edit the CSS variables in `app/globals.css`:
```css
:root {
  --primary: #7C3AED;    /* Change primary purple */
  --accent: #3B82F6;     /* Change accent blue */
  --background: #0a0a0a; /* Change background */
}
```

### Adding Categories
Update the categories array in the respective page files:
```tsx
const categories = [
  'All',
  'Education',
  'Health',
  'FinTech',
  'YourNewCategory'
];
```

### Modifying Expert Card Styling
The expert opinion cards use a dark gold background:
```tsx
className="rounded-lg border border-[#F59E0B]/20 bg-[#1a1500] p-4"
```

## Future Enhancements

- [ ] Database integration (Supabase/Neon) for persistent storage
- [ ] User authentication and profiles
- [ ] Real-time upvote updates
- [ ] File storage integration (Vercel Blob/S3)
- [ ] Mentor dashboard for idea validation
- [ ] Admin panel for platform management
- [ ] Email notifications for idea status changes
- [ ] Search functionality
- [ ] Social sharing features
- [ ] Expert verification system

## License

MIT License - feel free to use this project for educational or commercial purposes.

## Credits

Built with:
- [Next.js](https://nextjs.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [shadcn/ui](https://ui.shadcn.com/)
- [Recharts](https://recharts.org/)
- [Lucide Icons](https://lucide.dev/)

---

Created with v0 by Vercel
