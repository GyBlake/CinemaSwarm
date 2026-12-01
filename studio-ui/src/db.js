const DB_NAME = "cinemaswarm-studio";
const DB_VERSION = 2;
const STORES = ["worlds", "episodes", "panels", "assets", "cues", "reviews"];

const seed = {
  worlds: [{
    id: "world-jelani",
    name: "Jelani",
    genre: "Afro-Caribbean mythic sci-fi fantasy",
    logline: "A Maroon sea captain navigates a world where maritime power, cultivation, and the stars shape the high seas.",
    canon: "Jelani is a locally prominent sovereign, unlicensed Maroon sea captain. His ambition is to dominate high-seas trade, not to rule territory or restore a flag. The Crown brands him a pirate; he initially rejects the label and later reclaims it as freedom rather than lawlessness. His innate astral maritime navigation develops through water, land, sky, celestial, dimensional, and destiny navigation. The Nexus System is private to Jelani and activates only at the established abyssal crossing. No other character knows about it.",
    status: "Active",
    createdAt: "2026-12-01T00:00:00.000Z"
  }],
  episodes: [{
    id: "jelani-s01-e05",
    worldId: "world-jelani",
    number: 5,
    title: "Episode 05 · Working title",
    synopsis: "Current production records cover the Breakwater auction, the registry loft, and the auction-platform bidding sequence.",
    status: "In production",
    targetRuntime: "6–8 min",
    createdAt: "2026-12-01T00:00:00.000Z"
  }],
  panels: [
    { id: "jelani-s01-e05-p001", episodeId: "jelani-s01-e05", number: 1, title: "What His Family Sold", beat: "Breakwater auction. The cost of the family's choice becomes visible.", shot: "Wide establishing frame, then a slow push toward the object on the block.", audio: "Low harbor wind, rope strain, distant auction murmur; score held beneath dialogue.", status: "In progress", createdAt: "2026-12-01T00:00:00.000Z" },
    { id: "jelani-s01-e05-p002", episodeId: "jelani-s01-e05", number: 2, title: "The Smudge in the Deed", beat: "Registry loft. A small irregularity changes the meaning of the document.", shot: "Insert on the smudge, rack focus to the observer.", audio: "Paper friction, timber creak, restrained pulse in the low strings.", status: "In progress", createdAt: "2026-12-01T00:00:00.000Z" },
    { id: "jelani-s01-e05-p003", episodeId: "jelani-s01-e05", number: 3, title: "Two Paddles, One Bid", beat: "Auction platform. Two bids converge and force a public choice.", shot: "Alternating medium close-ups; hold the final reaction before cutting.", audio: "Auction calls, crowd texture, score rises then drops at the choice.", status: "Planned", createdAt: "2026-12-01T00:00:00.000Z" }
  ],
  assets: [],
  cues: [
    { id: "cue-harbor-bed", title: "Breakwater harbor bed", category: "Ambience", episodeId: "jelani-s01-e05", panelId: "jelani-s01-e05-p001", notes: "Continuous harbor air, distant rigging, crowd wash. Duck under dialogue.", assetId: null, status: "Briefed", createdAt: "2026-12-01T00:00:00.000Z" },
    { id: "cue-auction-pulse", title: "Auction tension pulse", category: "Score", episodeId: "jelani-s01-e05", panelId: "jelani-s01-e05-p003", notes: "A restrained rhythmic pulse that rises with the bidding and leaves space for the reaction.", assetId: null, status: "Briefed", createdAt: "2026-12-01T00:00:00.000Z" }
  ],
  reviews: [
    { id: "review-p001-narrative", panelId: "jelani-s01-e05-p001", discipline: "Narrative", reviewer: "Narrative review", status: "Not reviewed", notes: "", updatedAt: "2026-12-01T00:00:00.000Z" },
    { id: "review-p001-visual", panelId: "jelani-s01-e05-p001", discipline: "Visual continuity", reviewer: "Visual continuity review", status: "Not reviewed", notes: "", updatedAt: "2026-12-01T00:00:00.000Z" },
    { id: "review-p002-narrative", panelId: "jelani-s01-e05-p002", discipline: "Narrative", reviewer: "Narrative review", status: "Not reviewed", notes: "", updatedAt: "2026-12-01T00:00:00.000Z" },
    { id: "review-p002-visual", panelId: "jelani-s01-e05-p002", discipline: "Visual continuity", reviewer: "Visual continuity review", status: "Not reviewed", notes: "", updatedAt: "2026-12-01T00:00:00.000Z" },
    { id: "review-p003-narrative", panelId: "jelani-s01-e05-p003", discipline: "Narrative", reviewer: "Narrative review", status: "Not reviewed", notes: "", updatedAt: "2026-12-01T00:00:00.000Z" },
    { id: "review-p003-visual", panelId: "jelani-s01-e05-p003", discipline: "Visual continuity", reviewer: "Visual continuity review", status: "Not reviewed", notes: "", updatedAt: "2026-12-01T00:00:00.000Z" }
  ]
};

let dbPromise;
function openDatabase() {
  if (dbPromise) return dbPromise;
  dbPromise = new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      for (const name of STORES) {
        if (!db.objectStoreNames.contains(name)) db.createObjectStore(name, { keyPath: "id" });
      if (!db.objectStoreNames.contains("meta")) db.createObjectStore("meta", { keyPath: "id" });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error("Could not open the Studio database."));
  });
  return dbPromise;
}

export async function listRecords(storeName) {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const request = db.transaction(storeName, "readonly").objectStore(storeName).getAll();
    request.onsuccess = () => resolve(request.result || []);
    request.onerror = () => reject(request.error || new Error("Could not read " + storeName + "."));
  });
}

export async function saveRecord(storeName, record) {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, "readwrite");
    tx.objectStore(storeName).put(record);
    tx.oncomplete = () => resolve(record);
    tx.onerror = () => reject(tx.error || new Error("Could not save record."));
    tx.onabort = () => reject(tx.error || new Error("Save was interrupted."));
  });
}

export async function removeRecord(storeName, id) {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, "readwrite");
    tx.objectStore(storeName).delete(id);
    tx.oncomplete = () => resolve(true);
    tx.onerror = () => reject(tx.error || new Error("Could not delete record."));
  });
}

export async function initializeDatabase() {
  const db = await openDatabase();
  const initialized = await new Promise((resolve, reject) => {
    const request = db.transaction("meta", "readonly").objectStore("meta").get("workspace-seeded-v1");
    request.onsuccess = () => resolve(Boolean(request.result));
    request.onerror = () => reject(request.error || new Error("Could not read workspace metadata."));
  });
  if (!initialized) {
    const tx = db.transaction([...STORES, "meta"], "readwrite");
    for (const storeName of STORES) {
      for (const item of seed[storeName] || []) tx.objectStore(storeName).put(item);
    }
    tx.objectStore("meta").put({ id: "workspace-seeded-v1", initializedAt: new Date().toISOString() });
    await new Promise((resolve, reject) => {
      tx.oncomplete = resolve;
      tx.onerror = () => reject(tx.error);
      tx.onabort = () => reject(tx.error || new Error("Seed initialization interrupted."));
    });
  }
  return Object.fromEntries(await Promise.all(STORES.map(async name => [name, await listRecords(name)])));
}

export async function readWorkspace() {
  return Object.fromEntries(await Promise.all(STORES.map(async name => [name, await listRecords(name)])));
}

export const STORE_NAMES = STORES;
