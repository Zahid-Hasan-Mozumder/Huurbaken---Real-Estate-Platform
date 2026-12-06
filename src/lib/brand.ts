export interface BrandColorToken {
  name: string;
  token: string;
  cssVar: string;
  hex: string;
  group: "Primary" | "Accent" | "Neutral" | "Semantic";
  usage: string;
  textOnSwatch: "light" | "dark";
}

export const BRAND_COLORS: readonly BrandColorToken[] = [
  {
    name: "Forest Deep",
    token: "forest-950",
    cssVar: "--hb-forest-950",
    hex: "#0C261D",
    group: "Primary",
    usage: "Primary button hover states, dark footer and high-contrast hero bands",
    textOnSwatch: "light",
  },
  {
    name: "Heritage Forest",
    token: "forest-900",
    cssVar: "--hb-forest-900",
    hex: "#13382B",
    group: "Primary",
    usage: "Primary brand color, logo mark & wordmark, primary CTAs, dark sections",
    textOnSwatch: "light",
  },
  {
    name: "Muted Forest",
    token: "forest-700",
    cssVar: "--hb-forest-700",
    hex: "#245945",
    group: "Primary",
    usage: "Secondary links, active navigation indicators, subtle architectural icons",
    textOnSwatch: "light",
  },
  {
    name: "Sage Tint",
    token: "forest-50",
    cssVar: "--hb-forest-50",
    hex: "#EAF2EE",
    group: "Primary",
    usage: "Soft icon badges, active filter pills, trust callout backgrounds",
    textOnSwatch: "dark",
  },
  {
    name: "Architectural Gold",
    token: "gold-500",
    cssVar: "--hb-gold-500",
    hex: "#C8942E",
    group: "Accent",
    usage: "Logo swoosh, focus rings, key editorial highlights and dividers",
    textOnSwatch: "dark",
  },
  {
    name: "Deep Ochre",
    token: "gold-600",
    cssVar: "--hb-gold-600",
    hex: "#A9781D",
    group: "Accent",
    usage: "Accent hover states and accessible gold text highlights",
    textOnSwatch: "light",
  },
  {
    name: "Warm Gold Light",
    token: "gold-400",
    cssVar: "--hb-gold-400",
    hex: "#D9A842",
    group: "Accent",
    usage: "Reversed logo swoosh and gold accents on dark Forest Green surfaces",
    textOnSwatch: "dark",
  },
  {
    name: "Warm Sandstone",
    token: "sand-100",
    cssVar: "--hb-sand-100",
    hex: "#F3ECE0",
    group: "Accent",
    usage: "Alternating editorial sections, process timelines, callout cards",
    textOnSwatch: "dark",
  },
  {
    name: "Warm Canvas",
    token: "canvas",
    cssVar: "--hb-canvas",
    hex: "#FAF9F5",
    group: "Neutral",
    usage: "Primary page background (editorial alabaster off-white)",
    textOnSwatch: "dark",
  },
  {
    name: "Pure Surface",
    token: "surface",
    cssVar: "--hb-surface",
    hex: "#FFFFFF",
    group: "Neutral",
    usage: "Elevated cards, property submission form container, sticky navbar, FAQ items",
    textOnSwatch: "dark",
  },
  {
    name: "Stone Border",
    token: "border",
    cssVar: "--hb-border",
    hex: "#E3E1D8",
    group: "Neutral",
    usage: "Hairline section dividers, card outlines, form input borders",
    textOnSwatch: "dark",
  },
  {
    name: "Primary Ink",
    token: "ink-900",
    cssVar: "--hb-ink-900",
    hex: "#161E1B",
    group: "Neutral",
    usage: "Headings, primary body copy, high-legibility labels",
    textOnSwatch: "light",
  },
  {
    name: "Secondary Ink",
    token: "ink-600",
    cssVar: "--hb-ink-600",
    hex: "#4B5852",
    group: "Neutral",
    usage: "Subtitles, supporting paragraphs, card descriptions",
    textOnSwatch: "light",
  },
  {
    name: "Muted Ink",
    token: "ink-500",
    cssVar: "--hb-ink-500",
    hex: "#5E6B65",
    group: "Neutral",
    usage: "Form placeholders, helper captions, metadata (WCAG AA compliant)",
    textOnSwatch: "light",
  },
  {
    name: "Success",
    token: "success",
    cssVar: "--hb-success",
    hex: "#1E6B45",
    group: "Semantic",
    usage: "Form submission confirmation and verified states (bg #EAF6F0)",
    textOnSwatch: "light",
  },
  {
    name: "Error",
    token: "error",
    cssVar: "--hb-error",
    hex: "#B42318",
    group: "Semantic",
    usage: "Validation errors and failed submission alerts (bg #FEF3F2)",
    textOnSwatch: "light",
  },
  {
    name: "Warning",
    token: "warning",
    cssVar: "--hb-warning",
    hex: "#B54708",
    group: "Semantic",
    usage: "Duplicate submission notices and caution banners (bg #FFFAEB)",
    textOnSwatch: "light",
  },
] as const;

export const BRAND_TYPOGRAPHY = {
  display: {
    name: "Plus Jakarta Sans",
    cssVar: "--font-plus-jakarta",
    weights: ["500", "600", "700", "800"],
    role: "Display headlines, section titles, card titles, and brand wordmark",
  },
  body: {
    name: "Inter",
    cssVar: "--font-inter",
    weights: ["400", "500", "600", "700"],
    role: "Body copy, navigation links, form inputs, validation messages, and FAQ answers",
  },
} as const;

export const BRAND_ASSETS = {
  logoPrimary: "/brand/huurbaken-logo.svg",
  logoLight: "/brand/huurbaken-logo-light.svg",
  logoMark: "/brand/huurbaken-mark.svg",
  faviconIco: "src/app/favicon.ico",
  faviconSvg: "src/app/icon.svg",
  appleIcon: "src/app/apple-icon.png",
} as const;
