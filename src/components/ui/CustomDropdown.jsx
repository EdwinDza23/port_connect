import { useState, useRef, useEffect } from "react";
import { useTheme } from "../../constants/ThemeContext";
import Ic from "./Ic";

export function CustomDropdown({ 
  options, 
  value, 
  onChange, 
  placeholder = "Select option",
  mode = "dedicated", // "dedicated", "light", "dark"
  icon = null,
  disabled = false,
  size = "md" // "sm", "md", "lg"
}) {
  const { C, isDark } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);
  const [selectedLabel, setSelectedLabel] = useState("");

  // Get mode-specific colors
  const getModeColors = () => {
    switch (mode) {
      case "light":
        return {
          trigger: "#fff",
          triggerBorder: "#d1d5db",
          triggerText: "#1f2937",
          triggerTextSecondary: "#6b7280",
          panel: "#fff",
          panelBorder: "#d1d5db",
          option: "#fff",
          optionHover: "#f3f4f6",
          optionActive: "#2563eb",
          optionActiveText: "#fff",
          optionText: "#1f2937",
          optionHoverText: "#2563eb",
          shadow: "0 4px 12px rgba(0,0,0,0.1)",
          iconColor: "#6b7280",
          activeIconColor: "#2563eb",
        };
      case "dark":
        return {
          trigger: "#2d3748",
          triggerBorder: "#4a5568",
          triggerText: "#e2e8f0",
          triggerTextSecondary: "#a0aec0",
          panel: "#1a202c",
          panelBorder: "#2d3748",
          option: "#2d3748",
          optionHover: "#374151",
          optionActive: "#3b82f6",
          optionActiveText: "#fff",
          optionText: "#e2e8f0",
          optionHoverText: "#60a5fa",
          shadow: "0 8px 16px rgba(0,0,0,0.3)",
          iconColor: "#a0aec0",
          activeIconColor: "#60a5fa",
        };
      case "dedicated":
      default:
        return {
          trigger: C.bg2,
          triggerBorder: C.b2,
          triggerText: C.t1,
          triggerTextSecondary: C.t3,
          panel: C.bg1,
          panelBorder: C.b1,
          option: C.bg2,
          optionHover: C.bg3,
          optionActive: C.blue,
          optionActiveText: "#fff",
          optionText: C.t1,
          optionHoverText: C.blue,
          shadow: C.shadowLg || "0 10px 25px rgba(0,0,0,0.1)",
          iconColor: C.t3,
          activeIconColor: C.blue,
        };
    }
  };

  const colors = getModeColors();

  const getPadding = () => {
    switch (size) {
      case "sm": return "6px 10px";
      case "lg": return "12px 16px";
      case "md":
      default: return "9px 13px";
    }
  };

  const getFontSize = () => {
    switch (size) {
      case "sm": return 12;
      case "lg": return 14;
      case "md":
      default: return 13;
    }
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(e) {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Update selected label when value changes
  useEffect(() => {
    const selected = options.find(opt => 
      typeof opt === 'string' ? opt === value : opt.value === value
    );
    if (selected) {
      setSelectedLabel(typeof selected === 'string' ? selected : selected.label);
    }
  }, [value, options]);

  const handleSelect = (optionValue) => {
    onChange(optionValue);
    setIsOpen(false);
  };

  return (
    <div ref={containerRef} style={{ position: "relative", width: "100%" }}>
      {/* Trigger Button */}
      <button
        onClick={() => !disabled && setIsOpen(!isOpen)}
        disabled={disabled}
        style={{
          width: "100%",
          display: "flex",
          alignItems: "center",
          gap: 8,
          padding: getPadding(),
          background: colors.trigger,
          border: `1.5px solid ${colors.triggerBorder}`,
          borderRadius: 10,
          cursor: disabled ? "not-allowed" : "pointer",
          fontSize: getFontSize(),
          fontWeight: 500,
          color: selectedLabel ? colors.triggerText : colors.triggerTextSecondary,
          transition: "all 0.2s ease",
          opacity: disabled ? 0.5 : 1,
          outline: "none",
        }}
        onMouseEnter={e => {
          if (!disabled) {
            e.currentTarget.style.borderColor = colors.optionActive;
            e.currentTarget.style.boxShadow = `0 0 0 2px ${colors.optionActive}20`;
          }
        }}
        onMouseLeave={e => {
          if (!disabled) {
            e.currentTarget.style.borderColor = colors.triggerBorder;
            e.currentTarget.style.boxShadow = "none";
          }
        }}
      >
        {icon && <Ic n={icon} s={getFontSize() + 2} c={selectedLabel ? colors.activeIconColor : colors.iconColor} />}
        <span style={{ flex: 1, textAlign: "left", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
          {selectedLabel || placeholder}
        </span>
        <Ic 
          n="chevronDown" 
          s={getFontSize() + 2} 
          c={colors.iconColor} 
          style={{ 
            transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
            transition: "transform 0.2s ease",
            flexShrink: 0,
          }} 
        />
      </button>

      {/* Dropdown Panel */}
      {isOpen && (
        <div
          style={{
            position: "absolute",
            top: "calc(100% + 6px)",
            left: 0,
            right: 0,
            background: colors.panel,
            border: `1.5px solid ${colors.panelBorder}`,
            borderRadius: 10,
            boxShadow: colors.shadow,
            zIndex: 1000,
            overflow: "hidden",
            animation: "slideDown 0.2s ease",
          }}
        >
          <div style={{ maxHeight: "300px", overflowY: "auto" }}>
            {options.map((option, index) => {
              const optionValue = typeof option === 'string' ? option : option.value;
              const optionLabel = typeof option === 'string' ? option : option.label;
              const optionIcon = typeof option === 'object' ? option.icon : null;
              const isSelected = optionValue === value;

              return (
                <button
                  key={index}
                  onClick={() => handleSelect(optionValue)}
                  style={{
                    width: "100%",
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    padding: getPadding(),
                    background: isSelected ? colors.optionActive : colors.option,
                    border: "none",
                    cursor: "pointer",
                    fontSize: getFontSize(),
                    fontWeight: isSelected ? 600 : 500,
                    color: isSelected ? colors.optionActiveText : colors.optionText,
                    transition: "all 0.15s ease",
                    borderBottom: index < options.length - 1 ? `1px solid ${colors.panelBorder}` : "none",
                    outline: "none",
                    position: "relative",
                  }}
                  onMouseEnter={e => {
                    if (!isSelected) {
                      e.currentTarget.style.background = colors.optionHover;
                      e.currentTarget.style.color = colors.optionHoverText;
                    }
                  }}
                  onMouseLeave={e => {
                    if (!isSelected) {
                      e.currentTarget.style.background = colors.option;
                      e.currentTarget.style.color = colors.optionText;
                    }
                  }}
                >
                  {optionIcon && (
                    <Ic 
                      n={optionIcon} 
                      s={getFontSize() + 2} 
                      c={isSelected ? colors.optionActiveText : colors.optionText} 
                    />
                  )}
                  <span style={{ flex: 1, textAlign: "left" }}>{optionLabel}</span>
                  {isSelected && (
                    <Ic 
                      n="check" 
                      s={getFontSize() + 2} 
                      c={colors.optionActiveText} 
                      style={{ marginLeft: "auto", flexShrink: 0 }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      <style>{`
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
      `}</style>
    </div>
  );
}
