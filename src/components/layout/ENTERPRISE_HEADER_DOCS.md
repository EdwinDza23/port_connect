# Enterprise Header Component

## Overview

A clean, modern enterprise web app header for vessel inspection systems following strict design specifications.

## Layout Structure

```
| Sidebar Toggle | Page Title | Flexible Space | Page Actions | Global Utilities |
```

## Features

### 1. Left Section
- **Hamburger Menu**: Toggles sidebar visibility
  - Ghost style with hover effect
  - Smooth transition on hover
  - Tooltip on hover

- **Page Title**: Current page identifier
  - Medium weight (600) for readability
  - Consistent font size (16px)
  - Left-aligned after hamburger

### 2. Flexible Space
- Empty flex area that grows to push content to edges
- Reserved for future breadcrumbs or search

### 3. Page Actions
- **Primary Button**: Filled style, high prominence
  - Example: "Schedule Inspection", "Add Request"
  - Medium size (sm variant)
  - Icon support

- **Secondary Button**: Outlined style, lower prominence
  - Example: "Declined/Cancelled", "History"
  - Medium size (sm variant)
  - Icon support

- **Spacing**: 10px between buttons

### 4. Global Utilities
- **Theme Toggle Icon**: Sun/Moon icon
  - Ghost style, minimal background
  - Switches between light and dark modes
  - Tooltip on hover

- **Notification Bell**: Bell icon with badge
  - Shows notification count (max "9+")
  - Red badge background
  - Ghost style base

- **Spacing**: 
  - 10px between icons
  - 28px between Page Actions and Utilities (visual separation)

## Visual Hierarchy

1. Page Title: Most prominent (size + weight)
2. Page Action Buttons: High prominence (filled/outlined)
3. Sidebar/Theme Toggle: Secondary (ghost icons)
4. Notification Badge: Accent color for attention

## Styling Details

### Colors
- Background: `C.bg1` (theme-aware)
- Border: `1px solid C.b2` (theme-aware)
- Text: `C.t1` (primary), `C.t2` (secondary), `C.t3` (tertiary)
- Badge: `C.red` with white text

### Spacing
- Header height: 64px
- Horizontal padding: 20px
- Section gap: 20px
- Button gap: 10px
- Utilities gap: 10px
- Actions-Utilities gap: 28px

### Effects
- Sticky positioning: fixed at top, z-index 1000
- Shadow: Subtle drop shadow (theme-aware opacity)
- Hover effects: Background color + text color change
- Transitions: 0.15s ease

## Props

```typescript
interface EnterpriseHeaderProps {
  title: string                          // Page title
  onSidebarToggle: () => void            // Sidebar toggle callback
  onThemeToggle: () => void              // Theme toggle callback
  notificationCount?: number             // Notification count (default: 0)
  primaryAction?: {                      // Primary button config
    label: string
    icon?: string
    onClick: () => void
  }
  secondaryAction?: {                    // Secondary button config
    label: string
    icon?: string
    onClick: () => void
  }
  isDark?: boolean                       // Current theme state (default: false)
}
```

## Usage Examples

### Basic Header
```jsx
import { EnterpriseHeader } from "../../components/layout/EnterpriseHeader";

export function MyPage() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [isDark, setIsDark] = useState(false);

  return (
    <>
      <EnterpriseHeader
        title="List of Requests"
        onSidebarToggle={() => setSidebarOpen(!sidebarOpen)}
        onThemeToggle={() => setIsDark(!isDark)}
        isDark={isDark}
      />
      {/* Page content here */}
    </>
  );
}
```

### With Page Actions
```jsx
<EnterpriseHeader
  title="Inspections"
  onSidebarToggle={handleToggleSidebar}
  onThemeToggle={handleToggleTheme}
  notificationCount={3}
  isDark={isDark}
  primaryAction={{
    label: "Schedule Inspection",
    icon: "plus",
    onClick: () => navigate("/schedule")
  }}
  secondaryAction={{
    label: "Declined/Cancelled",
    icon: "filter",
    onClick: () => setFilter("declined")
  }}
/>
```

### Full Integration
```jsx
<EnterpriseHeader
  title="Dashboard"
  onSidebarToggle={handleToggleSidebar}
  onThemeToggle={handleToggleTheme}
  notificationCount={5}
  isDark={isDark}
  primaryAction={{
    label: "New Request",
    icon: "plus",
    onClick: () => handleNewRequest()
  }}
  secondaryAction={{
    label: "History",
    icon: "clock",
    onClick: () => handleShowHistory()
  }}
/>
```

## Responsive Behavior

### Desktop (1200px+)
- Full layout with all sections visible
- All buttons and icons fully visible

### Tablet (768px-1199px)
- May hide secondary button if space constrained
- Utilities remain visible
- Title may truncate with ellipsis

### Mobile (< 768px)
- May hide page action buttons
- Keep sidebar toggle + title + utilities
- Primary action can be moved to floating action button if needed

## Accessibility

- All interactive elements have proper `:hover` states
- Tooltip titles for icon buttons
- Proper button semantics
- Clear visual hierarchy for keyboard navigation
- Theme toggle respects user's system preference

## Dark Mode Support

- All colors use theme context (C tokens)
- Automatic shadow adjustment based on theme
- Icons change (sun/moon) based on theme state
- Badge color always readable

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Flexbox layout support required
- CSS transitions support required

## Notes

- Header is sticky and remains visible on scroll
- Z-index (1000) places header above most page content
- Theme context required for proper theming
- Icon component (Ic) required for icon rendering
- Button component (Btn) required for action buttons
