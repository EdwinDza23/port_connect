# Inspection Scheduler - Quick Start Guide

## Installation & Setup

### Step 1: Ensure Components Exist
All components are created and located in:
```
src/components/ui/
├── InspectionScheduler.jsx
├── CompactCalendar.jsx
├── InspectionCard.jsx
└── InspectionTimeline.jsx

src/pages/
└── InspectionSchedulerPage.jsx

src/data/
└── mockData.js (contains SCHEDULED_INSPECTIONS)
```

### Step 2: Verify Mock Data
Check that `SCHEDULED_INSPECTIONS` is exported from mockData.js:
```javascript
export const SCHEDULED_INSPECTIONS = [
  { id:101, date:"2026-03-05", time:"09:00", vessel:"PACIFIC TOPAZ", ... },
  // ... more inspections
];
```

### Step 3: Basic Usage

#### Option A: Use the Complete Page
```jsx
import InspectionSchedulerPage from "../pages/InspectionSchedulerPage";

// In your router/navigation:
<Route path="/inspections/scheduler" element={<InspectionSchedulerPage />} />
```

#### Option B: Use Component Directly
```jsx
import InspectionScheduler from "../components/ui/InspectionScheduler";

export default function MyPage() {
  return (
    <div style={{ height: "100vh" }}>
      <InspectionScheduler />
    </div>
  );
}
```

#### Option C: Use Component in Card/Container
```jsx
import InspectionScheduler from "../components/ui/InspectionScheduler";
import { Card } from "../components/ui/primitives";

export default function Dashboard() {
  return (
    <Card style={{ height: 600, overflow: "hidden" }}>
      <InspectionScheduler />
    </Card>
  );
}
```

---

## Component Props & API

### InspectionScheduler
No props required. Uses context automatically.

```jsx
<InspectionScheduler />
```

**Internal State:**
- `selectedDate` - Currently selected date (state managed internally)

**Features:**
- Auto-loads SCHEDULED_INSPECTIONS from mockData
- Extracts unique dates automatically
- Defaults to March 25, 2026
- Responsive flex layout

---

### CompactCalendar (Advanced Usage)
```jsx
import CompactCalendar from "../components/ui/CompactCalendar";

<CompactCalendar
  inspectionDates={["2026-03-05", "2026-03-10", "2026-03-15"]}
  selectedDate="2026-03-15"
  onDateSelect={(dateStr) => console.log("Selected:", dateStr)}
/>
```

**Props:**
```javascript
{
  inspectionDates: string[],      // Dates in "YYYY-MM-DD" format
  selectedDate: string,           // Current selection
  onDateSelect: function          // Callback on date click
}
```

---

### InspectionTimeline (Advanced Usage)
```jsx
import InspectionTimeline from "../components/ui/InspectionTimeline";

<InspectionTimeline
  inspections={[
    { 
      id: 101, 
      vessel: "PACIFIC TOPAZ", 
      type: "Annual",
      time: "09:00",
      location: "Singapore",
      port: "Singapore",
      country: "Singapore",
      status: "Pending",
      inspector: "Carlos Ruiz"
    }
  ]}
  selectedDate="2026-03-05"
/>
```

**Props:**
```javascript
{
  inspections: object[],    // Array of inspection objects
  selectedDate: string      // Currently selected date (for display)
}
```

---

### InspectionCard (Advanced Usage)
```jsx
import InspectionCard from "../components/ui/InspectionCard";

<InspectionCard
  inspection={{
    vessel: "RADIANT SEA",
    type: "Annual",
    time: "09:30",
    location: "Algiers",
    port: "Algiers",
    country: "Algeria",
    status: "Pending",
    inspector: "Carlos Ruiz"
  }}
  onReschedule={(inspection) => console.log("Reschedule", inspection)}
  onAssign={(inspection) => console.log("Assign", inspection)}
  onComplete={(inspection) => console.log("Complete", inspection)}
/>
```

---

## Data Format

### Inspection Object Structure
```javascript
{
  id: 101,                    // Unique number
  date: "2026-03-25",         // ISO format (YYYY-MM-DD)
  time: "09:30",              // 24-hour format (HH:MM)
  vessel: "RADIANT SEA",      // Vessel name
  type: "Annual",             // Inspection type
  location: "Algiers",        // Location name
  status: "Pending",          // "Pending" | "Approved" | "Closed" | "Open"
  inspector: "Carlos Ruiz",   // Inspector name
  port: "Algiers",            // Port name
  country: "Algeria"          // Country name
}
```

### Adding New Inspections
Edit `src/data/mockData.js`:

```javascript
export const SCHEDULED_INSPECTIONS = [
  // ... existing inspections
  { 
    id: 110, 
    date: "2026-03-30", 
    time: "14:00", 
    vessel: "MY NEW VESSEL", 
    type: "Semi-Annual", 
    location: "Port Said", 
    status: "Approved", 
    inspector: "James Hartley",
    port: "Port Said",
    country: "Egypt"
  }
];
```

---

## Styling & Customization

### Change Default Date
Edit `src/components/ui/InspectionScheduler.jsx`:

```javascript
const [selectedDate, setSelectedDate] = useState("2026-03-10"); // Change this
```

### Change Color Scheme
Uses theme from ThemeContext automatically. No changes needed.

To customize colors, modify your theme in `src/constants/ThemeContext.js`.

### Change Layout Proportions
Edit `src/components/ui/InspectionScheduler.jsx`:

```javascript
{/* LEFT PANEL: Change width: "30%" to desired percentage */}
<div style={{ width: "25%" }}>  {/* Was 30%, now 25% */}
  <CompactCalendar ... />
</div>

{/* RIGHT PANEL: Automatically takes remaining space (flex: 1) */}
<div style={{ flex: 1 }}>
  <InspectionTimeline ... />
</div>
```

### Customize Status Colors
Edit `src/components/ui/InspectionCard.jsx`:

```javascript
const statusColors = {
  "Pending": { bg: "#FEF3C7", color: "#D97706", icon: "clock" },
  "Approved": { bg: "#DCFCE7", color: "#16A34A", icon: "check" },
  // Change colors here
};
```

---

## Implementing Action Callbacks

### Add Reschedule Modal
```jsx
const [showRescheduleModal, setShowRescheduleModal] = useState(false);
const [selectedInspection, setSelectedInspection] = useState(null);

const handleReschedule = (inspection) => {
  setSelectedInspection(inspection);
  setShowRescheduleModal(true);
};

// In your component:
{showRescheduleModal && (
  <RescheduleModal
    inspection={selectedInspection}
    onClose={() => setShowRescheduleModal(false)}
    onSave={(newDate) => {
      // Update inspection date
      // Refresh timeline
    }}
  />
)}
```

### Add Assignment Modal
```jsx
const handleAssign = (inspection) => {
  // Open inspector selection modal
  showInspectorSelector(inspection);
};
```

### Add Completion Handler
```jsx
const handleComplete = (inspection) => {
  // Mark inspection as complete
  updateInspectionStatus(inspection.id, "Completed");
  // Show success notification
  notification.success("Inspection marked as complete");
};
```

---

## Routing Integration

### Add to Your Router
```jsx
// In your main router/App.jsx
import InspectionSchedulerPage from "./pages/InspectionSchedulerPage";

const routes = [
  // ... other routes
  {
    path: "/inspections",
    children: [
      { path: "scheduler", element: <InspectionSchedulerPage /> },
      // ... other inspection routes
    ]
  }
];
```

### Add to Navigation Menu
```jsx
import { Btn } from "./components/ui/primitives";
import Ic from "./components/ui/Ic";

function NavigationMenu() {
  return (
    <button onClick={() => navigate("/inspections/scheduler")}>
      <Ic n="calendar" s={20} />
      <span>Inspection Scheduler</span>
    </button>
  );
}
```

---

## Testing the Component

### 1. View All Inspections
- Open InspectionScheduler
- Calendar should show March 2026
- March 25 should be highlighted (default selection)
- Timeline should show 1 inspection (RADIANT SEA)

### 2. Switch Dates
- Click March 5 on calendar
- Timeline should update to show 2 inspections
- Click March 15
- Timeline should show 2 inspections
- Click March 28
- Timeline should show 2 inspections

### 3. Check Styling
- All inspection cards should render correctly
- Status badges should show correct colors
- Inspector names should display
- Location info should be present

### 4. Test Interactions
- Hover over cards (should show shadow)
- Click action buttons (should trigger callbacks)
- Navigate calendar months

---

## Common Issues & Solutions

### Issue: No inspections showing
**Solution:** 
- Verify SCHEDULED_INSPECTIONS is exported from mockData.js
- Check browser console for errors
- Ensure mockData.js is imported in InspectionScheduler

### Issue: Dates not highlighted
**Solution:**
- Verify inspection dates match format "YYYY-MM-DD"
- Check that selected date has matching inspections

### Issue: Layout looks broken
**Solution:**
- Ensure parent container has defined height
- Check that flexbox container has `overflow: hidden`
- Verify theme colors are loaded (ThemeContext working)

### Issue: Actions not firing
**Solution:**
- Check that handler functions are bound correctly
- Verify InspectionCard onReschedule, onAssign, onComplete are passed
- Check browser console for errors

---

## Performance Monitoring

### Check Re-renders
Add React DevTools Profiler:
```javascript
// With React DevTools, look for:
// - Unnecessary InspectionCard re-renders
// - Memoization effectiveness
// - State update frequency
```

### Optimization Checklist
- ✅ InspectionCard only re-renders when inspection changes
- ✅ Timeline uses useMemo for filtered inspections
- ✅ Calendar uses useMemo for unique dates
- ✅ Scrollbar is native CSS (no performance hit)

---

## Future Enhancement Checklist

- [ ] Connect to backend API
- [ ] Implement reschedule modal
- [ ] Implement assign inspector modal
- [ ] Add complete confirmation dialog
- [ ] Add filter by vessel name
- [ ] Add filter by inspector
- [ ] Add filter by status
- [ ] Add search functionality
- [ ] Export to PDF
- [ ] Export to calendar app
- [ ] Drag-and-drop rescheduling
- [ ] Bulk actions
- [ ] Email notifications
- [ ] Real-time updates (WebSocket)
- [ ] Offline support

---

## Support & Debugging

### Debug Console Messages
The action callbacks log to console:
```javascript
console.log("Reschedule:", inspection);
console.log("Assign:", inspection);
console.log("Complete:", inspection);
```

Watch browser console to see when actions are triggered.

### Component Tree Inspection
Use React DevTools to inspect:
1. InspectionScheduler state
2. CompactCalendar highlight logic
3. InspectionTimeline memoization
4. InspectionCard prop values

### Theme Verification
```javascript
// In browser console:
// Check if theme loads correctly
import { useTheme } from "./constants/ThemeContext";
const { C } = useTheme();
console.log(C); // Should show all color values
```

---

**Ready to integrate! Questions? Check INSPECTION_SCHEDULER_DOCS.md for detailed documentation.**
