# Custom Dropdown Component

A modern, premium custom dropdown component with three distinct modes and extensive customization options.

## Features

✅ **No Native Browser Styling** - Fully custom rendered dropdown  
✅ **Three Display Modes** - Dedicated (theme-aware), Light, Dark  
✅ **Smooth Animations** - Elegant slide-down effect with 0.2s ease  
✅ **Premium Design** - Soft shadows, rounded corners (10px), subtle elevation  
✅ **Rich Icons** - Optional icons for trigger button and individual options  
✅ **Multiple Sizes** - Small (sm), Medium (md), Large (lg)  
✅ **Accessibility** - Click outside to close, clear selection states  
✅ **Hover States** - Interactive feedback with smooth transitions  
✅ **Selection Feedback** - Checkmark icon and color change on selection  

## Installation

The component is located at: `src/components/ui/CustomDropdown.jsx`

## Basic Usage

```jsx
import { CustomDropdown } from "@/components/ui/CustomDropdown";

export default function MyComponent() {
  const [value, setValue] = useState("all");

  const options = [
    { label: "All", value: "all", icon: "check" },
    { label: "Active", value: "active", icon: "check" },
    { label: "Inactive", value: "inactive", icon: "x" },
  ];

  return (
    <CustomDropdown
      options={options}
      value={value}
      onChange={setValue}
      placeholder="Select status..."
    />
  );
}
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `options` | Array | Required | Array of options. Can be strings or objects with `{ label, value, icon }` |
| `value` | String | Required | Currently selected value |
| `onChange` | Function | Required | Callback when selection changes |
| `placeholder` | String | "Select option" | Placeholder text when nothing selected |
| `mode` | String | "dedicated" | Display mode: "dedicated", "light", or "dark" |
| `icon` | String | null | Icon name for trigger button |
| `disabled` | Boolean | false | Disable the dropdown |
| `size` | String | "md" | Size variant: "sm", "md", or "lg" |

## Modes

### Dedicated Mode (Default)
Theme-aware dropdown that automatically adapts to your app's colors.
```jsx
<CustomDropdown mode="dedicated" {...props} />
```

### Light Mode
Optimized for light backgrounds with blue accents.
```jsx
<CustomDropdown mode="light" {...props} />
```

### Dark Mode
Optimized for dark backgrounds with blue accents.
```jsx
<CustomDropdown mode="dark" {...props} />
```

## Examples

### With Icons
```jsx
const options = [
  { label: "Active", value: "active", icon: "check" },
  { label: "Inactive", value: "inactive", icon: "x" },
  { label: "Pending", value: "pending", icon: "alert" },
];

<CustomDropdown
  options={options}
  value={value}
  onChange={setValue}
  icon="filter"
  placeholder="Select status..."
/>
```

### Different Sizes
```jsx
// Small
<CustomDropdown options={options} value={value} onChange={setValue} size="sm" />

// Medium (default)
<CustomDropdown options={options} value={value} onChange={setValue} size="md" />

// Large
<CustomDropdown options={options} value={value} onChange={setValue} size="lg" />
```

### Disabled State
```jsx
<CustomDropdown
  options={options}
  value={value}
  onChange={setValue}
  disabled={true}
/>
```

### Simple String Options
```jsx
const options = ["Option A", "Option B", "Option C"];

<CustomDropdown
  options={options}
  value={value}
  onChange={setValue}
  placeholder="Select..."
/>
```

## Styling Details

### Dedicated Mode Colors
- Trigger Background: Theme bg2
- Panel Background: Theme bg1
- Active Background: Theme blue
- Border: Theme b2
- Shadow: Theme shadowLg

### Light Mode Colors
- Trigger Background: #f5f5f5
- Panel Background: #fff
- Active Background: #2563eb (Blue)
- Text: #333
- Shadow: Subtle black at 8% opacity

### Dark Mode Colors
- Trigger Background: #2d3748
- Panel Background: #1a202c
- Active Background: #3b82f6 (Bright Blue)
- Text: #e2e8f0 (Light gray)
- Shadow: Subtle black at 30% opacity

## Animation

The dropdown uses a custom CSS animation for smooth open/close:

```css
@keyframes slideDown {
  from {
    opacity: 0;
    transform: translateY(-8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
```

Duration: 0.2s, Easing: ease

## Accessibility Features

- ✅ Click outside to close dropdown
- ✅ Clear visual feedback for selected state (checkmark icon)
- ✅ Hover states for interactive feedback
- ✅ Disabled state prevents interaction
- ✅ Smooth color transitions for readability
- ✅ Good contrast ratios in all modes

## Integration Examples

### In a Form
```jsx
<div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
  <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
    <label style={{ fontSize: 12, fontWeight: 600 }}>Status</label>
    <CustomDropdown
      options={statusOptions}
      value={formData.status}
      onChange={(v) => setFormData({ ...formData, status: v })}
      placeholder="Select status..."
      mode="dedicated"
    />
  </div>
</div>
```

### With Filter Logic
```jsx
const [filterValue, setFilterValue] = useState("all");

const filteredData = filterValue === "all" 
  ? data 
  : data.filter(item => item.status === filterValue);

return (
  <>
    <CustomDropdown
      options={filterOptions}
      value={filterValue}
      onChange={setFilterValue}
      placeholder="Filter..."
      icon="filter"
    />
    <Table data={filteredData} />
  </>
);
```

### Replacing Native Selects
```jsx
// Before: Native select
<select value={value} onChange={(e) => setValue(e.target.value)}>
  <option value="">Select...</option>
  {options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
</select>

// After: Custom dropdown
<CustomDropdown
  options={options}
  value={value}
  onChange={setValue}
  placeholder="Select..."
  mode="dedicated"
/>
```

## Browser Support

- ✅ Chrome/Edge (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Mobile browsers

## Performance

- Lightweight component (~4KB minified)
- No external dependencies beyond existing theme system
- Efficient re-rendering with proper React hooks
- Scroll support for large option lists (max-height: 300px)

## Customization

To customize colors further, modify the `getModeColors()` function in the component or pass custom theme values through the `useTheme()` hook.

## Troubleshooting

**Dropdown closes immediately after opening:**
- Check that `onChange` callback is working correctly
- Ensure event handlers are not preventing default behavior

**Icons not showing:**
- Verify icon names exist in the Ic component
- Check that icon names are spelled correctly

**Styling not applying:**
- Ensure component is wrapped with ThemeContext provider
- For light/dark modes, pass the correct mode prop

**Options not updating:**
- Check that options array is being passed correctly
- For object options, ensure each has `label`, `value` properties

## Future Enhancements

Potential improvements:
- Multi-select variant
- Search/filter within dropdown
- Keyboard navigation (arrow keys)
- Custom render function for options
- Virtualized rendering for massive lists
- Customizable max-height

## Related Components

- `SearchBox` - For text search with optional category filter
- `FilterBar` - For horizontal filter chips
- `Table` - Primary data display component
