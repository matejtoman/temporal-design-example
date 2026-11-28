export type NavItem = { href: string; label: string; badge?: string };
export const NAV: { group: string; items: NavItem[] }[] = [
  { group: "Start", items: [{ href: "/", label: "Home" }, { href: "/style-dna/", label: "Style DNA", badge: "New" }] },
  {
    group: "Foundations",
    items: [
      { href: "/logo/", label: "Logo" },
      { href: "/ziggy/", label: "Ziggy", badge: "New" },
      { href: "/color/", label: "Color" },
      { href: "/typography/", label: "Typography" },
      { href: "/grids/", label: "Grids" },
      { href: "/imagery/", label: "Imagery" },
    ],
  },
  {
    group: "Graphics",
    items: [
      { href: "/collage/", label: "Collage" },
      { href: "/graphic-elements/", label: "Graphic elements" },
    ],
  },
  {
    group: "Build",
    items: [
      { href: "/components/", label: "Components" },
      { href: "/content-blocks/", label: "Content blocks" },
      { href: "/templates/", label: "Templates" },
    ],
  },
  {
    group: "Rules",
    items: [
      { href: "/accessibility/", label: "Accessibility" },
      { href: "/rules/", label: "Rules index" },
      { href: "/markdown/", label: "Markdown", badge: "Draft" },
      { href: "/voice/", label: "Voice & tone", badge: "Missing" },
    ],
  },
  {
    group: "Tools",
    items: [
      { href: "/tools/logo-exporter/", label: "Logo exporter" },
      { href: "/tools/social-card/", label: "Social share card" },
      { href: "/tools/social-posts/", label: "Social posts" },
      { href: "/tools/email-signature/", label: "Email signature" },
    ],
  },
];
