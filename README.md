# Pelovibe - Peloton Instructor Recommendation App

A Next.js application that helps you discover your perfect Peloton instructor match based on your training preferences.

## Features

- **Smart Matching Algorithm**: Recommends instructors based on shared training styles
- **Searchable Dropdowns**: Easy-to-use interface with search functionality
- **Peloton-Inspired Design**: Dark theme with Peloton's signature red accent color
- **Mobile Responsive**: Optimized for use on phones and tablets
- **Real-time Validation**: Prevents duplicate selections and ensures valid inputs

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## How It Works

1. Select two instructors you love training with
2. Optionally select an instructor you don't vibe with (to exclude from results)
3. Click "Find My Instructors" to get your top 3 matches
4. Review recommendations based on shared training styles

## Project Structure

```
/app
  /layout.tsx       - Root layout with metadata
  /page.tsx         - Main page component
  /globals.css      - Global styles and animations
/components
  InstructorDropdown.tsx    - Searchable dropdown component
  RecommendationCard.tsx    - Card component for displaying recommendations
/lib
  instructors.ts    - Instructor data (25+ instructors)
  recommendation.ts - Matching algorithm logic
```

## Technologies Used

- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Lucide React** - Icons

## Customization

To add more instructors, edit `lib/instructors.ts` and add new entries to the `INSTRUCTORS` array. Each instructor needs:
- `name`: Full name
- `styles`: Array of style tags (e.g., 'Hype', 'Technical', 'Power Zone')
- `vibe`: Short description of their training style
