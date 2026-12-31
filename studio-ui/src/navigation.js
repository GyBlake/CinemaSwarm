export const NAV_GROUPS = [
  { label: "PLAN", items: [["Overview", "◈"], ["Worlds", "◎"], ["Characters", "♙"], ["Episodes", "▤"], ["Production Run", "⇥"], ["Script", "✎"], ["Panel Board", "▦"]] },
  { label: "CREATE", items: [["Generation Desk", "✧"], ["Asset Library", "▧"], ["Sound Studio", "♫"]] },
  { label: "MANAGE", items: [["Agent Registry", "♧"], ["Review & Governance", "✓"], ["Cloud & Sync", "☁"], ["Sitemap", "⌘"]] }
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
  { key: "PLAN", title: "Plan the world", description: "Establish the source of truth before production begins.", pages: ["Overview", "Worlds", "Characters", "Episodes", "Production Run", "Script", "Panel Board"] },
  { key: "CREATE", title: "Make the media", description: "Generate, organize and shape the visual and audio language.", pages: ["Generation Desk", "Asset Library", "Sound Studio"] },
  { key: "MANAGE", title: "Protect and deliver", description: "Review canon, manage project state and understand the workspace.", pages: ["Agent Registry", "Review & Governance", "Cloud & Sync", "Sitemap"] }
];


/**
 * The sitemap is also the visual production map.
 * Row order describes the real hand-off sequence. Reverse rows read right-to-left
 * on wide screens and return to logical top-to-bottom order on narrow screens.
 */
export const CINEMASWARM_CANONICAL_WORLDS = [
  { id: "world-nexus-genesis", title: "Nexus Genesis", subtitle: "The world that remembers its origins", source: "Nexus Genesis seed package", route: "Worlds" },
  { id: "world-transmigration-phantom-kernel", title: "The Transmigration of the Phantom Kernel", subtitle: "Independent myth-tech science-fiction universe", source: "Phantom Kernel source dossier", route: "Worlds" },
  { id: "world-through-the-dust-duat", title: "Through the Dust: Duat", subtitle: "The Pharaoh's Passage · 150-episode production", source: "Three-season production dossier", route: "Worlds" },
  { id: "world-jelani", title: "The Pelagic Crown: Jelani", subtitle: "Afro-Caribbean mythic maritime saga", source: "Jelani world seed and production records", route: "Worlds" }
];

export const PRODUCTION_MAP_STAGES = [
  {
    id: "01",
    key: "FOUNDATION",
    phase: "PLAN",
    direction: "forward",
    title: "Establish the story world",
    description: "The workspace opens into a world bible and a stable cast, which become the source of truth for every episode.",
    handoff: "World canon + cast continuity become the episode foundation.",
    crossfeed: "SIDE FEEDS  Worlds → Episodes  ·  Characters → Episodes",
    pages: ["Overview", "Worlds", "Characters"]
  },
  {
    id: "02",
    key: "STORY DESIGN",
    phase: "PLAN",
    direction: "reverse",
    title: "Turn episodes into a visual sequence",
    description: "Episode structure becomes scenes and dialogue, then the panel board translates those scenes into directed shots.",
    handoff: "The script becomes a sequenced storyboard.",
    crossfeed: "SIDE FEEDS  Script → Panel Board  ·  Panel Board → Generation + Sound",
    pages: ["Episodes", "Script", "Panel Board", "Production Run"]
  },
  {
    id: "03",
    key: "MEDIA PRODUCTION",
    phase: "CREATE",
    direction: "forward",
    title: "Create the picture and sound",
    description: "Shot plans feed the generation desk. Visual assets and sound cues are organized as one connected episode package.",
    handoff: "Generated and imported media feed the review gates.",
    crossfeed: "JOIN POINT  Asset Library + Sound Studio → Review & Governance",
    pages: ["Generation Desk", "Asset Library", "Sound Studio"]
  },
  {
    id: "04",
    key: "GOVERNANCE & DELIVERY",
    phase: "MANAGE",
    direction: "reverse",
    title: "Review, preserve and navigate",
    description: "Narrative, canon and visual decisions protect the work. Cloud snapshots are explicit; this map remains the directory for the whole studio.",
    handoff: "Approved decisions inform an explicit, recoverable workspace snapshot.",
    crossfeed: "DELIVERY  Review decisions → Explicit Cloud snapshot",
    pages: ["Agent Registry", "Review & Governance", "Cloud & Sync", "Sitemap"]
  }
];

export const PRODUCTION_MAP_NODES = {
  "Overview": { detail: "Production pulse, active world and next actions.", input: "Season workspace", output: "World seed", icon: "◈" },
  "Worlds": { detail: "World bible, premise, genre, institutions and canon guardrails.", input: "World seed", output: "Canon for cast + episodes", icon: "◎" },
  "Characters": { detail: "Cast identity anchors, voice references and continuity state.", input: "World canon", output: "Cast continuity", icon: "♙" },
  "Episodes": { detail: "Season order, episode structure, synopsis and production status.", input: "World + cast", output: "Episode outline", icon: "▤" },
  "Production Run": { detail: "World-scoped production checklist, dependencies, media evidence and archive status.", input: "Generated world + episodes", output: "Verified production package", icon: "⇥" },
  "Script": { detail: "Scenes, dialogue, performance, blocking and camera direction.", input: "Episode outline", output: "Scenes + dialogue", icon: "✎" },
  "Panel Board": { detail: "Shot-by-shot storyboards, beats, framing and visual continuity.", input: "Script scenes", output: "Shot briefs", icon: "▦" },
  "Generation Desk": { detail: "Image, video, audio and 3D generation planning and handoff.", input: "Shot briefs", output: "Media generation jobs", icon: "✧" },
  "Asset Library": { detail: "Find, approve, version and link the media used in production.", input: "Generated + imported media", output: "Registered production assets", icon: "▧" },
  "Sound Studio": { detail: "Arrange score, ambience, dialogue, Foley and sound cues.", input: "Panel audio direction", output: "Episode sound package", icon: "♫" },
  "Agent Registry": { detail: "Govern agent identity, lifecycle, autonomy, permissions and bounded jurisdiction.", input: "Agent profiles + task domains", output: "Authorized agent capabilities", icon: "♧" },
  "Review & Governance": { detail: "Separate narrative, canon-integrity and visual-continuity decisions.", input: "Story + picture + sound", output: "Review decisions", icon: "✓" },
  "Cloud & Sync": { detail: "Account, cloud project and explicit local-to-cloud workspace snapshots.", input: "Reviewed workspace", output: "Recoverable cloud snapshot", icon: "☁" },
  "Sitemap": { detail: "The complete system map, production handoffs and direct route directory.", input: "All studio modules", output: "Direct navigation", icon: "⌘" }
};

export const PRODUCTION_MAP_DEPENDENCIES = [
  ["Overview", "Worlds"],
  ["Worlds", "Characters"],
  ["Worlds", "Episodes"],
  ["Characters", "Episodes"],
  ["Episodes", "Script"],
  ["Episodes", "Production Run"],
  ["Production Run", "Review & Governance"],
  ["Production Run", "Cloud & Sync"],
  ["Script", "Panel Board"],
  ["Panel Board", "Generation Desk"],
  ["Panel Board", "Sound Studio"],
  ["Generation Desk", "Asset Library"],
  ["Asset Library", "Review & Governance"],
  ["Sound Studio", "Review & Governance"],
  ["Worlds", "Agent Registry"],
  ["Agent Registry", "Review & Governance"],
  ["Review & Governance", "Cloud & Sync"]
];

export const PAGE_DESCRIPTIONS = {
  "Overview": "Your production pulse, active world and next actions.",
  "Worlds": "World bible, premise, genre and canon guardrails.",
  "Characters": "Cast profiles, identity anchors, voice and continuity.",
  "Episodes": "Season structure, episode order and production status.",
  "Production Run": "Track every production gate for one world, from genesis to archive.",
  "Script": "Scenes, dialogue, performance and camera direction.",
  "Panel Board": "Shot-by-shot storyboards, beats and visual continuity.",
  "Generation Desk": "Compile and hand off image, video, audio and 3D work.",
  "Asset Library": "Find, review and link the media used in production.",
  "Sound Studio": "Arrange score, ambience, dialogue and sound cues.",
  "Agent Registry": "Agent identity, lifecycle, autonomy, permissions and jurisdiction boundaries.",
  "Review & Governance": "Narrative, canon and visual-continuity gates.",
  "Cloud & Sync": "Account, cloud project and explicit workspace sync.",
  "Sitemap": "The complete CinemaSwarm workspace map and route directory."
};
