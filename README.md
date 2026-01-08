# Hedamo Product Disclosure System

A premium, institutional-grade product listing interface for the Hedamo disclosure platform. This application demonstrates sophisticated frontend development with a focus on visual polish, interaction design, and language compliance.

## Overview

Hedamo is a **disclosure system** (NOT a certification or verification system) that allows producers to declare information about their products. This interface provides a professional, trustworthy platform for viewing producer-declared product information.

## Features

### Product List View
- **Search**: Filter products by name, category, or producer
- **Filters**: Category and status filters with clear visual feedback
- **Sort**: Order by date (newest/oldest) or name (A-Z/Z-A)
- **Loading States**: Skeleton cards with shimmer animation
- **Empty States**: Helpful messaging when no results match
- **Responsive Grid**: Adapts to different viewport sizes

### Product Detail View
- **Disclosure Summary**: Shows who declared the information, when, and evidence count
- **Version History**: Displays at least 2 versions with dates and changes
- **Prominent Disclaimer**: Clear messaging that this is producer-declared information
- **Keyboard Navigation**: ESC key to return to list, full tab navigation support

### Design System
- **Institutional Aesthetic**: Calm, professional, trustworthy design
- **Typography**: Inter font with clear hierarchy
- **Color Palette**: Neutral grays with professional blue accent
- **Spacing System**: Consistent 4px, 8px, 16px, 24px, 32px scale
- **Smooth Transitions**: 200ms ease-in-out for all interactions
- **Status Colors**: Muted tones for Draft, Submitted, Published

### Language Compliance
All UI text strictly avoids certification/verification language:
- ✅ Uses: "Declared by", "Producer states", "Producer-reported"
- ❌ Avoids: "Certified", "Verified", "Approved", "Validated"

## Tech Stack

- **React 18** - UI framework
- **Vite 6** - Build tool and dev server
- **Vanilla CSS** - Custom design system (no UI libraries)
- **Google Fonts** - Inter font family

## Getting Started

### Prerequisites
- Node.js 18+ and npm

### Installation

1. Clone or download this repository

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to:
```
http://localhost:5173
```

### Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
RamuTask/
├── src/
│   ├── components/
│   │   ├── ProductList.jsx       # Main list view with search/filter/sort
│   │   ├── ProductCard.jsx       # Individual product card
│   │   ├── ProductDetail.jsx     # Detail view with disclosure info
│   │   ├── StatusBadge.jsx       # Color-coded status indicator
│   │   ├── SearchBar.jsx         # Search input with clear button
│   │   ├── FilterControls.jsx    # Category and status filters
│   │   ├── SortControls.jsx      # Sort dropdown
│   │   ├── LoadingState.jsx      # Skeleton loading cards
│   │   └── EmptyState.jsx        # Empty state messaging
│   ├── data/
│   │   └── mockData.js           # Mock product data (12 products)
│   ├── App.jsx                   # Main application component
│   ├── App.css                   # App-level styles
│   ├── main.jsx                  # React entry point
│   └── index.css                 # Global styles and design tokens
├── index.html                    # HTML entry point
├── vite.config.js               # Vite configuration
└── package.json                 # Dependencies and scripts
```

## Implementation Notes

### Design Decisions

1. **No UI Libraries**: Built with vanilla CSS to ensure maximum control over visual polish and institutional aesthetic

2. **Component Architecture**: Small, focused components that are easy to understand and maintain

3. **Mock Data**: 12 products across 6 categories with realistic version history and evidence counts

4. **Accessibility**: Full keyboard navigation support, focus states, and semantic HTML

5. **Performance**: Smooth 200ms transitions, optimized re-renders, responsive grid layout

### Language Philosophy

Every piece of text in the interface honors the distinction between disclosure and verification:
- Product detail disclaimer prominently displayed
- "Declared by" instead of "Certified by"
- "Producer-reported" instead of "Verified information"
- Footer disclaimer reinforcing platform boundaries

### Interaction States

- **Hover**: Subtle elevation and border color change
- **Focus**: Clear outline for keyboard navigation
- **Loading**: Shimmer animation on skeleton cards
- **Empty**: Helpful messaging with icon
- **Transitions**: Smooth 200ms for all state changes

## Testing the Application

### Manual Testing Checklist

1. **Product List**:
   - [ ] All 12 products display correctly
   - [ ] Search filters products by name/category/producer
   - [ ] Category filter works (select multiple categories)
   - [ ] Status filter works (Draft/Submitted/Published)
   - [ ] Sort controls reorder products correctly
   - [ ] Empty state appears when no results match
   - [ ] Loading state shows on initial load
   - [ ] Hover states work on cards

2. **Product Detail**:
   - [ ] Click on product card navigates to detail view
   - [ ] Disclosure summary shows correct information
   - [ ] Version history displays at least 2 versions
   - [ ] Disclaimer is prominently displayed
   - [ ] Back button returns to list
   - [ ] ESC key returns to list

3. **Keyboard Navigation**:
   - [ ] Tab through all interactive elements
   - [ ] Enter/Space activates product cards
   - [ ] ESC closes detail view
   - [ ] Focus states are visible

4. **Responsive Design**:
   - [ ] Layout adapts to different viewport sizes
   - [ ] Grid adjusts number of columns
   - [ ] Mobile-friendly controls

5. **Language Compliance**:
   - [ ] No "verified", "certified", "approved" language
   - [ ] Uses "declared by", "producer-reported", etc.
   - [ ] Disclaimers present and clear

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)

## Assignment Context

This application was built as **Task 3** of the Hedamo Frontend UI Assignment, which carries 65% of the evaluation weight. The focus is on:
- Visual quality and polish
- Interaction design
- Institutional aesthetic
- Language compliance
- Attention to detail

## License

This is a technical assignment submission.
