// Mirrors skills/temporal-asset/catalog/formats.json (asset skill, built in a parallel session).
export const FORMATS = [
  { id: "social-square", group: "Social", name: "Social square", size: "1080×1080", recipes: ["SO-01", "SO-05", "EV-05"] },
  { id: "social-portrait", group: "Social", name: "Social portrait 4:5", size: "1080×1350", recipes: ["SO-02", "SO-06", "EV-04"] },
  { id: "social-story", group: "Social", name: "Story 9:16", size: "1080×1920", recipes: ["SO-03", "EV-06"] },
  { id: "linkedin", group: "Social", name: "LinkedIn / X link card", size: "1200×627", recipes: ["SO-04", "EV-07"] },
  { id: "blog-header", group: "Web", name: "Blog header 16:9", size: "1600×900", recipes: ["BL-01", "BL-02", "BL-03"] },
  { id: "email-header", group: "Web", name: "Email header", size: "1200×400", recipes: ["EM-01", "EM-02"] },
  { id: "web-desktop", group: "Web", name: "Web page / hero (desktop)", size: "1440×810", recipes: [] },
  { id: "slide", group: "Slides", name: "Slide 16:9", size: "1920×1080", recipes: [] },
  { id: "one-pager-letter", group: "Print", name: "One-pager US Letter", size: "816×1056", recipes: ["OP-01", "OP-02"] },
  { id: "event-backdrop", group: "Events", name: "Stage backdrop", size: "3000×2000", recipes: ["EV-01"] },
  { id: "event-badge", group: "Events", name: "Attendee badge 4×6 in", size: "600×900", recipes: ["EV-03"] },
  { id: "event-signage", group: "Events", name: "Signage 24×36 in", size: "1200×1800", recipes: ["EV-02"] },
] as const;

export const LEADS = [
  { id: "grid", label: "Grid-led", hint: "Node grid or an expressive Grid/* as the structure." },
  { id: "collage", label: "Collage-led", hint: "Geometric blocks, an asteroid hero or a block alone, labels." },
  { id: "type", label: "Type-led", hint: "Big words, no imagery." },
  { id: "stat", label: "Stat-led", hint: "One hero number." },
  { id: "quote", label: "Quote-led", hint: "Customer quote, max ~20 words." },
  { id: "perspective", label: "Perspective-led", hint: "Horizon plane, 3D floor." },
  { id: "color-block", label: "Color-block", hint: "Flat accent fields." },
  { id: "photo", label: "Photo-led", hint: "Real people or event photos." },
] as const;
