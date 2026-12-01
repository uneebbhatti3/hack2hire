// Placeholder platform name (decision D15 in docs/DECISIONS.md).
export const PLATFORM_NAME = "UMT ACM Hackathons";

// Only link to sections on this page. No auth, event, privacy or contact
// pages exist yet, so nothing may link to them.
export const NAV_LINKS = [
  { label: "How it works", href: "#how-it-works" },
  { label: "Features", href: "#features" },
  { label: "Before you join", href: "#before-you-join" },
  { label: "FAQ", href: "#faq" },
] as const;
