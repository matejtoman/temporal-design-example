# What we take from Lovable

Sources: the customer story https://lovable.dev/customers/lovable-design and the interview
"Inside Lovable's Design Team" (Sneak Peek with Jay, Arthur Hilhorst, 56 min, transcript read in full).

## How Lovable's brand/design team works

**Creative OS (customer story)**
- **Hue, a Slack agent**: turns incoming requests into structured briefs (creative & production, design, social, website…).
- **Creative OS board**: one kanban for 4 disciplines (backlog → up next → in progress → in review → done). 100% of requests go through it, 50+ briefs a month.
- **Brand Hub** (self-serve, ~10k visits/month): logos, colors, typography, photos, voice rules, plus a **Brand Agent** prompt box.
  Self-serve tools: export logos in custom aspect ratios, generate branded LinkedIn banners, download press photos,
  format email signatures. The Brand Agent is also reachable from Claude/ChatGPT through an MCP.
- Their framing: "brand standards turned into software the whole company can run on".

**Designer workflow (interview)**
- **Code is the source of truth**, not the design file. Their design system ("Pulse") has a CLI the agent taps so it
  uses the right tokens and components. **CI fails on raw hex values.**
- **Agent-first exploration**: ask the agent for 5–20 variants, pick the strongest, then refine by hand. Name every
  variant so it's easy to reference.
- **Comments as agent context**: leave comments on the canvas, paste the frame link to the agent, it reads and resolves
  them. Crit feedback becomes the next prompt with no copy-pasting.
- **Messy topic boards** (one frame per topic) to see the evolution, instead of many pages.
- **Small self-serve internal tools** replace repetitive designer work: e.g. a connector-logo hub (drop an SVG, a
  mini canvas with presets and a blur preview to balance it, save, everyone can grab the SVG) plus a Slack bot that
  answers "do we have the Gmail logo?" and deep-links into the hub.
- The deliverable is often a working thing (draft PR / feature flag), not a spec.
- Judgment still matters: foundations (color, type, rhythm, layout) are what let you pick the right variant.
- Be intentional before prompting; start small and build up.

## What this means for Temporal

1. **Brand Hub (web, in the repo)**: self-serve portal reading straight from `tokens/` (exported from Figma), so it never
   drifts. Sections: logo, color, type, grids, collage, graphic elements, components, imagery, voice, accessibility,
   rules index, templates/recipes, downloads. Self-serve generators: logo export, email signature, LinkedIn banner/social
   card from a template.
2. **Brand Agent = a Claude skill** that builds assets in Figma from our components and recipes: always several named
   variants, contrast audit, then the designer picks and refines. It can also **read Figma comments on a frame and
   address them** (Figma MCP `get_comments`).
3. **Guardrails like their CI**: token-only rule and the WCAG contrast audit run on everything the agent makes.
4. Later: request intake → brief (Slack), and a production board.
