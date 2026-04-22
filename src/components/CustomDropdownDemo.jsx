import { useState } from "react";
import { useTheme } from "../../constants/ThemeContext";
import { CustomDropdown } from "../ui/CustomDropdown";
import { Card, Page } from "../ui/primitives";

const MOCK_OPTIONS = [
  { label: "All Statuses", value: "all", icon: "check" },
  { label: "Active", value: "active", icon: "check" },
  { label: "Inactive", value: "inactive", icon: "x" },
  { label: "Pending", value: "pending", icon: "alert" },
  { label: "Completed", value: "completed", icon: "check" },
];

const VESSEL_OPTIONS = [
  { label: "ELISA 1", value: "v1" },
  { label: "GENCO TIBERIUS", value: "v2" },
  { label: "LMZ TITAN", value: "v3" },
  { label: "RALPH COFFMAN", value: "v4" },
  { label: "PACIFIC TOPAZ", value: "v5" },
];

const CATEGORY_OPTIONS = [
  { label: "DECK & HULL", value: "deck" },
  { label: "CREW ACCOMMODATIONS", value: "crew" },
  { label: "FIRE PROTECTION", value: "fire" },
  { label: "LIFEBOATS AND RESCUE BOATS", value: "lifeboats" },
  { label: "MACHINERY", value: "machinery" },
];

export default function CustomDropdownDemo() {
  const { C } = useTheme();
  const [dedicatedValue, setDedicatedValue] = useState("all");
  const [lightValue, setLightValue] = useState("active");
  const [darkValue, setDarkValue] = useState("v1");
  const [sizeDemo, setSizeDemo] = useState("deck");

  return (
    <Page>
      <div style={{ display: "flex", flexDirection: "column", gap: 32, padding: "0 0 40px 0" }}>
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 700, marginBottom: 8 }}>Custom Dropdown Component</h1>
          <p style={{ fontSize: 14, color: C.t3 }}>Modern, premium dropdown with dedicated, light, and dark modes</p>
        </div>

        {/* Dedicated Mode */}
        <Card>
          <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 20 }}>Dedicated Mode (Theme-Aware)</h2>
          <p style={{ fontSize: 12, color: C.t3, marginBottom: 16 }}>Automatically adapts to your current theme colors</p>
          
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 16 }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <label style={{ fontSize: 12, fontWeight: 600, color: C.t3 }}>Status Filter</label>
              <CustomDropdown
                options={MOCK_OPTIONS}
                value={dedicatedValue}
                onChange={setDedicatedValue}
                placeholder="Select status..."
                mode="dedicated"
                icon="filter"
              />
              <span style={{ fontSize: 11, color: C.t4 }}>Selected: {dedicatedValue}</span>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <label style={{ fontSize: 12, fontWeight: 600, color: C.t3 }}>Vessel Selection</label>
              <CustomDropdown
                options={VESSEL_OPTIONS}
                value={dedicatedValue}
                onChange={setDedicatedValue}
                placeholder="Select vessel..."
                mode="dedicated"
                icon="vessel"
                size="md"
              />
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <label style={{ fontSize: 12, fontWeight: 600, color: C.t3 }}>Category</label>
              <CustomDropdown
                options={CATEGORY_OPTIONS}
                value={dedicatedValue}
                onChange={setDedicatedValue}
                placeholder="Select category..."
                mode="dedicated"
              />
            </div>
          </div>
        </Card>

        {/* Light Mode */}
        <Card style={{ background: "#fff", border: "1.5px solid #e5e7eb" }}>
          <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 20, color: "#1f2937" }}>Light Mode</h2>
          <p style={{ fontSize: 12, color: "#6b7280", marginBottom: 16 }}>Optimized for light backgrounds with blue accents</p>
          
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 16 }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <label style={{ fontSize: 12, fontWeight: 600, color: "#666" }}>Status</label>
              <CustomDropdown
                options={MOCK_OPTIONS}
                value={lightValue}
                onChange={setLightValue}
                placeholder="Select status..."
                mode="light"
                icon="filter"
              />
              <span style={{ fontSize: 11, color: "#999" }}>Selected: {lightValue}</span>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <label style={{ fontSize: 12, fontWeight: 600, color: "#666" }}>Size Variations</label>
              <CustomDropdown
                options={["Small", "Medium", "Large"]}
                value={lightValue}
                onChange={setLightValue}
                placeholder="Select size..."
                mode="light"
                size="sm"
              />
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <label style={{ fontSize: 12, fontWeight: 600, color: "#666" }}>Disabled State</label>
              <CustomDropdown
                options={["Option A", "Option B", "Option C"]}
                value="Option A"
                onChange={() => {}}
                placeholder="Disabled"
                mode="light"
                disabled={true}
              />
            </div>
          </div>
        </Card>

        {/* Dark Mode */}
        <Card style={{ background: "#1a202c", padding: 24, borderRadius: 12 }}>
          <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 20, color: "#e2e8f0" }}>Dark Mode</h2>
          <p style={{ fontSize: 12, color: "#a0aec0", marginBottom: 16 }}>Optimized for dark backgrounds with blue accents</p>
          
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 16 }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <label style={{ fontSize: 12, fontWeight: 600, color: "#a0aec0" }}>Vessel</label>
              <CustomDropdown
                options={VESSEL_OPTIONS}
                value={darkValue}
                onChange={setDarkValue}
                placeholder="Select vessel..."
                mode="dark"
                icon="vessel"
              />
              <span style={{ fontSize: 11, color: "#718096" }}>Selected: {darkValue}</span>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <label style={{ fontSize: 12, fontWeight: 600, color: "#a0aec0" }}>Category</label>
              <CustomDropdown
                options={CATEGORY_OPTIONS}
                value={darkValue}
                onChange={setDarkValue}
                placeholder="Select category..."
                mode="dark"
              />
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <label style={{ fontSize: 12, fontWeight: 600, color: "#a0aec0" }}>Status</label>
              <CustomDropdown
                options={MOCK_OPTIONS}
                value={darkValue}
                onChange={setDarkValue}
                placeholder="Select status..."
                mode="dark"
                size="lg"
              />
            </div>
          </div>
        </Card>

        {/* Features */}
        <Card>
          <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 16 }}>Features</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: 16 }}>
            {[
              { title: "Smooth Animations", desc: "Elegant slide-down animation with 0.2s ease timing" },
              { title: "Premium Styling", desc: "Soft shadows, rounded corners (10px), subtle elevation" },
              { title: "Accessibility", desc: "Click outside to close, keyboard support ready" },
              { title: "Mode System", desc: "Dedicated (theme-aware), Light, and Dark modes" },
              { title: "Icon Support", desc: "Optional icons for options and trigger button" },
              { title: "Size Variants", desc: "Small (sm), Medium (md), Large (lg) sizes" },
              { title: "Selection Feedback", desc: "Checkmark icon and color change on selection" },
              { title: "Hover States", desc: "Interactive hover effects with smooth transitions" },
            ].map((feature, i) => (
              <div key={i} style={{ padding: 12, background: C.bg2, borderRadius: 8 }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: C.t1, marginBottom: 4 }}>
                  {feature.title}
                </div>
                <div style={{ fontSize: 12, color: C.t3 }}>
                  {feature.desc}
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Usage Example */}
        <Card>
          <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 16 }}>Usage Example</h2>
          <pre style={{
            background: C.bg2,
            padding: 16,
            borderRadius: 8,
            fontSize: 12,
            overflow: "auto",
            color: C.t1,
            fontFamily: "monospace",
          }}>
{`import { CustomDropdown } from "@/components/ui/CustomDropdown";

const options = [
  { label: "Active", value: "active", icon: "check" },
  { label: "Inactive", value: "inactive", icon: "x" },
];

export default function Demo() {
  const [value, setValue] = useState("active");

  return (
    <CustomDropdown
      options={options}
      value={value}
      onChange={setValue}
      placeholder="Select status..."
      mode="dedicated"        // or "light", "dark"
      icon="filter"           // optional icon
      size="md"               // or "sm", "lg"
      disabled={false}        // optional
    />
  );
}`}
          </pre>
        </Card>
      </div>
    </Page>
  );
}
