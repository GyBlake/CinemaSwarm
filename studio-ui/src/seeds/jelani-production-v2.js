const CASTING_PREVIEW_DATA_URI = "data:image/webp;base64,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";

export const JELANI_CASTING_REFERENCE = {
  assetId: "asset-jelani-casting-v1",
  name: "Jelani · approved casting reference · royal vision wardrobe",
  kind: "Image",
  mime: "image/webp",
  dataUri: CASTING_PREVIEW_DATA_URI,
  originalFile: "Jelani_Casting_Reference.png",
  originalSha256: "1e6851457f1944c7c024e896d89a2622e144492dbbfcf14c3837433eda37f9d4",
  approvalStatus: "APPROVED PRIMARY CASTING IDENTITY",
  sourceManifest: "Jelani_Season_1_Studio.json · 2026-11-26",
  notes: "This webp is a display-sized rendition of the approved original. Use it for identity reference, not as a wardrobe lock. The royal-vision costume is not Jelani's opening fisherman-era wardrobe."
};

export const JELANI_E01_SCREENPLAY = {
  id: "jelani-s01-e01-screenplay-v1",
  title: "The Unclassified",
  revision: "World Seed 001 · screenplay draft 1",
  status: "DRAFT · DIRECTOR REVIEW REQUIRED",
  source: "User-provided World Seed 001 uploaded 2026-12-09",
  runtimeSeconds: null,
  sceneCount: 8,
  editorialNote: "This draft expands the source's eight opening storyboard shots into screenplay scenes. Dialogue and protagonist interiority are limited to lines present in the source. The more detailed lens, blocking, focus and coverage notes are proposed Director of Photography elaborations, not creator-approved shot locks. No episode runtime or timecodes are inferred.",
  scenes: [
    {
      id: "jelani-e01-s01",
      number: 1,
      title: "The World",
      slugline: "EXT. OUTER ARCHIPELAGO — SUNRISE",
      action: "A tropical archipelago opens at first light. Fishing vessels cross the water between working islands. The camera descends toward a coastal settlement as the day begins: boats move through familiar routes, crews prepare their nets, and the harbor operates as a living source of work, food, trade and passage. The world is beautiful, but it is not empty or decorative. People are already working within it.",
      dialogue: [],
      internalThought: "",
      performance: "No protagonist reveal is required in the opening aerial. Let ordinary maritime life establish the scale and economic rhythm before the camera finds Jelani.",
      camera: {
        sourceDirection: "Aerial establishing shot of the archipelago at sunrise. Fishing vessels cross the turquoise waters. Camera slowly descends toward the village.",
        framing: "Extreme wide establishing → wide harbor approach",
        lens: "Proposed 24 mm aerial equivalent, opening to a 28–35 mm environmental view on descent.",
        movement: "Slow, stabilized descending aerial. Avoid a fast drone dive or ornamental orbit.",
        composition: "Hold a readable horizon and layered geography: open water, reef edge, vessels, settlement and rising land. Keep boats on motivated travel lines.",
        focus: "Deep focus across the geography; no artificial subject blur.",
        lighting: "Natural early-morning warmth with atmospheric haze. Water highlights remain controlled and physically plausible.",
        coverage: ["Master aerial geography", "Harbor traffic detail", "Settlement approach"]
      },
      sound: "Ocean ambience and a warm Caribbean instrumental score. Let the score establish the series identity; keep it spacious and subordinate to the world.",
      continuity: "This is the opening image of Season One. Do not show the Registry, cultivation interface, or Nexus."
    },
    {
      id: "jelani-e01-s02",
      number: 2,
      title: "The Work",
      slugline: "EXT. FISHING VESSEL — MORNING",
      action: "Close on Jelani's hands hauling a wet fishing net over the side. Rope bites across his palms. Water falls from the mesh and the wooden hull shifts against the swell. Cut to Jelani's face as he studies the water instead of the catch. His attention is alert and practical, formed by work rather than ceremony.",
      dialogue: [],
      internalThought: "",
      performance: "Jelani is eighteen and physically conditioned by fishing labor. His focus is natural and observant. Do not make him look aristocratic, polished or already supernaturally empowered. His approved casting reference anchors facial identity only; this scene uses a provisional, practical fisherman-era wardrobe.",
      camera: {
        sourceDirection: "Close-up of Jelani's hands hauling fishing nets. Cut to his face as he studies the water.",
        framing: "Tactile hand insert → intimate medium close-up",
        lens: "Proposed 50 mm detail lens for the hands; 65 mm portrait focal intent for the face.",
        movement: "Begin locked on the net under tension. Cut to a restrained shoulder-height angle; allow the boat's movement to motivate only subtle camera drift.",
        composition: "Hands and net fill the first frame. The face should be framed with a portion of the waterline visible to preserve his relationship to the sea.",
        focus: "Shallow enough to isolate the hands, then a deliberate focus hold on Jelani's eyes. Do not add glow or energy effects.",
        lighting: "Natural sun bounce from the water, soft directional morning light and believable skin texture.",
        coverage: ["Net and hand detail", "Face studying the water", "Optional older-fisherman reaction only if included in the next scene"]
      },
      sound: "Rope strain, water against the hull, wood creaking, distant voices and a restrained continuation of the opening score.",
      continuity: "Jelani is still an apprentice. No signature weapon, royal clothing, glowing eyes or Nexus interface."
    },
    {
      id: "jelani-e01-s03",
      number: 3,
      title: "The Talent",
      slugline: "EXT. FISHING VESSEL — CONTINUOUS",
      action: "Jelani looks toward a patch of apparently empty water. He reads movement below the visible surface and gives an instruction without turning it into a performance. The older fisherman looks at him skeptically. The moment is small: Jelani is confident because he has learned to observe the sea, not because he is announcing a power.",
      dialogue: [{ speaker: "JELANI", line: "Turn us east. They're moving beneath the current." }],
      internalThought: "",
      performance: "Quiet confidence, not arrogance. The older fisherman registers skepticism. Jelani should not smirk at the other man's doubt or explain his perception.",
      camera: {
        sourceDirection: "Medium close-up. Jelani looks toward a patch of apparently empty water.",
        framing: "Medium close-up with motivated reaction coverage",
        lens: "Proposed 50–65 mm portrait focal intent.",
        movement: "A restrained push-in as Jelani identifies the movement; cut to the older fisherman's skeptical reaction, then return to Jelani.",
        composition: "Keep Jelani's eyeline and the empty-looking water in a coherent screen direction. Avoid a literal fish reveal unless later approved.",
        focus: "Hold on Jelani's eyes, then allow the water to sit slightly soft in the same visual axis.",
        lighting: "Natural maritime daylight. No supernatural lighting or visualized sonar.",
        coverage: ["Jelani medium close-up", "Older fisherman's reaction", "Waterline insert without revealing the fish"]
      },
      sound: "Natural sea and vessel sound. Keep music low enough for dialogue and the quiet confidence of the performance.",
      continuity: "This is innate maritime perception, not cultivation, a formal rank, or a Nexus notification."
    },
    {
      id: "jelani-e01-s04",
      number: 4,
      title: "The Rite",
      slugline: "INT. ASCENSION REGISTRY HALL — DAY",
      action: "The fishing settlement gives way to a ceremonial hall built to make the Registry appear permanent and authoritative. Young initiates stand in line before the assessment instrument. Officials oversee the rite while families and peers watch. The instrument is central to the room, but the people waiting to be classified are the emotional center of the scene.",
      dialogue: [],
      internalThought: "",
      performance: "Jelani enters as one initiate among many. Kade is present as his childhood companion. The scene should show the social weight of the rite without explaining the entire classification system in dialogue.",
      camera: {
        sourceDirection: "Wide shot of the ceremonial hall. Initiates line up before the Registry.",
        framing: "Symmetrical wide master with controlled human-scale inserts",
        lens: "Proposed 24–28 mm for the room; 50 mm for faces in the line.",
        movement: "Slow lateral track along the initiates, settling on Jelani as his turn approaches.",
        composition: "Use the architecture to make the institution feel imposing. Keep the crystalline instrument visible in the master.",
        focus: "Deep focus for the master; selective facial focus in inserts.",
        lighting: "Formal, controlled daylight and architectural practicals. The room should feel institutional, not magical.",
        coverage: ["Hall master", "Registry instrument", "Jelani and Kade in the queue", "Official overseeing the rite"]
      },
      sound: "Ceremonial orchestration and crowd ambience. The musical language should feel institutional and distinct from the village theme.",
      continuity: "The Registry measures recognized biological, cognitive, elemental and cultivation attributes. Do not make it the private Nexus."
    },
    {
      id: "jelani-e01-s05",
      number: 5,
      title: "The Anomaly",
      slugline: "INT. ASCENSION REGISTRY HALL — AT THE INSTRUMENT",
      action: "Jelani places his hand against the Registry crystal. Its light begins pulsing irregularly. The display destabilizes: symbols overlap, the resonance changes and the instrument fails to resolve a stable reading. The scene is about a measurement system failing, not about Jelani winning a public spectacle.",
      dialogue: [],
      internalThought: "",
      performance: "Jelani waits for the expected result. His attention shifts from the crystal to the officials as the delay lengthens. Keep his reaction contained until the result is spoken.",
      camera: {
        sourceDirection: "Extreme close-up of the crystal as Jelani places his hand against it. Light begins pulsing irregularly.",
        framing: "Extreme macro insert, then a controlled reaction cut",
        lens: "Proposed 90–100 mm macro focal intent.",
        movement: "Locked camera. Let the crystal's irregular pulse create the motion within frame.",
        composition: "Hand, crystal and overlapping unreadable Registry symbols. Keep the visual language distinct from any later Nexus overlay.",
        focus: "Rack from Jelani's hand to the unstable crystal surface; do not add legible system text.",
        lighting: "The crystal provides a localized change in illumination only. Preserve realistic reflections and exposure.",
        coverage: ["Hand touching crystal", "Irregular crystal pulse", "Overlapping Registry symbols", "Official noticing the failure"]
      },
      sound: "Low-frequency resonance. Let the music drop away as the display destabilizes.",
      continuity: "This is the external imperial assessment instrument. The Nexus has not awakened and must not appear."
    },
    {
      id: "jelani-e01-s06",
      number: 6,
      title: "Undetermined",
      slugline: "INT. ASCENSION REGISTRY HALL — CONTINUOUS",
      action: "The display freezes. The official's expression changes as the reading remains unresolved. The official speaks plainly. Jelani asks what it means. The answer lands without ceremony: there is no recognized placement for him. The exact result remains visible as CLASSIFICATION: UNDETERMINED.",
      dialogue: [
        { speaker: "OFFICIAL", line: "The classification cannot be resolved." },
        { speaker: "JELANI", line: "What does that mean?" },
        { speaker: "OFFICIAL", line: "It means there is no recognized placement for you." }
      ],
      internalThought: "",
      performance: "Jelani moves from confusion into restrained disbelief. Avoid melodramatic collapse. The humiliation is public, procedural and quiet.",
      camera: {
        sourceDirection: "The display freezes. The official's expression changes. Hold on the result, then Jelani's reaction.",
        framing: "Registry display insert → official close-up → Jelani close-up",
        lens: "Proposed 85 mm portrait focal intent for the reaction coverage.",
        movement: "Locked-off coverage. Let pauses and eyelines carry the scene.",
        composition: "Show the exact classification clearly, then cut to the official and Jelani on matched eyelines.",
        focus: "Keep the result legible during the insert. Hold sharp focus on Jelani's eyes through the emotional beat.",
        lighting: "Ceremonial hall lighting remains unchanged. The emotional turn comes from faces and silence, not a color effect.",
        coverage: ["Frozen Registry result", "Official close-up", "Jelani reaction close-up", "Kade or peer reaction only as a brief contextual insert"]
      },
      sound: "A brief drop in score. Leave clean space for the official's words and Jelani's response.",
      continuity: "The exact official result is CLASSIFICATION: UNDETERMINED. It does not mean weakness and does not reveal the Nexus."
    },
    {
      id: "jelani-e01-s07",
      number: 7,
      title: "Exclusion",
      slugline: "EXT. ACADEMY GATES — DAY",
      action: "Jelani stands outside the academy gates while other initiates enter the institution that has become available to them. Kade looks back at Jelani, then continues inside. The gate and the distance between them remain visible. No speech is needed to explain the separation.",
      dialogue: [],
      internalThought: "",
      performance: "Kade's look-back should be conflicted, not a full betrayal. Jelani absorbs the exclusion without collapsing or turning the moment into a revenge pose.",
      camera: {
        sourceDirection: "Long shot. Jelani stands outside the academy gates while other initiates enter. His childhood companion looks back but continues walking.",
        framing: "Long-lens wide with strong negative space",
        lens: "Proposed 70–85 mm compression for the gate and the separation.",
        movement: "Static frame. Let the other initiates move through the gate while Jelani remains still.",
        composition: "Place Jelani outside the architectural threshold. Keep Kade's turn-back visible but brief.",
        focus: "Deep enough to read the gate and the people crossing it. Avoid shallow focus that hides the institutional separation.",
        lighting: "Neutral daylight. No dramatic storm or supernatural effect.",
        coverage: ["Static long shot", "Kade's look-back", "Jelani isolated outside the threshold"]
      },
      sound: "The score shifts into a melancholy variation of the opening theme. Carry the same melody into a changed emotional register.",
      continuity: "Kade qualifies for academy training. His look-back is not a final severing of the friendship."
    },
    {
      id: "jelani-e01-s08",
      number: 8,
      title: "The Promise",
      slugline: "EXT. SHORELINE — TIME NOT SPECIFIED",
      action: "Jelani looks toward the horizon. He has no institutional path forward, but he has not surrendered his relationship with the sea. Hold on his face long enough for the decision to settle. Cut to black.",
      dialogue: [],
      internalThought: "If they won't show me the way, I'll find my own.",
      performance: "Resolve is quiet and personal. This is not a premature declaration of conquest or a supernatural awakening.",
      camera: {
        sourceDirection: "Close-up of Jelani looking toward the horizon. Hold, then cut to black.",
        framing: "Intimate close-up with a restrained horizon cue",
        lens: "Proposed 85 mm portrait focal intent.",
        movement: "Very subtle push-in or locked close-up; choose one after director review.",
        composition: "Keep the horizon as a soft contextual element, not a heroic landscape reveal.",
        focus: "Hold on Jelani's eyes. Do not add blue-gold luminescence or a system reflection.",
        lighting: "Natural light consistent with the preceding sequence. The source does not specify a sunset or a precise time.",
        coverage: ["Jelani close-up", "Optional eye-line horizon insert", "Cut to black"]
      },
      sound: "Let the melancholy opening theme settle. Give the final thought a deliberate pocket of silence before the cut.",
      continuity: "Episode hook. No Nexus, no awakening, no unexplained power effect in this opening chapter."
    }
  ]
};
