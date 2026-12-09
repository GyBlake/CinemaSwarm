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
