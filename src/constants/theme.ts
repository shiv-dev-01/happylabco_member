export const COLORS = {
  primary: {
    DEFAULT: "#2DAFAF", // HappyLabCo — brand teal
    50: "#EAFAFA",
    100: "#C5F0F0",
    200: "#8BE0E0",
    300: "#52D1D1",
    400: "#2DAFAF",
    500: "#258F8F",
    600: "#1D6F6F",
    700: "#165050",
    800: "#0E3030",
    900: "#071818",
  },
  secondary: {
    DEFAULT: "#FE6D4C", // HappyLabCo — brand coral
    50: "#FFF3EF",
    100: "#FFE0D8",
    200: "#FEC1B1",
    300: "#FEA289",
    400: "#FE8362",
    500: "#FE6D4C",
    600: "#E8502D",
    700: "#C03A1E",
    800: "#982D17",
    900: "#701F0F",
  },
  gray: {
    50: "#f9fafb",
    100: "#f3f4f6",
    200: "#e5e7eb",
    300: "#d1d5db",
    400: "#9ca3af",
    500: "#6b7280",
    600: "#4b5563",
    700: "#374151",
    800: "#1f2937",
    900: "#111827",
  },
} as const;

export const SHADOWS = {
  sm: "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
  md: "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
} as const;

export const BREAKPOINTS = {
  sm: "640px",
  md: "768px",
  lg: "1024px",
  xl: "1280px",
} as const;
