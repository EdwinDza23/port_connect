# TODO: Add Back Button to SchedulePage from InspectionPage

- [x] Step 1: Update InspectionPage.jsx BOOK button onClick to navigate to schedule with type context
- [x] Step 2: Add header back button in SchedulePage.jsx using inline Ic arrowLeft with clear C.t1 styling
- [x] Step 3: Test navigation and icon visibility light/dark modes
- [x] Step 4: Fix back navigation to use go("inspection") instead of hash fallback
- [x] Step 5: Mark complete

## Implementation Details

**Back Button in SchedulePage (lines 114-119):**
- Uses `<Ic n="arrowLeft" s={20} c={C.t1} />` for clear visibility
- C.t1 = #EEF1F6 (dark mode) / #0A0C12 (light mode) - high contrast in both
- Hover state: `C.hover` background
- Click navigates to `go("inspection")`
