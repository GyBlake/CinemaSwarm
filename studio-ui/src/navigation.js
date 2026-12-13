export const NAV_GROUPS = [
  { label: "PLAN", items: [["Overview", "◈"], ["Worlds", "◎"], ["Characters", "♙"], ["Episodes", "▤"], ["Script", "✎"], ["Panel Board", "▦"]] },
  { label: "CREATE", items: [["Generation Desk", "✧"], ["Asset Library", "▧"], ["Sound Studio", "♫"]] },
  { label: "MANAGE", items: [["Review & Governance", "✓"], ["Cloud & Sync", "☁"], ["Sitemap", "⌘"]] }
];

export const NAV = NAV_GROUPS.flatMap((group) => group.items);
export const ROUTES = Object.fromEntries(NAV.map(([label]) => [
  label,
  "/studio/" + label.toLowerCase().replaceAll(" & ", "-").replaceAll(" ", "-")
]));
export const ROUTE_PAGES = Object.fromEntries(Object.entries(ROUTES).map(([label, path]) => [path, label]));

export function pageFromPath(pathname = "/") {
  const path = pathname.replace(/\/+$/, "") || "/";
  return ROUTE_PAGES[path] || "Overview";
}

export function pathForPage(label) {
  return ROUTES[label] || ROUTES.Overview;
}

export const SITEMAP_SECTIONS = [
  { key: "PLAN", title: "Plan the world", description: "Establish the source of truth before production begins.", pages: ["Overview", "Worlds", "Characters", "Episodes", "Script", "Panel Board"] },
  { key: "CREATE", title: "Make the media", description: "Generate, organize and shape the visual and audio language.", pages: ["Generation Desk", "Asset Library", "Sound Studio"] },
  { key: "MANAGE", title: "Protect and deliver", description: "Review canon, manage project state and understand the workspace.", pages: ["Review & Governance", "Cloud & Sync", "Sitemap"] }
];

export const PAGE_DESCRIPTIONS = {
  "Overview": "Your production pulse, active world and next actions.",
  "Worlds": "World bible, premise, genre and canon guardrails.",
  "Characters": "Cast profiles, identity anchors, voice and continuity.",
  "Episodes": "Season structure, episode order and production status.",
  "Script": "Scenes, dialogue, performance and camera direction.",
  "Panel Board": "Shot-by-shot storyboards, beats and visual continuity.",
  "Generation Desk": "Compile and hand off image, video, audio and 3D work.",
  "Asset Library": "Find, review and link the media used in production.",
  "Sound Studio": "Arrange score, ambience, dialogue and sound cues.",
  "Review & Governance": "Narrative, canon and visual-continuity gates.",
  "Cloud & Sync": "Account, cloud project and explicit workspace sync.",
  "Sitemap": "The complete CinemaSwarm workspace map and route directory."
};
