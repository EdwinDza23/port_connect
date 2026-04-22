# Component Structure Diagram

## Layout Overview

```
┌─────────────────────────────────────────────────────────────┐
│ InspectionSchedulerPage (Full Height Container)            │
├─────────────────────────────────────────────────────────────┤
│ PageHeader: "Inspection Scheduler"                          │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  InspectionScheduler (Main Container - Flex Layout)        │
│  ┌──────────────────┬─┬───────────────────────────────────┐ │
│  │   LEFT: 30%      │ │    RIGHT: 70%                    │ │
│  │                  │ │                                  │ │
│  │ CompactCalendar  │ │ InspectionTimeline              │ │
│  │                  │ │                                  │ │
│  │ ┌──────────────┐ │ │ ┌────────────────────────────┐  │ │
│  │ │  Mar 2026    │ │ │ │ Summary Header             │  │ │
│  │ ├──────────────┤ │ │ │ • Total: 2 inspections     │  │ │
│  │ │ Su Mo Tu ... │ │ │ │ • Pending: 1               │  │ │
│  │ │              │ │ │ │ • Approved: 1              │  │ │
│  │ │  1  2  3  4  │ │ │ └────────────────────────────┘  │ │
│  │ │  5  6  7 [8]│ │ │                                  │ │
│  │ │  ...        │ │ │ ┌────────────────────────────┐  │ │
│  │ │ 25 [●] ...  │◄├─┼─┤ InspectionCard             │  │ │
│  │ │              │ │ │ │ • RADIANT SEA              │  │ │
│  │ │ Legend:      │ │ │ │ • Annual / Algiers         │  │ │
│  │ │ ● Date       │ │ │ │ • Time: 09:30              │  │ │
│  │ │ [●] Selected │ │ │ │ • Status: Pending          │  │ │
│  │ └──────────────┘ │ │ │ [Reschedule] [Assign]      │  │ │
│  │                  │ │ └────────────────────────────┘  │ │
│  │                  │ │                                  │ │
│  │                  │ │ ┌────────────────────────────┐  │ │
│  │                  │ │ │ InspectionCard             │  │ │
│  │                  │ │ │ • ARACENA CARRIER          │  │ │
│  │                  │ │ │ • Semi-Annual / Busan      │  │ │
│  │                  │ │ │ • Time: 10:00              │  │ │
│  │                  │ │ │ • Status: Approved         │  │ │
│  │                  │ │ │ [Reschedule] [Complete]    │  │ │
│  │                  │ │ └────────────────────────────┘  │ │
│  │                  │ │           ... more cards ...      │ │
│  └──────────────────┴─┴───────────────────────────────────┘ │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

---

## Component Hierarchy

```
InspectionSchedulerPage
├── PageHeader
└── InspectionScheduler
    ├── CompactCalendar
    │   ├── Month Navigation Buttons
    │   │   ├── Chevron Left (Previous)
    │   │   └── Chevron Right (Next)
    │   ├── Calendar Grid (7x7)
    │   │   └── Day Buttons (with highlights)
    │   └── Legend
    │       ├── "Has inspections" indicator
    │       └── "Selected date" indicator
    │
    └── InspectionTimeline
        ├── Summary Header
        │   ├── Title & Subtitle
        │   ├── Total Count Badge
        │   └── Status Breakdown Grid
        │       ├── Pending Count
        │       ├── Approved Count
        │       ├── Closed Count
        │       └── Open Count
        │
        └── Scrollable Inspections List
            ├── InspectionCard (repeating)
            │   ├── Header Row
            │   │   ├── Vessel Name
            │   │   ├── Type Badge
            │   │   ├── Location Chip
            │   │   └── Status Badge
            │   │
            │   ├── Details Grid (3 columns)
            │   │   ├── Time
            │   │   ├── Inspector
            │   │   └── Location Details
            │   │
            │   └── Actions Row
            │       ├── Reschedule Button
            │       ├── Assign Button
            │       └── Complete Button (conditional)
            │
            └── Empty State (when no inspections)
                ├── Icon
                ├── Title
                └── Subtitle
```

---

## Data Flow

```
SCHEDULED_INSPECTIONS (mockData.js)
        │
        ├─→ Extract unique dates (useMemo)
        │       │
        │       └─→ CompactCalendar
        │           ├── Highlight dates with dots
        │           └── onDateSelect callback
        │
        ├─→ User selects date
        │
        ├─→ Filter inspections for date (useMemo)
        │       │
        │       └─→ Sort by time
        │
        └─→ Pass to InspectionTimeline
            ├── Calculate status counts
            └── Render InspectionCard for each inspection
```

---

## Color System

### Status Colors
```
┌──────────┬─────────┬───────────┐
│ Status   │ Color   │ Usage     │
├──────────┼─────────┼───────────┤
│ Pending  │ Amber   │ Awaiting  │
│ Approved │ Green   │ Ready     │
│ Closed   │ Gray    │ Complete  │
│ Open     │ Blue    │ In Review │
└──────────┴─────────┴───────────┘
```

### Theme Integration
```
C.bg1          → Main background
C.bg2          → Secondary (panels)
C.bg3          → Tertiary (hover states)

C.t1           → Primary text
C.t2           → Secondary text
C.t3           → Tertiary text
C.t4           → Disabled text

C.b1           → Primary border
C.b2           → Secondary border

C.blue         → Accent color
C.accentMid    → Accent background
```

---

## Responsive Breakpoints

```
Desktop (> 1200px)
├── Left: 30% width (280-350px)
├── Right: 70% width (flexible)
└── Full visual hierarchy maintained

Tablet (768px - 1200px)
├── Left: 280px fixed
├── Right: remaining space
└── Compact spacing enabled

Mobile (< 768px) [Not implemented - add if needed]
├── Stack vertically
├── Calendar above timeline
└── Full-width layout
```

---

## State Management

### InspectionScheduler Local State
```javascript
const [selectedDate, setSelectedDate] = useState("2026-03-25");
```

### Memoized Values
```javascript
const inspectionDates = useMemo(() => {
  return Array.from(new Set(SCHEDULED_INSPECTIONS.map(i => i.date))).sort();
}, []);

const selectedDateInspections = useMemo(() => {
  if (!selectedDate) return [];
  return SCHEDULED_INSPECTIONS.filter(i => i.date === selectedDate).sort(
    (a, b) => a.time.localeCompare(b.time)
  );
}, [selectedDate]);
```

---

## Interaction Flow

### User Journey 1: View Inspections for Date
```
1. User opens InspectionScheduler
   ↓
2. Default date selected (March 25, 2026)
   ↓
3. CompactCalendar shows month with highlighted dates
   ↓
4. InspectionTimeline displays inspections for March 25
   ↓
5. User sees 1 inspection (RADIANT SEA)
```

### User Journey 2: Change Date
```
1. User clicks different date on calendar (March 15)
   ↓
2. onDateSelect triggered → setState(new date)
   ↓
3. selectedDateInspections re-filtered (useMemo)
   ↓
4. InspectionTimeline re-renders with new inspections
   ↓
5. User sees 2 inspections for March 15
```

### User Journey 3: Reschedule Inspection
```
1. User views inspection card
   ↓
2. Clicks "Reschedule" button
   ↓
3. onReschedule callback triggered
   ↓
4. TODO: Open modal with date/time picker
```

---

## Performance Optimizations

### Memoization
- ✅ `useMemo` for inspection dates extraction
- ✅ `useMemo` for date-filtered inspections
- Avoids recalculation on every render

### Rendering
- ✅ Efficient grid layout (CSS Grid)
- ✅ Proper key props on lists
- ✅ No inline function definitions in render

### Scrolling
- ✅ Virtual scrolling ready (can add with react-window)
- ✅ Custom scrollbar styling (minimal overhead)

---

## Icon Requirements

Required Ic component icons:
```javascript
// Calendar navigation
"chevronLeft"   → Previous month
"chevronRight"  → Next month

// Status indicators
"clock"         → Pending status
"check"         → Completed
"checkCircle"   → Complete action
"alert"         → Open status

// UI elements
"mapPin"        → Location indicator
"calendar"      → Date/scheduling
"user"          → Inspector/assignment
"edit"          → Edit action

// Empty states
"calendar"      → No data icon
```

---

## Accessibility Features

- ✅ Semantic HTML structure
- ✅ Clear button labels
- ✅ Color coding + text labels (not color-only)
- ✅ Proper focus states
- ✅ Descriptive error/empty states
- ✅ Theme respects user preferences (via ThemeContext)

---

## Browser Support

- ✅ Chrome/Edge (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

**Not tested:**
- IE 11 (not required for modern apps)
- Legacy browser versions
