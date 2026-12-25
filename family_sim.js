// 6-Person Indian Joint-Family Real-Life Spatial & Ergonomic Simulator (v25)
// Toggleable layer inside the 3D Studio — height-accurate minimalist scale figures
// with live scenario switching & bottleneck/privacy ring overlays.

export const SLAB_TOP = 0.48;

export const FAMILY_MEMBERS = [
  { id: 'gf', name: 'Grandfather', age: 68, role: 'Elder · Mild knee stiffness', height: 1.72, color: '#456990', skin: '#c89b78', badge: 'GF' },
  { id: 'gm', name: 'Grandmother', age: 64, role: 'Elder · Early morning tea/prep', height: 1.56, color: '#9c4f6b', skin: '#c69977', badge: 'GM' },
  { id: 'hu', name: 'Husband',     age: 38, role: 'Parent · Remote tech work',     height: 1.76, color: '#2b5842', skin: '#c1916f', badge: 'H'  },
  { id: 'wi', name: 'Wife',        age: 35, role: 'Parent · Cooking & WFH',        height: 1.62, color: '#b57b2a', skin: '#c99c7a', badge: 'W'  },
  { id: 't1', name: 'Teen (14)',   age: 14, role: 'Student · Study & gaming',      height: 1.62, color: '#5b5698', skin: '#cca180', badge: 'T'  },
  { id: 'c2', name: 'Child (6)',   age: 6,  role: 'Young child · High safety risk',height: 1.16, color: '#d46a38', skin: '#d0a686', badge: 'C'  },
];

// Each scenario maps member id -> { x, z, y?, yaw, pose: 'stand'|'sit'|'lie', status: 'ok'|'warn'|'crit', loc, note, issue }
export const FAMILY_SCENARIOS = [
  {
    id: 'morning',
    label: '7:30 AM Rush',
    short: 'Morning',
    score: '3 Critical · 1 Warn',
    summary: 'Peak 6-person collision on the SINGLE Bath D! Queue backs right into Master Dressing while Wife/Husband get ready and Grandmother cooks breakfast.',
    placements: {
      gf: { x: 2.02, z: 2.28, yaw: Math.PI/2,  pose: 'stand', status: 'crit', loc: '4\'6" Hall Queue (DR_Entry)', note: 'Waiting for ONLY ground-floor toilet outside Master Dressing.', issue: 'Privacy clash: forced through Master Suite Dressing to reach Bath D!' },
      gm: { x: 3.72, z: -4.45, yaw: Math.PI,   pose: 'stand', status: 'ok',   loc: 'Kitchen E (Cooktop)',        note: 'Making morning chai & breakfast — clear 4.6\' work triangle.', issue: 'Good ergonomic spacing, verify 1,200+ m³/hr chimney duct.' },
      hu: { x: 3.36, z: 1.88, yaw: Math.PI/2,  pose: 'stand', status: 'crit', loc: 'Master Dressing',            note: 'Getting ready for office while family queues at Bath D door!', issue: 'Zero couple privacy during morning rush (only 1 bathroom).' },
      wi: { x: 5.02, z: 1.92, yaw: Math.PI,    pose: 'stand', status: 'crit', loc: 'Spa Bath D (Vanity)',        note: 'Inside the ONLY bathroom in a 6-person home.', issue: 'Bottleneck: 6 people share 1 WC + 1 vanity + 1 shower.' },
      t1: { x: -0.52, z: 2.38, yaw: 0,         pose: 'sit',   status: 'warn', loc: 'Study B (Desk)',             note: 'Packing school bag; hears Bath D & corridor queue noise.', issue: 'Corridor noise passes through door; no separate common WC.' },
      c2: { x: 1.95, z: 3.05, yaw: Math.PI,    pose: 'stand', status: 'warn', loc: 'Hall near Shoe Cab',         note: 'Putting on school shoes — blocks corridor edge.', issue: 'Confirm slim 24 cm shoe rack leaves 44"+ walk aisle.' },
    },
    routes: [
      { color: '#c93c37', pts: [[2.02, 2.28], [3.10, 2.28], [4.30, 2.15], [5.02, 1.92]] }, // Queue line straight into Bath D!
    ],
  },
  {
    id: 'workday',
    label: '11:30 AM Day',
    short: 'Workday',
    score: '1 Warn · 5 OK',
    summary: 'Midday is calm — v25 exterior windows bring daylight to TV Living, Master C & Bath D, and the steel Well grill protects the 6-year-old playing outside.',
    placements: {
      gf: { x: -0.78, z: 5.05, yaw: 0,         pose: 'sit',   status: 'ok',   loc: 'Sit-Out Lounge',             note: 'Reading newspaper in morning shade — 15" knee gap.', issue: 'Confirm weatherproof outdoor fabric cushions.' },
      gm: { x: -6.22, z: 2.25, yaw: Math.PI/2, pose: 'sit',   status: 'warn', loc: 'TV Living (Sectional)',      note: 'Watching serials — crossing back in rain uses 4\'6" passage.', issue: 'v25 canopy keeps crossing dry; add West sheer blinds.' },
      hu: { x: 3.48, z: -0.92, yaw: -Math.PI/2,pose: 'sit',   status: 'ok',   loc: 'Master Desk (WFH)',          note: 'On video call with v25 East window cross-breeze.', issue: 'Add rockwool/solid door seal to block Kitchen mixer hum.' },
      wi: { x: 4.98, z: -4.45, yaw: Math.PI,   pose: 'stand', status: 'ok',   loc: 'Kitchen E (Prep Sink #2)',   note: 'Chopping lunch veg — 2 separate sinks 83.1" apart!', issue: 'Zero clash with washing sink #1 or fridge swing.' },
      t1: { x: -0.52, z: 2.38, yaw: 0,         pose: 'sit',   status: 'ok',   loc: 'Study B (Desk)',             note: 'Homework with South daylight window & 21"+ shelf gap.', issue: 'Add blackout blinds for harsh 2 PM Indian summer sun.' },
      c2: { x: -2.02, z: -4.52, yaw: -0.7,     pose: 'stand', status: 'ok',   loc: 'Rear Patio near Well',       note: 'Playing safely — v25 steel grill locks Ø 8\'8" well mouth!', issue: 'Keep grill padlocked when unsupervised.' },
    },
    routes: [
      { color: '#224635', pts: [[4.98, -4.45], [3.72, -4.45], [2.42, -4.45]] }, // NKBA prep triangle
    ],
  },
  {
    id: 'dinner',
    label: '8:00 PM Dinner',
    short: 'Dinner',
    score: '2 Critical · 1 Warn',
    summary: 'Family-of-6 dining bottleneck! Kitchen E island only seats 3–4 people — 2 family members have no dining seat together. TV Living sofa seats 4 vs 6 watching TV.',
    placements: {
      gf: { x: 3.15, z: -2.35, yaw: Math.PI,   pose: 'sit',   status: 'ok',   loc: 'Kitchen Island Seat 1',      note: 'Seated at waterfall dining island.', issue: 'Check stool footrests & backrest for senior comfort.' },
      gm: { x: 3.85, z: -2.35, yaw: Math.PI,   pose: 'sit',   status: 'ok',   loc: 'Kitchen Island Seat 2',      note: 'Seated facing cooktop.', issue: 'Warm 3000K pendant glare-free above eye level.' },
      hu: { x: 4.55, z: -2.35, yaw: Math.PI,   pose: 'sit',   status: 'ok',   loc: 'Kitchen Island Seat 3',      note: 'Seated at island end.', issue: 'OK for 3–4 daily meals.' },
      wi: { x: 2.38, z: -4.35, yaw: Math.PI,   pose: 'stand', status: 'ok',   loc: 'Kitchen E (Sink #1)',        note: 'Serving hot dinner & rinsing plates.', issue: 'Wide 42"+ aisle clear behind diners.' },
      t1: { x: 5.42, z: -3.15, yaw: -Math.PI/2,pose: 'stand', status: 'crit', loc: 'No Island Seat (4 of 6)',    note: 'Standing beside island — only 3–4 barstools fit!', issue: 'CRITICAL: 6-person family needs 6-seat dining table or extension!' },
      c2: { x: 1.98, z: 3.95, yaw: 0,          pose: 'sit',   status: 'crit', loc: 'Front Living Sofa (Split)',  note: 'Eating alone in Front Living — split away from family!', issue: 'Add convertible 6-seat dining table in Front Hall / Sit-Out.' },
    },
    routes: [
      { color: '#d48823', pts: [[4.55, -2.35], [5.42, -3.15], [2.42, -2.35]] },
    ],
  },
  {
    id: 'night',
    label: '11:30 PM Sleep',
    short: 'Night',
    score: '3 Critical · 0 Warn',
    summary: 'WHO SLEEPS WHERE? Master C (2) + Room A (2) = 4 beds only! Teen & Child have NO ground-floor bedroom — AND Grandfather\'s 2 AM toilet walk enters Master Dressing!',
    placements: {
      gf: { x: 0.92, z: -0.95, yaw: Math.PI/2, pose: 'stand', status: 'crit', loc: '2 AM Walk → Master Bath D',  note: 'Grandfather waking for toilet MUST cross 4\'6" hall into Master Suite!', issue: 'CRITICAL: Add ground-floor common powder WC under stairs or upper floor!' },
      gm: { x: -1.16, z: -0.14, yaw: Math.PI,   pose: 'lie',  status: 'ok',   loc: 'Room A Bed (Head-South)',     note: 'Sleeping in v28 Chicane Sanctuary — 0% bed/light visible from open door!', issue: 'Add bedside two-way light switch + PIR night floor light.' },
      hu: { x: 4.92, z: -0.18, yaw: Math.PI,   pose: 'lie',   status: 'ok',   loc: 'Master Bed C (Head-South)',  note: 'Head-South Vastu #1 off noisy Kitchen E wall!', issue: 'Good acoustic separation; gets woken if GF enters Dressing at 2 AM.' },
      wi: { x: 5.75, z: -0.18, yaw: Math.PI,   pose: 'lie',   status: 'ok',   loc: 'Master Bed C (Head-South)',  note: 'Solid 3\'0" bedroom door blocks Dressing light.', issue: 'Woken if others enter shared Bath D overnight.' },
      t1: { x: -0.45, z: 1.65, yaw: 0,         pose: 'stand', status: 'crit', loc: 'Study B (NO BED!)',          note: 'No bed in Study B! Needs sofa-bed OR upper-floor bedroom.', issue: 'CRITICAL: Only 2 bedrooms exist on ground floor for 6 people!' },
      c2: { x: -6.22, z: 2.15, yaw: 0,         pose: 'lie',   status: 'crit', loc: 'TV Living Sofa (Temp)',      note: 'Sleeping across outdoor passage on sofa — isolated from parents!', issue: 'CRITICAL: Confirm upper-floor rooms via U-Staircase (add 2–3 steps to reach slab!).' },
    },
    routes: [
      { color: '#c93c37', pts: [[0.92, -0.95], [1.85, -0.25], [1.85, 2.25], [3.15, 2.25], [4.35, 2.15], [5.00, 1.92]] }, // Grandfather 2 AM walk!
    ],
  },
];

// Build a clean, readable, height-accurate minimalist architectural mannequin (no creepy uncanny doll!)
export function buildHumanFigure(THREE, member, pose = 'stand') {
  const g = new THREE.Group();
  g.name = `Fam_${member.id}`;
  const H = member.height;
  const s = H / 1.72;

  const clothMat = new THREE.MeshStandardMaterial({ color: member.color, roughness: 0.65, metalness: 0.04 });
  const pantsMat = new THREE.MeshStandardMaterial({ color: '#2b313a', roughness: 0.78, metalness: 0.0 });
  const skinMat  = new THREE.MeshStandardMaterial({ color: member.skin, roughness: 0.55, metalness: 0.0 });

  if (pose === 'lie') {
    // Sleek resting silhouette neatly aligned above mattress top (+0.48 m)
    const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.11 * s, 0.78 * s, 6, 12), clothMat);
    body.rotation.x = Math.PI / 2; body.position.set(0, 0.14 * s, 0.12 * s); body.castShadow = true;
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.105 * s, 16, 14), skinMat);
    head.position.set(0, 0.16 * s, -0.46 * s); head.castShadow = true;
    g.add(body, head);
    return g;
  }

  const isSit = pose === 'sit';
  const hipY = (isSit ? 0.50 : 0.88) * s;

  // Legs
  for (const side of [-1, 1]) {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.068 * s, 0.056 * s, (isSit ? 0.44 : 0.82) * s, 10), pantsMat);
    if (isSit) {
      leg.position.set(side * 0.095 * s, 0.25 * s, 0.24 * s);
      const thigh = new THREE.Mesh(new THREE.CylinderGeometry(0.072 * s, 0.066 * s, 0.34 * s, 10), pantsMat);
      thigh.rotation.x = Math.PI / 2;
      thigh.position.set(side * 0.095 * s, 0.49 * s, 0.11 * s);
      thigh.castShadow = true; g.add(thigh);
    } else {
      leg.position.set(side * 0.095 * s, 0.43 * s, 0);
    }
    leg.castShadow = true;
    g.add(leg);
  }

  // Torso
  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.145 * s, 0.36 * s, 6, 14), clothMat);
  torso.scale.set(1.08, 1.0, 0.72);
  torso.position.set(0, hipY + 0.28 * s, 0);
  torso.castShadow = true;
  g.add(torso);

  // Arms
  for (const side of [-1, 1]) {
    const arm = new THREE.Mesh(new THREE.CapsuleGeometry(0.044 * s, 0.40 * s, 4, 10), clothMat);
    arm.position.set(side * 0.205 * s, hipY + 0.22 * s, isSit ? 0.12 * s : 0);
    if (isSit) arm.rotation.x = -0.58;
    arm.castShadow = true;
    g.add(arm);
  }

  // Head
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.105 * s, 18, 14), skinMat);
  head.position.set(0, hipY + 0.66 * s, 0);
  head.castShadow = true;
  g.add(head);

  return g;
}

export function buildStatusRing(THREE, status) {
  const col = status === 'crit' ? 0xd93832 : (status === 'warn' ? 0xd98a22 : 0x22704a);
  const ring = new THREE.Mesh(
    new THREE.RingGeometry(0.28, 0.39, 32),
    new THREE.MeshBasicMaterial({ color: col, side: THREE.DoubleSide, transparent: true, opacity: 0.85, depthWrite: false })
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.025;
  return ring;
}
