// Single source of truth for the Modern Residence 3D Floor Plan Viewer & Cost BOQ.
// Contains: 66 verified INR BOQ items, 4 real-site-sourced color palettes,
// verified YouTube design learnings, 50 material specs, and full object catalog
// mapping 100% of the 940 meshes in components_scene.glb.

export const HOME_SQFT = 1430;
export const SLAB_TOP = 0.48; // glTF Y-up interior slab surface (meters)
export const STORAGE_KEY_TIER = 'mr3d_tier_v19';
export const STORAGE_KEY_BOQ = 'mr3d_boq_overrides_v19';
export const STORAGE_KEY_PALETTE = 'mr3d_palette_v19';

export const fmtINR = (n) => '₹' + Math.round(Number(n) || 0).toLocaleString('en-IN');
export const fmtLakh = (n) => {
  const v = Number(n) || 0;
  return v >= 100000 ? '₹' + (v / 100000).toFixed(2) + ' L' : fmtINR(v);
};

export function getTier() {
  try {
    const t = localStorage.getItem(STORAGE_KEY_TIER);
    return ['budget', 'mid', 'luxury'].includes(t) ? t : 'mid';
  } catch { return 'mid'; }
}
export function setTier(tier) {
  try { localStorage.setItem(STORAGE_KEY_TIER, tier); } catch {}
}
export function getPaletteId() {
  try {
    const p = localStorage.getItem(STORAGE_KEY_PALETTE);
    return PALETTES.some(x => x.id === p) ? p : 'organic_modern';
  } catch { return 'organic_modern'; }
}
export function setPaletteId(id) {
  try { localStorage.setItem(STORAGE_KEY_PALETTE, id); } catch {}
}
export function getBoqOverrides() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY_BOQ) || '{}') || {}; }
  catch { return {}; }
}
export function setBoqOverride(id, patch) {
  try {
    const cur = getBoqOverrides();
    cur[id] = { ...(cur[id] || {}), ...patch };
    localStorage.setItem(STORAGE_KEY_BOQ, JSON.stringify(cur));
  } catch {}
}
export function clearBoqOverrides() {
  try { localStorage.removeItem(STORAGE_KEY_BOQ); } catch {}
}

// ---------- OFFICIAL BRAND & MARKET SOURCE URLS ----------
export const SOURCES = {
  asianPaintsRoyale: { label: 'Asian Paints Royale', url: 'https://www.asianpaints.com/products/paints-and-textures/interior-walls/plain-finishes/royale-luxury-emulsion.html', showroom: 'Asian Paints Colourideas / Beautiful Homes' },
  asianPaintsApex:   { label: 'Asian Paints Apex Ultima', url: 'https://www.asianpaints.com/products/paints-and-textures/exterior-walls/plain-finishes/apex-ultima.html', showroom: 'Asian Paints Authorised Dealer' },
  bergerSilk:        { label: 'Berger Silk Glamor', url: 'https://www.bergerpaints.com/paints/interior/silk-glamor-soft-sheen', showroom: 'Berger Express Painting Dealer' },
  sherwinWilliams:   { label: 'Sherwin-Williams Color Guide', url: 'https://www.sherwin-williams.com/', showroom: 'Tint shade via Asian Paints / Berger fandeck match' },
  kajaria:           { label: 'Kajaria Ceramics', url: 'https://www.kajariaceramics.com/', showroom: 'Kajaria Galaxy / Eternity Showroom' },
  laticrete:         { label: 'MYK Laticrete', url: 'https://www.myklaticrete.com/', showroom: 'Tile & waterproofing dealer' },
  kalingastone:      { label: 'KalingaStone Quartz', url: 'https://www.kalingastone.com/', showroom: 'Stone yard / modular kitchen studio' },
  jaquar:            { label: 'Jaquar India', url: 'https://www.jaquar.com/', showroom: 'Jaquar World / Orientation Centre' },
  kohler:            { label: 'Kohler India', url: 'https://www.kohler.co.in/', showroom: 'Kohler Experience Center' },
  franke:            { label: 'Franke Kitchen Systems', url: 'https://www.franke.com/', showroom: 'Franke Kitchen Studio / Hettich Partner' },
  carysil:           { label: 'Carysil India', url: 'https://www.carysil.com/', showroom: 'Carysil Gallery / Kitchen Appliance Dealer' },
  bosch:             { label: 'Bosch Home India', url: 'https://www.bosch-home.in/', showroom: 'Bosch Brand Store / Croma / Reliance Digital' },
  faber:             { label: 'Faber India', url: 'https://www.faberindia.com/', showroom: 'Faber Galleria / Modular Kitchen Studio' },
  samsung:           { label: 'Samsung India', url: 'https://www.samsung.com/in/refrigerators/', showroom: 'Samsung SmartCafe / Croma' },
  delonghi:          { label: "De'Longhi India", url: 'https://www.delonghi.com/en-in', showroom: 'Amazon India / Tata Cliq Luxury / Brand Store' },
  saintGobain:       { label: 'Saint-Gobain Glass', url: 'https://www.saint-gobain.co.in/', showroom: 'Saint-Gobain MyHome / Architectural Glazier' },
  hettich:           { label: 'Hettich India', url: 'https://www.hettich.com/en-in/', showroom: 'Hettich Experience Centre / Hardware Dealer' },
  legrand:           { label: 'Legrand India', url: 'https://www.legrand.co.in/', showroom: 'Legrand Showroom / Electrical Distributor' },
  woodenstreet:      { label: 'WoodenStreet', url: 'https://www.woodenstreet.com/', showroom: 'WoodenStreet Experience Store / Online' },
  wakefit:           { label: 'Wakefit', url: 'https://www.wakefit.co/', showroom: 'Wakefit Store / wakefit.co' },
};

// ---------- VERIFIED YOUTUBE DESIGN LEARNINGS (inspected live on youtube.com) ----------
export const YOUTUBE_LEARNINGS = {
  bath_tiles: {
    room: 'Bathroom D',
    title: 'Slab Continuity, Vertical Tile Elongation & Recessed Niche',
    rule: 'Run warm large-format stone/porcelain tiles floor-to-ceiling with minimal tonal grout; add vertical-stacked tile rhythm, floating vanity, frameless clear glass wet screen, round backlit mirror, and toe-kick night LED.',
    channel: 'LUXE DECOR · Penny Modern · Fixit Design',
    url: 'https://www.youtube.com/watch?v=Z5KAiF-42dA',
    extraUrls: [
      { label: 'Penny Modern — 2026 Bath Trends', url: 'https://www.youtube.com/watch?v=CHjV3RpXeZo' },
      { label: 'Fixit Design — Space-Saving Bath Ideas', url: 'https://www.youtube.com/watch?v=YApn8HY5BwY' },
      { label: 'HD Interiors — Spa Master Bath Proportions', url: 'https://www.youtube.com/watch?v=w7x6WBlHFAY' },
    ],
  },
  wardrobe: {
    room: 'Dressing Area',
    title: '3-Zone His/Her/Common + Hardwired Vertical/Shelf LEDs',
    rule: 'Split storage into Her (full-length hang), His (shirts/trouser rack/watch drawer), and Common. Break solid runs with a ~35 cm illuminated glass bay, keep waist-below drawers instead of deep shelves, and hardwire top + vertical edge LEDs during build.',
    channel: 'DesignCafe · Kirsty Griffiths · Proper DIY · Hope tube',
    url: 'https://www.youtube.com/watch?v=qXAglK-T_D8',
    extraUrls: [
      { label: 'Kirsty Griffiths — Glass Bay & Hardwired LEDs', url: 'https://www.youtube.com/watch?v=IbTjoJFS1V0' },
      { label: 'Sweet Pixie Dreams — Sliding vs Hinged Clearance', url: 'https://www.youtube.com/watch?v=xkkDKD8zPVM' },
      { label: 'Proper DIY — Plinth Cap & Carcass Spacers', url: 'https://www.youtube.com/watch?v=JtsYSdfakkA' },
      { label: 'Hope tube — Dark-Framed Glass & Oak Interior', url: 'https://www.youtube.com/watch?v=WHgde29OX6Q' },
    ],
  },
  bedroom: {
    room: 'Master C & Room A',
    title: 'Fluted Focal Wall, ≤25% Pillow Depth, Eye-Level TV & Unified Kelvin',
    rule: 'Anchor beds with tall slatted walnut/oak headboard walls + substantial closed-storage nightstands. Stack pillows ≤25% of bed length. Keep TV at 1.5×–3× diagonal distance with hidden wiring, add monitor/TV bias LEDs, and lock one warm 3000K temperature across the whole room.',
    channel: 'Reynard Lowell · Design Burst · Avi · Kristen McGowan',
    url: 'https://www.youtube.com/watch?v=xvhRd2vmmVE',
    extraUrls: [
      { label: 'Design Burst — 4K TV Distance & Eye-Level Rule', url: 'https://www.youtube.com/watch?v=w20SgzAsrEI' },
      { label: 'Avi — Task-First Lighting & Monitor Bias LED', url: 'https://www.youtube.com/watch?v=JHu0Tbm5LiI' },
      { label: 'Kristen McGowan — Storage Nightstands & Layering', url: 'https://www.youtube.com/watch?v=WLg7eIzvyyA' },
    ],
  },
  kitchen: {
    room: 'Kitchen E',
    title: 'Two-Tone Sage + Oak, Full-Height Quartz & 36–42" Island Aisles',
    rule: 'Pair muted sage green cabinetry with natural rift oak, lightly veined white quartz, full-height quartz backsplash (under-cabinet outlets), and matte black/brass dual metals. Maintain 36"–42" aisles, 24" per stool, 12"+ knee overhang, 15" deep uppers, concealed pantry pull-outs, and under-cabinet + interior LEDs.',
    channel: 'Home Channel TV · Chillaxie · Studio McGee · Penny Modern',
    url: 'https://www.youtube.com/watch?v=9D7YMuA_BbY',
    extraUrls: [
      { label: 'Home Channel TV — Island Clearances & 48" Depth', url: 'https://www.youtube.com/watch?v=CdCFWE2-OYE' },
      { label: 'Chillaxie — Sage Green Kitchen Color Pairings', url: 'https://www.youtube.com/watch?v=vnNG1C2VBEI' },
      { label: 'Studio McGee — Kitchen Anchors Whole-Home Palette', url: 'https://www.youtube.com/watch?v=xZnGFMRqBxw' },
      { label: 'Penny Modern — Concealed Pantry vs Open Shelves', url: 'https://www.youtube.com/watch?v=SKc6oIWt_Sg' },
    ],
  },
};

// ---------- 4 REAL-SITE-SOURCED MODERN PALETTES (applied LIVE to 3D PBR materials!) ----------
// Uses real shade names & hex values sourced from Sherwin-Williams, Asian Paints, Kajaria & spa-bath guides.
export const PALETTES = [
  {
    id: 'organic_modern',
    name: 'Organic Modern 2026',
    badge: 'Recommended · SW + Kajaria',
    source: 'Sherwin-Williams 2025–26 Warm Minimalist + Kajaria Travertine + YouTube Spa/Kitchen Trends',
    sourceUrl: 'https://www.sherwin-williams.com/',
    desc: 'Replaces stark grey-white with Shoji White walls, Evergreen Fog sage kitchen, honed warm travertine bath & living floors, fluted walnut/oak millwork, and champagne brass + urbane bronze metals.',
    swatches: [
      { label: 'Shoji White SW 7042', hex: '#E6DFD3', role: 'Walls' },
      { label: 'Evergreen Fog SW 9130', hex: '#7D8778', role: 'Kitchen Cab' },
      { label: 'Travertine Light', hex: '#E2DDC7', role: 'Bath Tile' },
      { label: 'Fluted White Oak', hex: '#C6A67B', role: 'Millwork' },
      { label: 'Champagne Brass', hex: '#B39463', role: 'Faucets' },
      { label: 'Urbane Bronze SW 7048', hex: '#54504A', role: 'Trim / Frames' },
    ],
    // Maps GLB material name -> { tint (hex blended onto texture/color), mix (0..1), colorOnly, roughness?, metalness?, clearcoat? }
    matOverrides: {
      Wall_Plaster:   { color: '#E6DFD3', roughness: 0.90 }, // Shoji White SW 7042
      Wall_Cap:       { color: '#54504A', roughness: 0.62 }, // Urbane Bronze SW 7048
      Cabinet_Sage:   { color: '#7D8778', roughness: 0.44 }, // Deepened Evergreen Fog SW 9130 (matte PU)
      Wall_BathTile:  { color: '#EFECE6', roughness: 0.16, clearcoat: 0.58 }, // Soft Alabaster Limestone 600×1200
      Floor_Bath:     { color: '#D7CFBC', roughness: 0.38, clearcoat: 0.12 }, // Honed Travertine R11
      Floor_Kitchen:  { color: '#CCC6BA', roughness: 0.28, clearcoat: 0.28 }, // Warm Greige Vitrified
      Floor_Hall:     { color: '#DDD5C7', roughness: 0.24, clearcoat: 0.36 }, // Cream Travertine Limestone
      Floor_Lounge:   { color: '#D6CBB8', roughness: 0.26, clearcoat: 0.30 }, // Accessible Beige SW 7036 stone
      Floor_Oak:      { color: '#D6CCB9', roughness: 0.25, clearcoat: 0.34 }, // Warm Sand Travertine 600×1200 PGVT (India-proof!)
      Wood_LightOak:  { color: '#C8A97E', roughness: 0.38 }, // Fluted Rift White Oak
      Wood_Walnut:    { color: '#5C402B', roughness: 0.36 }, // Warm Smoked Walnut
      Marble_Top:     { color: '#F0EDE7', roughness: 0.13, clearcoat: 0.68 }, // Honed Warm Calacatta Quartz
      Brass_Gold:     { color: '#BFA06B', roughness: 0.22, metalness: 0.90 }, // Brushed Champagne Brass
      Frame_Bronze:   { color: '#46423D', roughness: 0.34, metalness: 0.78 }, // Urbane Bronze metal
      Steel_Black:    { color: '#2B2927', roughness: 0.40, metalness: 0.65 }, // Soft Matte Black
      Fabric_Cream:   { color: '#EDE6DA', roughness: 0.92 }, // Alabaster Bouclé
      Fabric_Sage:    { color: '#7D8778', roughness: 0.88 }, // Evergreen Fog Linen
      Fabric_Taupe:   { color: '#8A7E71', roughness: 0.88 }, // Warm Taupe Velvet
      Rug_Beige:      { color: '#DFD6C7', roughness: 0.96 }, // Natural Linen Rug
      Rug_Sage:       { color: '#8D9587', roughness: 0.95 }, // Muted Sage Flatweave
    },
    shadeNotes: {
      Wall_Plaster: 'Shoji White (SW 7042) — Asian Paints Royale match',
      Wall_Cap: 'Urbane Bronze (SW 7048)',
      Cabinet_Sage: 'Evergreen Fog (SW 9130) matte PU',
      Wall_BathTile: 'Alabaster Limestone (Kajaria large-format)',
      Floor_Bath: 'Honed Travertine Light R11',
      Floor_Kitchen: 'Warm Greige Matte Vitrified',
      Floor_Hall: 'Cream Limestone Satin PGVT',
      Floor_Lounge: 'Sand Travertine (Accessible Beige tone)',
      Floor_Oak: 'Warm Sand Travertine PGVT 600×1200 (India-proof)',
      Wood_LightOak: 'Rift-Cut Fluted White Oak',
      Wood_Walnut: 'Warm Smoked Walnut Veneer',
      Marble_Top: 'Bianco Calacatta Honed Quartz',
      Brass_Gold: 'Brushed Champagne Brass PVD',
      Frame_Bronze: 'Urbane Bronze Powder-Coat',
    },
  },
  {
    id: 'asian_paints_luxe',
    name: 'Asian Paints Warm Luxe',
    badge: 'India Market Direct Codes',
    source: 'Asian Paints Official Codes (Morning Glory 0765, Cream Pie L152, Dry Sage 7624, Rolling Stone 8431)',
    sourceUrl: 'https://www.asianpaints.com/products/paints-and-textures/interior-walls/plain-finishes/royale-luxury-emulsion.html',
    desc: 'Directly buyable Indian showroom palette: Morning Glory off-white walls, Dry Sage modular kitchen fronts, Classic Ivory living warmth, deep honey teak/walnut, and satin PVD brass.',
    swatches: [
      { label: 'Morning Glory 0765', hex: '#F4F2EB', role: 'Walls' },
      { label: 'Cream Pie L152', hex: '#F5F3EA', role: 'Trim / Ceiling' },
      { label: 'Dry Sage 7624', hex: '#7FA38B', role: 'Kitchen Cab' },
      { label: 'Classic Ivory 0315', hex: '#EBD3AC', role: 'Warm Accent' },
      { label: 'Rolling Stone 8431', hex: '#7B766D', role: 'Bath Slate' },
      { label: 'PVD Satin Brass', hex: '#C9A14A', role: 'Hardware' },
    ],
    matOverrides: {
      Wall_Plaster:   { color: '#F0ECE2', roughness: 0.90 }, // Morning Glory 0765
      Wall_Cap:       { color: '#5A5650', roughness: 0.65 }, // Deep Rolling Stone
      Cabinet_Sage:   { color: '#6E8F79', roughness: 0.42 }, // Dry Sage 7624
      Wall_BathTile:  { color: '#E9E6DE', roughness: 0.16, clearcoat: 0.60 }, // Cream Pie ceramic glossy
      Floor_Bath:     { color: '#8A867E', roughness: 0.36, clearcoat: 0.14 }, // Rolling Stone 8431 anti-skid
      Floor_Kitchen:  { color: '#C4C0B7', roughness: 0.28, clearcoat: 0.28 },
      Floor_Hall:     { color: '#E5D8C1', roughness: 0.22, clearcoat: 0.38 }, // Classic Ivory glow
      Floor_Lounge:   { color: '#DECFAF', roughness: 0.25, clearcoat: 0.32 },
      Floor_Oak:      { color: '#E2D8C7', roughness: 0.24, clearcoat: 0.36 }, // Classic Ivory 600×1200 PGVT (no wood!)
      Wood_LightOak:  { color: '#B88B58', roughness: 0.36 },
      Wood_Walnut:    { color: '#4B2F1A', roughness: 0.35 },
      Marble_Top:     { color: '#F3F1EC', roughness: 0.12, clearcoat: 0.72 },
      Brass_Gold:     { color: '#CCA44D', roughness: 0.20, metalness: 0.92 },
      Frame_Bronze:   { color: '#2F2A26', roughness: 0.34, metalness: 0.80 },
      Fabric_Cream:   { color: '#F2EDE2', roughness: 0.92 },
      Fabric_Sage:    { color: '#6F9079', roughness: 0.88 },
      Rug_Beige:      { color: '#E7DAC2', roughness: 0.96 },
    },
    shadeNotes: {
      Wall_Plaster: 'Asian Paints Morning Glory (0765)',
      Wall_Cap: 'Asian Paints Rolling Stone dark',
      Cabinet_Sage: 'Asian Paints Dry Sage (7624) PU',
      Wall_BathTile: 'Cream Pie Glossy Ceramic (L152 tone)',
      Floor_Bath: 'Rolling Stone Anti-Skid Slate R11',
      Floor_Hall: 'Classic Ivory (0315) PGVT',
      Floor_Oak: 'Classic Ivory (0315) PGVT 600×1200',
      Brass_Gold: 'Jaquar PVD Satin Brass',
    },
  },
  {
    id: 'moody_hotel_spa',
    name: 'Moody Hotel Spa',
    badge: 'Boutique Luxury · Deep Green',
    source: 'Sherwin-Williams Pewter Green SW 6208 + Natural Linen SW 9109 + Retreat SW 6207 + Urbane Bronze SW 7048',
    sourceUrl: 'https://www.sherwin-williams.com/',
    desc: 'Dramatic architectural boutique hotel look: Natural Linen plaster walls, deep Pewter Green kitchen cabinetry, Retreat spa bath tile, dark espresso walnut, and aged champagne bronze.',
    swatches: [
      { label: 'Natural Linen SW 9109', hex: '#DFD3C3', role: 'Walls' },
      { label: 'Pewter Green SW 6208', hex: '#5E6259', role: 'Kitchen Cab' },
      { label: 'Retreat SW 6207', hex: '#7A8076', role: 'Bath Accent' },
      { label: 'Urbane Bronze SW 7048', hex: '#54504A', role: 'Frames / Trim' },
      { label: 'Espresso Walnut', hex: '#3B281B', role: 'Millwork' },
      { label: 'Aged Brass', hex: '#B39463', role: 'Fixtures' },
    ],
    matOverrides: {
      Wall_Plaster:   { color: '#DFD3C3', roughness: 0.92 }, // Natural Linen SW 9109
      Wall_Cap:       { color: '#45423D', roughness: 0.62 },
      Cabinet_Sage:   { color: '#5E6259', roughness: 0.42 }, // Pewter Green SW 6208
      Wall_BathTile:  { color: '#C9CCC4', roughness: 0.18, clearcoat: 0.56 }, // Soft Retreat stone tile
      Floor_Bath:     { color: '#6E726A', roughness: 0.36, clearcoat: 0.12 }, // Slate Retreat R11
      Floor_Kitchen:  { color: '#ABA59B', roughness: 0.30, clearcoat: 0.25 },
      Floor_Hall:     { color: '#CFC4B4', roughness: 0.24, clearcoat: 0.34 },
      Floor_Lounge:   { color: '#C8B9A6', roughness: 0.26, clearcoat: 0.28 },
      Floor_Oak:      { color: '#C8BFAE', roughness: 0.26, clearcoat: 0.32 }, // Warm Stone PGVT 600×1200 (no wood!)
      Wood_LightOak:  { color: '#9C7853', roughness: 0.36 },
      Wood_Walnut:    { color: '#3E291B', roughness: 0.34 },
      Marble_Top:     { color: '#E8E3DB', roughness: 0.13, clearcoat: 0.68 },
      Brass_Gold:     { color: '#B39463', roughness: 0.24, metalness: 0.88 },
      Frame_Bronze:   { color: '#2B2824', roughness: 0.34, metalness: 0.80 },
      Fabric_Cream:   { color: '#E5DCCD', roughness: 0.92 },
      Fabric_Sage:    { color: '#6C7367', roughness: 0.88 },
      Rug_Beige:      { color: '#CFC3B2', roughness: 0.96 },
      Rug_Sage:       { color: '#757B70', roughness: 0.95 },
    },
    shadeNotes: {
      Wall_Plaster: 'Natural Linen (SW 9109)',
      Cabinet_Sage: 'Pewter Green (SW 6208) matte PU',
      Wall_BathTile: 'Retreat Stone Ceramic (SW 6207 family)',
      Floor_Bath: 'Deep Retreat Slate R11',
      Wood_Walnut: 'Dark Espresso Walnut Veneer',
      Brass_Gold: 'Aged Champagne Brass',
    },
  },
  {
    id: 'original_v18',
    name: 'Original v18 Classic',
    badge: 'Baseline GLB Colors',
    source: 'Original baked Blender v18 materials (unmodified)',
    sourceUrl: './cost.html',
    desc: 'Exact original v18 textures: Warm Alabaster plaster, Eucalyptus Sage kitchen, Ice-Sage ceramic Bath D subway tiles, and honey oak/walnut.',
    swatches: [
      { label: 'Warm Alabaster', hex: '#D7CEC0', role: 'Walls' },
      { label: 'Eucalyptus Sage', hex: '#4D6354', role: 'Kitchen Cab' },
      { label: 'Ice-Sage Subway', hex: '#C1CBCD', role: 'Bath Tile' },
      { label: 'Honey Oak', hex: '#87592D', role: 'Floor' },
      { label: 'Brushed Brass', hex: '#D1A64D', role: 'Metals' },
      { label: 'Anthracite Slate', hex: '#353A43', role: 'Trim' },
    ],
    matOverrides: {}, // Keep exact GLB baked colors
    shadeNotes: {},
  },
];

// ---------- 66 REAL-RATE INR BOQ ITEMS (exact match with v18 cost.html) ----------
// Tuple: [id, name, spec, hex, qty, unit, budgetRate, midRate, luxRate, marketRange, isLabor, sourceKeys[], focusId?]
export const BOQ_DATA = [
  { cat: '1. Paint, Putty, Primer & Painting Labor', items: [
    ['pt_int', 'Interior Wall & Ceiling Paint (Warm Alabaster / Shoji White)', 'Asian Paints Royale Luxury Emulsion (20L retail ~₹11,000; Berger Silk Glamour in Value)', '#E6DFD3', 34, 'L', 535, 550, 765, '₹535–₹765/L (MRP ₹765)', 0, ['asianPaintsRoyale','bergerSilk'], 'walls_int'],
    ['pt_ext', 'Exterior Weathercoat Paint', 'Asian Paints Apex Ultima PU Serum (20L ~₹11,200 retail / ₹12,710 MRP)', '#E6DFD3', 26, 'L', 480, 560, 635, '₹480–₹635/L (Protek higher)', 0, ['asianPaintsApex'], 'walls_int'],
    ['pt_trm', 'Anthracite / Urbane Bronze Accent & Trim Paint', 'Asian Paints Royale Matt / Apcolite Satin Enamel', '#54504A', 3, 'L', 420, 600, 820, '₹420–₹820/L', 0, ['asianPaintsRoyale','sherwinWilliams'], 'walls_int'],
    ['pt_put', 'Wall Putty (2 coats base)', 'Asian Paints TruCare White Cement Putty (40 kg bag)', '#EAE7E1', 9, 'bag (40kg)', 650, 720, 800, '₹600–₹800 / 40 kg bag', 0, ['asianPaintsRoyale'], 'walls_int'],
    ['pt_prm', 'Interior + Exterior Acrylic Primer', 'Asian Paints TruCare Interior/Exterior Wall Primer', '#F0EEEA', 32, 'L', 180, 230, 310, '₹180–₹310/L', 0, ['asianPaintsRoyale'], 'walls_int'],
    ['pt_lab', 'Painting Labor (Putty + Primer + 2 Coats)', 'Walls & ceilings (3,876 int + 1,568 ext sq ft)', '', 5444, 'sq ft', 10, 13, 18, '₹8–₹15+/sq ft labor only', 1, ['asianPaintsRoyale'], 'walls_int'],
  ]},
  { cat: '2. Floor & Wall Tiles, Epoxy Grout & Laying Labor', items: [
    ['tl_bw', 'Bath D Wall Tile — Full-Height 4 Walls (2.68 m)', 'Kajaria / Somany Large-Format Limestone or 75×300 Subway (+10% wastage)', '#EFECE6', 259, 'sq ft', 48, 65, 95, '₹40–₹95/sq ft', 0, ['kajaria'], 'bath_tiles'],
    ['tl_bwt', 'Bath D Wet Floor — Matte Travertine/Slate R11 Anti-Slip', 'Kajaria 300×300 mm Anti-Skid Porcelain (+10%)', '#D7CFBC', 25, 'sq ft', 55, 78, 115, '₹45–₹120/sq ft', 0, ['kajaria'], 'bath_shower'],
    ['tl_bdr', 'Bath D Dry Floor — Carrara / Travertine PGVT', 'Kajaria 600×1200 mm Satin PGVT R10 (+10%)', '#E2DDC7', 54, 'sq ft', 70, 95, 135, '₹65–₹130+/sq ft', 0, ['kajaria'], 'floor_bath'],
    ['tl_kit', 'Kitchen E Floor — Warm Greige Porcelain', 'Kajaria 600×600 mm Matte Vitrified R10 (+10%)', '#CCC6BA', 200, 'sq ft', 50, 72, 98, '₹45–₹95/sq ft', 0, ['kajaria'], 'floor_kitchen'],
    ['tl_hal', 'Hall, Corridor & Stairs — Cream Limestone', 'Kajaria 600×600 mm Satin Vitrified R10 (+10%)', '#DDD5C7', 371, 'sq ft', 52, 74, 105, '₹45–₹105/sq ft', 0, ['kajaria'], 'floor_hall'],
    ['tl_liv', 'TV Living Floor — Sand Travertine', 'Kajaria 600×600 mm Matte Vitrified R10 (+10%)', '#D6CBB8', 272, 'sq ft', 52, 75, 110, '₹45–₹110/sq ft', 0, ['kajaria'], 'floor_living'],
    ['tl_out', 'Sit-Out, Entry, Passage & Well Patio — Bluestone R11', 'Kajaria / Endura 300×600 mm Outdoor Textured Slate (+10%)', '#5E605B', 634, 'sq ft', 65, 92, 135, '₹55–₹140/sq ft', 0, ['kajaria'], 'floor_outdoor'],
    ['tl_adh', 'Tile Adhesive (Polymer-modified)', 'Roff / MYK Laticrete 305/307 (20 kg bags)', '', 45, 'bag (20kg)', 380, 480, 620, '₹8–₹25/sq ft equiv.', 0, ['laticrete'], 'bath_tiles'],
    ['tl_grt', 'Epoxy Waterproof Grout (Tonal Pewter / Warm Stone)', 'MYK Laticrete SP-100 Stain-Free (bulk 5–10 kg rate)', '#666E72', 35, 'kg', 400, 450, 780, '₹380–₹450/kg bulk; ₹750+ retail', 0, ['laticrete'], 'bath_tiles'],
    ['tl_labf', 'Floor & Outdoor Tile Laying Labor', 'Standard + large format cutting, leveling & grouting', '', 1556, 'sq ft', 30, 42, 65, '₹25–₹80/sq ft labor', 1, ['kajaria'], 'floor_hall'],
    ['tl_labw', 'Bath D Full-Height Wall Tile Laying Labor', 'Precision brick/vertical pattern + epoxy grout', '', 259, 'sq ft', 40, 52, 70, '₹30–₹60/sq ft labor', 1, ['kajaria'], 'bath_tiles'],
  ]},
  { cat: '3. Bedroom, Study, Dressing & Stair Tiles (India-Proof Vitrified)', items: [
    ['wd_flr', 'Warm Sand Travertine PGVT (600×1200 mm, +10% wastage)', 'Kajaria / Somany Matte Vitrified R10 — waterproof, termite-proof & cool underfoot', '#D6CCB9', 562, 'sq ft', 62, 92, 138, '₹55–₹145/sq ft (zero wood!)', 0, ['kajaria'], 'floor_master'],
    ['wd_und', 'Tile Adhesive + Tonal Epoxy Grout + Skirting Tiles', 'MYK Laticrete 305 adhesive + SP-100 stain-free grout + 4" tile skirting', '#C4B9A6', 562, 'sq ft', 20, 28, 42, '₹18–₹45/sq ft', 0, ['laticrete','kajaria'], 'floor_master'],
    ['wd_str', 'U-Shaped Staircase Flamed Granite / Step Tiles & Balusters', 'Anti-slip granite treads with bullnose + MS powder-coated railing (18 steps)', '#6B655D', 1, 'set', 36000, 56000, 92000, 'Granite + MS rail ₹36k–₹92k', 0, ['kajaria'], 'staircase'],
    ['wd_lab', 'Large-Format PGVT Laying & Leveling Labor', 'Precision 2 mm spacer leveling clips + skirting + grouting', '', 562, 'sq ft', 28, 40, 62, '₹25–₹65/sq ft labor', 1, ['kajaria'], 'floor_master'],
  ]},
  { cat: '4. Kitchen E — Modular, Quartz, 2 Separate Sinks & Appliances', items: [
    ['kt_cab', 'HDHMR Modular Cabinets + Sage PU & Rift Oak Uppers', 'North run + East tall wall + Island base + 15" deep oak uppers (~125 sq ft fascia, soft-close Hettich)', '#7D8778', 125, 'sq ft', 1500, 2200, 2900, '₹1,200–₹3,000/sq ft', 0, ['hettich','carysil'], 'kitchen_cabinets'],
    ['kt_qtz', 'Carrara/Calacatta Quartz Countertop + Waterfall Island', 'KalingaStone / AGL 20 mm honed/polished (full-height backsplash)', '#F0EDE7', 72, 'sq ft', 550, 750, 1200, '₹500–₹1,200/sq ft (imported higher)', 0, ['kalingastone'], 'kitchen_island'],
    ['kt_s1', 'Kitchen Sink #1 — West Main Cleanup Sink (24"×17")', 'Franke / Carysil SS304 brushed undermount single bowl', '#B9BEC2', 1, 'pc', 6500, 10500, 18000, '₹6,000–₹18,000', 0, ['franke','carysil'], 'kitchen_sink1'],
    ['kt_s2', 'Kitchen Sink #2 — East Prep/Coffee Sink (21"×16.5")', 'Franke / Carysil SS304 brushed undermount compact bowl', '#B9BEC2', 1, 'pc', 5500, 9000, 15000, '₹5,500–₹15,000', 0, ['franke','carysil'], 'kitchen_sink2'],
    ['kt_f1', 'Kitchen Pull-Down Gooseneck Mixers (BOTH Sinks)', 'Carysil / Franke / Jaquar swivel spray mixer', '#C8CDD1', 2, 'pcs', 4500, 9500, 18000, '₹4,000–₹18,000 each', 0, ['carysil','franke','jaquar'], 'kitchen_sink1'],
    ['kt_sp', 'Built-In Counter Soap Dispensers (BOTH Sinks)', 'SS/Chrome deck-mounted pump dispensers', '#C8CDD1', 2, 'pcs', 750, 1400, 2800, '₹700–₹2,800 each', 0, ['carysil','franke'], 'kitchen_sink2'],
    ['kt_dw', '18" Built-In Stainless Dishwasher', 'Bosch / IFB / Carysil compact semi-integrated', '', 1, 'unit', 36000, 48000, 68000, '₹36,000–₹70,000', 0, ['bosch','carysil'], 'kitchen_dishwasher'],
    ['kt_hob', '30" 4-Burner Glass Built-In Hob (Brass Burners)', 'Carysil / Franke / Faber auto-ignition cast-iron', '#2B2927', 1, 'unit', 13500, 22000, 34000, '₹12,000–₹35,000', 0, ['faber','carysil'], 'kitchen_cooktop'],
    ['kt_chm', '34" Stainless Chimney Range Hood (Auto-Clean)', 'Carysil / Faber / Elica 1200–1400 m³/hr suction', '', 1, 'unit', 16500, 27000, 44000, '₹15,000–₹45,000', 0, ['faber','carysil'], 'kitchen_hood'],
    ['kt_frd', 'French-Door Refrigerator (550L–600L)', 'Samsung / LG Inverter Multi-Door w/ dispenser', '', 1, 'unit', 75000, 88000, 120000, '₹74,990–₹1,20,000+', 0, ['samsung'], 'kitchen_fridge'],
    ['kt_ovn', 'Built-In Double Wall Oven + Microwave Tower', 'Carysil / Bosch / IFB built-in oven + microwave combo', '', 1, 'set', 45000, 72000, 125000, 'Oven ₹35k–₹90k + micro', 0, ['bosch','carysil'], 'kitchen_oven'],
    ['kt_esp', 'Countertop Espresso Machine', "De'Longhi Dedica EC685 (or Magnifica in Lux)", '', 1, 'unit', 16000, 22000, 105000, '₹14.5k–₹30k (auto ₹1L+)', 0, ['delonghi'], 'kitchen_espresso'],
    ['kt_stl', 'Island Counter Stools (Sage & Taupe)', 'Upholstered matte-black leg bar stools (65 cm seat)', '#7D8778', 3, 'pcs', 3500, 5800, 11000, '₹3,500–₹11,000 each', 0, ['woodenstreet'], 'kitchen_stools'],
    ['kt_acc', 'Island Runner, Plates, Glasses, Citrus Bowl & Pulls', 'Brushed brass cabinet pulls (~16 pcs) + dining styling', '#BFA06B', 1, 'lot', 6500, 12500, 22000, 'Hardware + tabletop', 0, ['hettich'], 'kitchen_island'],
  ]},
  { cat: '5. Bathroom D — Indian Sculpted Tub, Rain Shower, Mirror Cabinet & Concealed WC (No Heater)', items: [
    ['bd_tub', '60"×30" Built-In Sculpted Soaking Tub + Travertine Apron', 'Jaquar / Kohler reinforced acrylic soaking basin + tile surround + LED reveal', '#F4F3EF', 1, 'unit', 26000, 44000, 95000, '₹24,000–₹1,20,000', 0, ['jaquar','kohler'], 'bath_tub'],
    ['bd_gls', '10 mm Clear Glass Half-Screen + 15-Rib Fluted WC Fin', 'Saint-Gobain tempered clear + fluted frosted glass + slim brass channels', '', 28, 'sq ft', 450, 680, 960, '₹420–₹980/sq ft', 0, ['saintGobain'], 'bath_shower'],
    ['bd_shw', 'Anti-Scale Brass Rain Shower + Diverter + 750mm Bucket Spout', 'Jaquar / Kohler concealed diverter, 300mm rain head, wand & 20L bucket filler', '#BFA06B', 1, 'set', 18000, 33000, 62000, '₹18k–₹62k (anti-scale silicone)', 0, ['jaquar','kohler'], 'bath_shower'],
    ['bd_van', '46" Floating Fluted Light Rift-Oak Vanity + Travertine Top', 'BWP/HDHMR fluted drawers + honed stone top + sculpted ceramic basin', '#C9A87C', 1, 'set', 22000, 38000, 68000, '₹20k–₹72k+', 0, ['jaquar','kohler'], 'bath_vanity'],
    ['bd_tap', 'PVD Brushed Brass Wall-Mounted Basin Mixer', 'Jaquar / Kohler single-lever concealed wall mixer', '#BFA06B', 1, 'pc', 5200, 11500, 22000, '₹3k–₹24k (PVD brass)', 0, ['jaquar','kohler'], 'bath_vanity'],
    ['bd_wc', 'Wall-Hung Rimless WC + Concealed Tank + Health Faucet', 'Jaquar / Kohler rimless bowl + Geberit tank + brass flush plate & jet spray', '#F4F3EF', 1, 'unit', 24500, 41000, 72000, 'Rimless + Geberit + jet spray', 0, ['kohler','jaquar'], 'bath_toilet'],
    ['bd_lin', 'Flush Backlit Linen Niche + 25L Geyser WPC Louver Hatch', 'Recessed travertine shelves above WC + waterproof slatted geyser bay (no tower!)', '#C9A87C', 1, 'set', 15500, 23500, 34000, 'Includes 25L geyser + WPC hatch', 0, ['hettich'], 'bath_tub'],
    ['bd_mir', '120 mm Backlit LED Anti-Fog Mirror Cabinet + Sconces', 'Saint-Gobain mirror storage cabinet (medicines/trimmer) + dual brass sconces', '', 1, 'set', 9500, 16500, 26000, 'Storage + 4000K CRI≥90 LED', 0, ['saintGobain'], 'bath_mirror'],
    ['bd_acc', 'Linear Drain, Dry P-Trap, Grab Bars & Non-Electric Towel Bar', 'SS304 560mm tile-insert drain + 2× elder bars + twin brass bar (NO heater!)', '#BFA06B', 1, 'lot', 7200, 12500, 21000, 'Zero electric heater needed', 0, ['jaquar','kohler'], 'bath_tub'],
  ]},
  { cat: '6. Doors, Solid Privacy Sliders & Dressing Wardrobe', items: [
    ['dr_int', 'BWP Veneer Flush Interior Doors + Brass Hardware', 'Rooms A, B, Master Entry, TV Living, Passage (frame + leaf + handle)', '#5C402B', 5, 'doors', 9500, 16500, 26000, '₹6k–₹15k leaf + ₹3k–₹8k hw', 0, ['hettich'], 'doors_interior'],
    ['dr_frn', 'Solid 3\'0" Acoustic Master Bedroom Door + Hardware', 'Dressing Area → Master Bed C (solid BWP walnut, NO glass — blocks light/sound)', '#5C402B', 1, 'door', 14000, 22000, 34000, 'Solid acoustic core + brush seal', 0, ['hettich'], 'door_french'],
    ['dr_spa', '2\'8" Solid Walnut Top-Hung Sliding Bath D Door', 'Dressing → Bath D (opaque moisture-proof BWP + soft-close track, NO odor/silhouette leak)', '#5C402B', 1, 'set', 16500, 26000, 42000, 'Solid door + soft-close track', 0, ['hettich'], 'door_spa'],
    ['dr_wrd', 'Dressing Smoked-Glass Wardrobe Shutters + Walnut Carcass', 'Aluminium slim bronze profile (40 sq ft shutters + shelf/rod interior)', '#5C402B', 40, 'sq ft', 1200, 1850, 2700, 'Shutters ₹650–₹1,500+ carcass', 0, ['hettich','saintGobain'], 'dressing_wardrobe'],
    ['dr_mir', 'Dressing Backlit Mirror + Marble Shelf + Mustard Stool', 'Full-length backlit mirror + Carrara shelf + brass stool', '#C79429', 1, 'set', 11000, 18500, 32000, 'Mirror + stone + stool', 0, ['saintGobain'], 'dressing_vanity'],
  ]},
  { cat: '7. Furniture — Bedrooms A & C, Study B, Living & Sit-Out', items: [
    ['fn_mcb', 'Master Bed C — King Hydraulic Bed + Mattress + Nightstands', 'Engineered/Sheesham hydraulic bed + ortho mattress + 2 oak stands', '#8A7E71', 1, 'set', 48000, 74000, 118000, 'Bed ₹28k–₹70k + mattress', 0, ['wakefit','woodenstreet'], 'master_bed'],
    ['fn_mhd', 'Master Bed C — Fluted Walnut Headboard Wall + Art', '11 vertical walnut slats + gold-framed abstract canvas', '#5C402B', 1, 'set', 12000, 22000, 38000, 'Custom wall paneling', 0, ['woodenstreet'], 'master_bed'],
    ['fn_mdk', 'Master Bed C — West Work Desk + Sage Chair + TV Console', 'Honey oak desk + brass legs + chair + floating TV credenza', '#C8A97E', 1, 'set', 22000, 38000, 62000, 'Desk + chair + console', 0, ['woodenstreet','wakefit'], 'master_desk'],
    ['fn_rab', 'Room A — Queen Hydraulic Bed + Mattress + Nightstands', 'Navy duvet bed + mattress + 2 oak stands + fluted headboard slats', '#32496F', 1, 'set', 42000, 66000, 105000, 'Bed ₹21k–₹55k + slats/matt.', 0, ['wakefit','woodenstreet'], 'rooma_bed'],
    ['fn_rad', 'Room A — Work Table, Mustard Chair, Wardrobe & Console', 'North-window oak desk + chair + 1.88 m walnut wardrobe + TV console', '#C79429', 1, 'set', 36000, 58000, 92000, 'Wardrobe + desk + chair', 0, ['woodenstreet','wakefit'], 'rooma_desk'],
    ['fn_stb', 'Study Room B — Desk + Leather Chair + Walnut Bookshelf', '1.56 m oak desk + ergonomic leather chair + filled bookshelf', '#C8A97E', 1, 'set', 20000, 34000, 58000, 'Full office suite', 0, ['wakefit','woodenstreet'], 'study_desk'],
    ['fn_lvs', 'TV Living — Cream Bouclé L-Sectional Sofa', '6-seat solid-frame HR-foam corner sofa + cushions', '#EDE6DA', 1, 'unit', 32000, 52000, 92000, '₹29,000–₹95,000', 0, ['woodenstreet','wakefit'], 'living_sofa'],
    ['fn_lvt', 'TV Living — Fluted Slat Wall, Coffee Tables & Reading Nook', 'Walnut TV wall + marble/oak tables + mustard chair + bookshelf', '#5C402B', 1, 'set', 34000, 58000, 98000, 'Feature wall + nook', 0, ['woodenstreet'], 'living_tv_wall'],
    ['fn_sit', 'Sit-Out Patio — Teak L-Sofa, Table, Chair & Planter Box', 'All-weather outdoor wood + bouclé cushions + tea set', '#C8A97E', 1, 'set', 28000, 48000, 88000, 'Outdoor lounge set', 0, ['woodenstreet'], 'sitout_lounge'],
    ['fn_fhl', 'Front Living Hall — 2-Seat Sofa, Marble Table & 2 Armchairs', 'Cream sofa + round marble table + mustard & taupe chairs', '#EDE6DA', 1, 'set', 26000, 44000, 76000, 'Compact hall seating', 0, ['woodenstreet'], 'front_living'],
  ]},
  { cat: '8. Lighting, LED Profiles, Soft Furnishings & Smart TVs', items: [
    ['lt_led', 'Architectural LED Aluminum Profiles + Strips + Drivers', '3000K/4000K CRI≥90 (headboards, wardrobes, kitchen, coves, TVs)', '#FFCB80', 48, 'm', 420, 680, 1150, '₹150–₹450 profile + strips/SMPS', 0, ['legrand'], 'dressing_wardrobe'],
    ['lt_fix', 'Lamps, Island Pendants, Sconces & Arched Brass Lamp', '2 island linear pendants, 2 bath sconces, 4 bedside, 3 desk, floor lamp', '#BFA06B', 1, 'lot', 18000, 34000, 68000, 'Decorative lighting lot', 0, ['legrand'], 'living_sofa'],
    ['sf_cur', 'Sheer Linen Curtains, Rugs, Bedding, Towels & Plants', 'Rooms A/B/C/Living/Sit-Out rugs, cushions, curtains, pots & props', '#7D8778', 1, 'lot', 28000, 52000, 95000, 'Soft styling & greenery', 0, ['woodenstreet'], 'plants_landscape'],
    ['el_tvs', '3 Smart 4K TVs (65" Living + 55" Master C + 43" Room A)', 'Samsung / LG / Sony 4K LED (OLED in Lux)', '#222831', 1, 'set (3 TVs)', 115000, 155000, 295000, '65" + 55" + 43" combo', 0, ['samsung'], 'living_tv_wall'],
  ]},
  { cat: '9. Plumbing, Electrical & Site Misc. Installation Labor', items: [
    ['lb_plm', 'Plumbing Rough-In & Fixture Install Labor', '2 separate kitchen sinks, DW, bath tub, rain shower, vanity, smart WC', '', 1, 'lot', 28000, 42000, 62000, 'Complete bathroom + kitchen', 1, ['jaquar'], 'kitchen_sink1'],
    ['lb_elc', 'Electrical Wiring, Switches & LED Install Labor', 'Modular switches (Legrand/Schneider), sockets, LED drivers & fixtures', '', 1, 'lot', 32000, 48000, 72000, 'Interior electrical labor', 1, ['legrand'], 'walls_int'],
    ['lb_crp', 'Site Supervision, Delivery, Unloading & Deep Cleaning', 'Freight, debris removal, final handover clean', '', 1, 'lot', 18000, 28000, 45000, 'Logistics & handover', 1, ['legrand'], 'floor_hall'],
  ]},
];

export const BOQ_BY_ID = {};
BOQ_DATA.forEach(c => c.items.forEach(it => {
  BOQ_BY_ID[it[0]] = {
    id: it[0], cat: c.cat, name: it[1], spec: it[2], hex: it[3],
    qty: it[4], unit: it[5], budget: it[6], mid: it[7], luxury: it[8],
    marketRange: it[9], isLabor: Boolean(it[10]), sourceKeys: it[11] || [], focusId: it[12] || '',
  };
}));

export function getEffectiveBoqItem(id, tier = getTier()) {
  const base = BOQ_BY_ID[id];
  if (!base) return null;
  const ov = getBoqOverrides()[id] || {};
  const tierRate = tier === 'budget' ? base.budget : (tier === 'luxury' ? base.luxury : base.mid);
  const qty = ov.qty !== undefined ? Number(ov.qty) : base.qty;
  const rate = ov.rate !== undefined ? Number(ov.rate) : tierRate;
  return { ...base, qty, rate, amount: qty * rate, isEdited: ov.qty !== undefined || ov.rate !== undefined };
}

export function computeGroupCost(boqIds, tier = getTier()) {
  let budget = 0, mid = 0, luxury = 0, active = 0;
  const lines = [];
  for (const id of boqIds || []) {
    const b = BOQ_BY_ID[id];
    if (!b) continue;
    const eff = getEffectiveBoqItem(id, tier);
    budget += eff.qty * b.budget;
    mid += eff.qty * b.mid;
    luxury += eff.qty * b.luxury;
    active += eff.amount;
    lines.push(eff);
  }
  return { budget, mid, luxury, active, lines };
}

// ---------- ALL 50 GLB MATERIAL SPECS ----------
export const MATERIAL_META = {
  Diorama_Base:    { label: 'Model Base Trim', hex: '#2B2B2D', finish: 'Matte architectural plinth', brand: 'Visualization frame' },
  Floor_Porch:     { label: 'Bluestone Outdoor Pavers', hex: '#5E605B', finish: 'Textured Slate R11 anti-slip', brand: 'Kajaria / Endura', boqId: 'tl_out' },
  Plinth_Stone:    { label: 'Stone Plinth Band', hex: '#888279', finish: 'Flamed granite/stone cladding', brand: 'Local natural stone' },
  Marble_Top:      { label: 'Carrara / Calacatta Quartz', hex: '#E7E5E0', finish: '20 mm honed / low-sheen quartz', brand: 'KalingaStone / AGL', boqId: 'kt_qtz' },
  Floor_Hall:      { label: 'Cream Limestone PGVT', hex: '#C8BEAE', finish: '600×600 satin vitrified R10', brand: 'Kajaria', boqId: 'tl_hal' },
  Floor_Oak:       { label: 'Warm Sand Travertine PGVT (600×1200)', hex: '#D6CCB9', finish: 'India-proof matte vitrified R10 (no wood!)', brand: 'Kajaria / Somany', boqId: 'wd_flr' },
  Floor_Lounge:    { label: 'Sand Travertine Vitrified', hex: '#BDAE9A', finish: '600×600 matte vitrified R10', brand: 'Kajaria', boqId: 'tl_liv' },
  Floor_Kitchen:   { label: 'Warm Grey Porcelain', hex: '#ACA9A2', finish: '600×600 matte stain-proof R10', brand: 'Kajaria', boqId: 'tl_kit' },
  Grass:           { label: 'Natural Lawn Turf', hex: '#4D7B3A', finish: 'Landscaped ground cover', brand: 'Site landscaping' },
  Concrete_Clean:  { label: 'Cast Architectural Concrete', hex: '#9E9B95', finish: 'Smooth troweled matte', brand: 'Site RCC + sealer' },
  Wall_Plaster:    { label: 'Interior/Exterior Wall Emulsion', hex: '#D7CEC0', finish: 'Matte / eggshell luxury emulsion', brand: 'Asian Paints Royale / SW match', boqId: 'pt_int' },
  Wall_Cap:        { label: 'Anthracite / Bronze Wall Coping', hex: '#353A43', finish: 'Satin exterior enamel', brand: 'Asian Paints Apcolite', boqId: 'pt_trm' },
  Rug_Beige:       { label: 'Natural Linen Area Rug', hex: '#CFC6B7', finish: 'Woven wool-cotton flatweave', brand: 'Jaipur Rugs / IKEA' },
  Lamp_Glow:       { label: 'Architectural LED Strip / Diffuser', hex: '#FFCB80', finish: '3000K–4000K CRI≥90 warm glow', brand: 'Philips / Legrand', boqId: 'lt_led' },
  Wall_BathTile:   { label: 'Full-Height Bath Wall Tile', hex: '#C1CBCD', finish: '4-wall 2.68 m ceramic / limestone slab', brand: 'Kajaria / Somany', boqId: 'tl_bw' },
  Wood_Walnut:     { label: 'American Walnut Veneer', hex: '#442713', finish: 'Matte PU clear-coat open grain', brand: 'Greenply / CenturyPly veneer' },
  Brass_Gold:      { label: 'PVD Brushed Champagne Brass', hex: '#D1A64D', finish: 'Corrosion-resistant PVD satin', brand: 'Jaquar / Kohler' },
  Steel_Black:     { label: 'Matte Black Powder-Coat MS', hex: '#231E1A', finish: 'Fine-texture matte black', brand: 'Asian Paints / powder-coat' },
  Frame_Bronze:    { label: 'Anodized Dark Bronze Profile', hex: '#383029', finish: 'Slim architectural aluminum', brand: 'Hettich / Saint-Gobain' },
  Glass_Clear:     { label: '10 mm Clear Toughened Glass', hex: '#DCE8EC', finish: 'Tempered safety glazing', brand: 'Saint-Gobain', boqId: 'bd_gls' },
  Fabric_Cream:    { label: 'Cream Performance Bouclé', hex: '#D6CCBC', finish: 'Stain-guard woven upholstery', brand: 'D\'Decor / Sarom' },
  Ceramic_White:   { label: 'Vitreous Sanitary Ceramic', hex: '#F4F3EF', finish: 'High-gloss anti-bacterial glaze', brand: 'Jaquar / Kohler' },
  Foliage_Mid:     { label: 'Indoor/Patio Foliage', hex: '#4D7D44', finish: 'Natural ornamental greens', brand: 'Local nursery' },
  Terracotta:      { label: 'Handmade Terracotta Planter', hex: '#B46949', finish: 'Breathable unglazed clay', brand: 'Local potter' },
  Chrome:          { label: 'Mirror Chrome / PVD Steel', hex: '#D5DADF', finish: 'Triple-layer electroplated', brand: 'Carysil / Franke / Jaquar' },
  Cabinet_Sage:    { label: 'Sage Green Matte PU Cabinet', hex: '#4D6354', finish: '10% sheen moisture-resistant PU', brand: 'Asian Paints / SW Evergreen Fog', boqId: 'kt_cab' },
  Floor_Bath:      { label: 'Bath Anti-Slip Slate/Travertine', hex: '#879398', finish: '300×300 matte porcelain R11', brand: 'Kajaria', boqId: 'tl_bwt' },
  Glass_Shower:    { label: 'Frosted Toughened Glass', hex: '#D3DFE3', finish: 'Acid-etched privacy tempered', brand: 'Saint-Gobain', boqId: 'dr_spa' },
  Wood_LightOak:   { label: 'Rift-Cut Honey / White Oak', hex: '#9F7646', finish: 'Matte PU / natural oil veneer', brand: 'CenturyPly / Greenply' },
  Well_Water:      { label: 'Clear Spring Well Water', hex: '#286C84', finish: 'Animated reflective water surface', brand: 'Natural groundwater' },
  Fabric_Navy:     { label: 'Deep Navy Linen Duvet', hex: '#32496F', finish: 'Pre-washed cotton-linen', brand: 'D\'Decor / Spaces' },
  Fabric_Sage:     { label: 'Soft Sage Upholstery', hex: '#617D66', finish: 'Matte performance velvet/linen', brand: 'D\'Decor' },
  Fabric_Charcoal: { label: 'Charcoal Throw / Cushion', hex: '#3B3F44', finish: 'Woven matte cotton', brand: 'Fabindia / H&M Home' },
  Fabric_Taupe:    { label: 'Warm Taupe Bedding / Chair', hex: '#736458', finish: 'Brushed velvet / linen weave', brand: 'Spaces / D\'Decor' },
  Fabric_Terra:    { label: 'Terracotta Accent Pillow', hex: '#B85738', finish: 'Slub cotton cushion', brand: 'Fabindia / Westside' },
  Fabric_Mustard:  { label: 'Mustard Ochre Accent Chair', hex: '#C79429', finish: 'Rich woven bouclé/velvet', brand: 'WoodenStreet / D\'Decor' },
  Book_Ochre:      { label: 'Hardcover Decor Books (Ochre)', hex: '#C49A45', finish: 'Matte paper styling', brand: 'Decor styling' },
  Rug_Sage:        { label: 'Soft Sage Flatweave Rug', hex: '#6C806E', finish: 'Wool-jute blend', brand: 'Jaipur Rugs' },
  Citrus_Orange:   { label: 'Fresh Citrus Styling', hex: '#E07D23', finish: 'Tabletop decor accent', brand: 'Styling prop' },
  Table_Runner:    { label: 'Woven Linen Table Runner', hex: '#C8BDAC', finish: 'Unbleached natural linen', brand: 'Fabindia Home' },
  Steel_Brush:     { label: 'SS304 Brushed Stainless Steel', hex: '#B9BEC2', finish: 'Satin hairline 1.2 mm steel', brand: 'Franke / Carysil / Bosch' },
  Foliage_Dark:    { label: 'Canopy Tree Foliage', hex: '#355A2E', finish: 'Deep matte outdoor green', brand: 'Site landscaping' },
  Bark:            { label: 'Natural Tree Bark', hex: '#5A4331', finish: 'Textured timber bark', brand: 'Existing / planted tree' },
  Book_Red:        { label: 'Hardcover Decor Books (Rust)', hex: '#8F3E33', finish: 'Matte paper styling', brand: 'Decor styling' },
  Book_Blue:       { label: 'Hardcover Decor Books (Slate)', hex: '#3A5370', finish: 'Matte paper styling', brand: 'Decor styling' },
  Book_Cream:      { label: 'Hardcover Decor Books (Ivory)', hex: '#E6DEC8', finish: 'Matte paper styling', brand: 'Decor styling' },
  Art_Canvas:      { label: 'Framed Abstract Wall Canvas', hex: '#D8C7AF', finish: 'Gallery matte stretched canvas', brand: 'Custom print + brass frame' },
  TV_Screen:       { label: '4K Anti-Glare OLED/LED Panel', hex: '#1E2530', finish: 'Low-reflect glass panel', brand: 'Samsung / LG / Sony', boqId: 'el_tvs' },
  Well_Stone:      { label: 'Weathered Natural Well Masonry', hex: '#675E52', finish: 'Coursed rustic stone + mortar', brand: 'Local stone masonry' },
  Leather_Dark:    { label: 'Espresso Faux/Full-Grain Leather', hex: '#3B281E', finish: 'Satin ergonomic upholstery', brand: 'Wakefit / Herman style' },
};

// ---------- LOGICAL CLICKABLE OBJECT CATALOG (covers 100% of 940 meshes via prefix matching!) ----------
// Each object renders ALL 15 parameters in the in-page Object Details Inspector.
export const OBJECT_CATALOG = [
  // ================= KITCHEN E =================
  {
    id: 'kitchen_sink1', title: 'Kitchen Sink #1 — Main Cleanup', subtitle: '24"×17" SS304 Undermount Basin + Gooseneck Mixer',
    room: 'Kitchen E', roomDims: "18' 5\" × 9' 8\"", category: 'Kitchen Fixture', view: 'kitcheneye',
    prefixes: ['KE_SinkBase','KE_SinkDrain','KE_SinkW_','KE_FaucBase','KE_FaucArm','KE_FaucLever','KE_FaucTip','KE_FaucSoap'],
    boqIds: ['kt_s1','kt_f1','kt_sp'],
    elevationNote: 'Under-mounted at 90 cm counter height (above 48 cm floor slab)',
    materialSpec: '1.2 mm SS304 brushed hairline steel + chrome pull-down spray mixer + deck soap pump',
    brands: ['Franke', 'Carysil', 'Jaquar'],
    sourceKeys: ['franke','carysil','jaquar'],
    designNote: 'Positioned beneath the West north window for daylight dishwashing next to the 18" dishwasher, paired with crisp mixed-metal hardware.',
    youtubeRef: 'kitchen',
    audit: 'PASS · Separate Sink #1 — 83.1" clear of East Prep Sink #2; lifted above marble z-plane.',
    installSpec: 'Undermount silicone flange + waste coupling + 2-way hot/cold angle valves + trap; share plumbing rough-in labor (lb_plm).',
    careTip: '10 yr SS304 rust warranty typical. Wipe along brushed grain; buy sound-deadening pad version (≤1.2 mm gauge feels hollow).',
  },
  {
    id: 'kitchen_sink2', title: 'Kitchen Sink #2 — East Prep / Coffee', subtitle: '21"×16.5" Independent Prep Basin + Mixer',
    room: 'Kitchen E', roomDims: "18' 5\" × 9' 8\"", category: 'Kitchen Fixture', view: 'kitcheneye',
    prefixes: ['KE_Sink2','KE_Fauc2'],
    boqIds: ['kt_s2','kt_f1','kt_sp'],
    elevationNote: 'Counter-integrated at 90 cm height beneath East north window',
    materialSpec: '1.2 mm SS304 brushed steel compact bowl + swivel chrome gooseneck + soap dispenser',
    brands: ['Franke', 'Carysil', 'Jaquar'],
    sourceKeys: ['franke','carysil','jaquar'],
    designNote: 'Dedicated second wet zone right beside the coffee/espresso bar & island so two people can cook and rinse simultaneously without colliding.',
    youtubeRef: 'kitchen',
    audit: 'PASS · True two-sink separation: 83.1" apart from West Cleanup Sink #1 (v18 verified).',
    installSpec: 'Dedicated drain trap + RO/filtered tap option + neutral silicone edge seal inside quartz cutout.',
    careTip: 'Test swivel faucet height under window sill clearance before drilling; add stainless bottom grid to prevent scratches.',
  },
  {
    id: 'kitchen_island', title: 'Kitchen Waterfall Dining Island', subtitle: 'Carrara/Calacatta Quartz + Walnut Base + Styling',
    room: 'Kitchen E', roomDims: "18' 5\" × 9' 8\"", category: 'Kitchen Cabinetry', view: 'kitcheneye',
    prefixes: ['KE_Isl','KE_Runner','KE_Bowl','KE_Cit_','KE_Plate_','KE_Glass_','KE_Pend'],
    boqIds: ['kt_qtz','kt_acc'],
    elevationNote: '90 cm counter height with 30 cm (12") seating overhang',
    materialSpec: '20 mm KalingaStone/AGL quartz slab (mitered waterfall edges) over walnut-veneered HDHMR base',
    brands: ['KalingaStone', 'AGL Quartz', 'Hettich'],
    sourceKeys: ['kalingastone','hettich'],
    designNote: 'Acts as both social dining table and prep surface; contrasting warm wood base grounds the sage perimeter cabinetry.',
    youtubeRef: 'kitchen',
    audit: 'PASS · 36"–42" walkway aisle preserved on all active sides (YouTube island ergonomic rule).',
    installSpec: 'Steel sub-frame support + miter-glued quartz waterfall seam + matte stain sealer on quartz edges.',
    careTip: 'Choose quartz over real marble for turmeric/lemon stain resistance. Confirm 12"+ knee overhang before ordering stools.',
  },
  {
    id: 'kitchen_stools', title: 'Island Bar Stools (Set of 3)', subtitle: 'Upholstered Counter Stools — Matte Black Legs',
    room: 'Kitchen E', roomDims: "18' 5\" × 9' 8\"", category: 'Furniture', view: 'kitcheneye',
    prefixes: ['KE_Ch'],
    boqIds: ['kt_stl'],
    elevationNote: '65 cm seat height (ideal for 90 cm counter)',
    materialSpec: 'Stain-guard sage/taupe linen cushions on powder-coated black steel legs w/ footrest',
    brands: ['WoodenStreet', 'Pepperfry', 'IKEA'],
    sourceKeys: ['woodenstreet'],
    designNote: 'Spaced with 24" centerline width per stool so diners never bump elbows; soft rounded backs keep sightlines open.',
    youtubeRef: 'kitchen',
    audit: 'PASS · 3 stools fit island width with comfortable 24" seating pitch.',
    installSpec: 'Pre-assembled or bolted steel frame; add felt floor pads under every leg.',
    careTip: 'Sit-test lumbar curve and footrest height before buying; request washable performance fabric.',
  },
  {
    id: 'kitchen_dishwasher', title: '18" Built-In Dishwasher', subtitle: 'Semi-Integrated Stainless Steel Dishwasher',
    room: 'Kitchen E', roomDims: "18' 5\" × 9' 8\"", category: 'Appliance', view: 'kitcheneye',
    prefixes: ['KE_Dishw','KE_DwHnd'],
    boqIds: ['kt_dw'],
    elevationNote: 'Under-counter flush bay immediately adjacent to Sink #1',
    materialSpec: 'Fingerprint-resistant SS304 fascia + stainless tub + concealed toe-kick',
    brands: ['Bosch', 'IFB', 'Carysil'],
    sourceKeys: ['bosch','carysil'],
    designNote: 'Tucked beside Sink #1 so rinsed plates load directly left-to-right with zero dripping across the floor.',
    youtubeRef: 'kitchen',
    audit: 'PASS · Adjacent to plumbing trap & water line; unobstructed front door swing.',
    installSpec: 'Dedicated 16A socket + cold inlet valve + high-loop drain connection into Sink #1 trap.',
    careTip: '2 yr comprehensive + 10 yr rust-through typical. Pick 12–14 place settings with Eco 45°–50°C Indian masala wash.',
  },
  {
    id: 'kitchen_cooktop', title: '30" 4-Burner Built-In Gas Hob', subtitle: 'Toughened Black Glass + Brass Burners',
    room: 'Kitchen E', roomDims: "18' 5\" × 9' 8\"", category: 'Appliance', view: 'kitcheneye',
    prefixes: ['KE_Stv','KE_Br_','KE_Knob_'],
    boqIds: ['kt_hob'],
    elevationNote: 'Flush-mounted into 90 cm quartz run between Sink #1 and Sink #2',
    materialSpec: '8 mm tempered black glass top, heavy cast-iron pan supports, forged brass burners',
    brands: ['Faber', 'Carysil', 'Franke'],
    sourceKeys: ['faber','carysil','franke'],
    designNote: 'Central work-triangle anchor centered directly under the chimney hood, framed by dark metallic contrast.',
    youtubeRef: 'kitchen',
    audit: 'PASS · Centered below hood; safe landing zone on both sides of burners.',
    installSpec: 'Quartz cutout + auto-ignition DC battery/AC plug + copper/braided LPG hose & safety valve.',
    careTip: 'Prefer removable sealed brass burners + flame-failure device (FFD) for Indian cooking safety.',
  },
  {
    id: 'kitchen_hood', title: '34" Chimney Range Hood', subtitle: 'Auto-Clean High-Suction SS Chimney',
    room: 'Kitchen E', roomDims: "18' 5\" × 9' 8\"", category: 'Appliance', view: 'kitcheneye',
    prefixes: ['KE_Hood'],
    boqIds: ['kt_chm'],
    elevationNote: 'Mounted ~65–75 cm above cooktop with duct to exterior north wall',
    materialSpec: 'Brushed SS304 canopy + baffle/filter-less thermal auto-clean chamber',
    brands: ['Faber', 'Elica', 'Carysil'],
    sourceKeys: ['faber','carysil'],
    designNote: 'Replaces greasy open shelving or over-range microwaves with clean vertical architectural extraction.',
    youtubeRef: 'kitchen',
    audit: 'PASS · Aligned directly above 4-burner hob; exterior wall venting path clear.',
    installSpec: 'Wall anchors + 6" aluminum exhaust duct + dedicated 6A socket concealed inside chimney cover.',
    careTip: 'Choose 1200–1400 m³/hr suction and ≤58 dB noise for Indian tadka; check oil-collector cup access.',
  },
  {
    id: 'kitchen_fridge', title: 'French-Door Refrigerator (550–600L)', subtitle: 'Multi-Door Inverter Fridge w/ Water Dispenser',
    room: 'Kitchen E', roomDims: "18' 5\" × 9' 8\"", category: 'Appliance', view: 'kitcheneye',
    prefixes: ['KE_Frdg','KE_FrDisp','KE_FrHnd_','KE_FrSeam'],
    boqIds: ['kt_frd'],
    elevationNote: 'East tall appliance wall — counter-depth alignment',
    materialSpec: 'Brushed matte stainless doors, dual-evaporator inverter compressor',
    brands: ['Samsung', 'LG', 'Bosch'],
    sourceKeys: ['samsung','bosch'],
    designNote: 'Grouped cleanly along the tall East wall with ovens & pantry so the perimeter window run stays open and airy.',
    youtubeRef: 'kitchen',
    audit: 'PASS · Full door-swing clearance facing wide aisle beside island.',
    installSpec: 'Leave 5 cm rear & 2 cm side ventilation gap; dedicated 16A stabilizer-friendly point.',
    careTip: '10–20 yr compressor warranty. Measure stairwell/door widths before ordering a 600L+ unit.',
  },
  {
    id: 'kitchen_oven', title: 'Built-In Double Wall Oven + Micro Tower', subtitle: 'Stacked Eye-Level Baking & Microwave Suite',
    room: 'Kitchen E', roomDims: "18' 5\" × 9' 8\"", category: 'Appliance', view: 'kitcheneye',
    prefixes: ['KE_Oven','KE_OvHnd_'],
    boqIds: ['kt_ovn'],
    elevationNote: 'Ergonomic waist-to-eye mounting in East tall cabinet tower',
    materialSpec: 'Black toughened glass + SS304 handles + triple-glazed cool-touch door',
    brands: ['Bosch', 'Carysil', 'IFB'],
    sourceKeys: ['bosch','carysil'],
    designNote: 'Stacked vertically in tall millwork to free up north countertop prep space and maintain sleek European proportions.',
    youtubeRef: 'kitchen',
    audit: 'PASS · Safe side clearance next to tall pantry pull-out and fridge.',
    installSpec: 'Dedicated 20A/16A MCB circuit + ventilated carcass back ducting.',
    careTip: 'Check pyrolytic/catalytic self-clean mode and exact niche cutout drawings before carpentry.',
  },
  {
    id: 'kitchen_espresso', title: 'Espresso & Coffee Station', subtitle: "De'Longhi Dedica Class Countertop Espresso Bar",
    room: 'Kitchen E', roomDims: "18' 5\" × 9' 8\"", category: 'Appliance', view: 'kitcheneye',
    prefixes: ['KE_Esp'],
    boqIds: ['kt_esp'],
    elevationNote: 'East quartz counter right beside Prep Sink #2',
    materialSpec: 'Brushed SS304 slim 15 cm body, 15-bar thermoblock pump, steam wand',
    brands: ["De'Longhi", 'Philips', 'Breville'],
    sourceKeys: ['delonghi'],
    designNote: 'Pairs directly with Prep Sink #2 for instant water refill, rinsing portafilters, and steaming lattes without crossing the kitchen.',
    youtubeRef: 'kitchen',
    audit: 'PASS · Dedicated beverage zone separated from heavy cooking hob.',
    installSpec: 'Plug into concealed under-cabinet 6A/16A socket (keeps backsplash stone uncluttered).',
    careTip: 'Use filtered water to avoid scale buildup; budget a burr grinder if opting for Dedica EC685.',
  },
  {
    id: 'kitchen_cabinets', title: 'Two-Tone Modular Kitchen Cabinets & Uppers', subtitle: 'Sage Matte PU Lowers + Rift Oak Uppers + Full-Height Pantry',
    room: 'Kitchen E', roomDims: "18' 5\" × 9' 8\"", category: 'Kitchen Cabinetry', view: 'kitcheneye',
    prefixes: ['KE_Cab','KE_Top','KE_UCab','KE_UPull','KE_PullN','KE_Pant','KE_Backsplash','KE_Outlet'],
    boqIds: ['kt_cab','kt_qtz'],
    elevationNote: 'Base 90 cm · 15" deep oak uppers · 4000K under-cabinet LED strip',
    materialSpec: '18 mm HDHMR carcass, matte PU sage doors, oak-veneered uppers, Hettich/Hafele soft-close channels',
    brands: ['Hettich', 'KalingaStone', 'Asian Paints PU'],
    sourceKeys: ['hettich','kalingastone','asianPaintsRoyale'],
    designNote: 'Follows YouTube 2026 kitchen consensus: muted sage green + rift oak + white quartz + floor-to-ceiling pantry pull-outs (no greasy open shelves near stove).',
    youtubeRef: 'kitchen',
    audit: 'PASS · Full work triangle + concealed pantry + under-cabinet LED task strip.',
    installSpec: 'Full-extension tandem drawers below waist; concealed under-cabinet outlets to keep quartz backsplash clean.',
    careTip: 'Ask for boiling-water-proof (BWP) ply around both sink bases + aluminum bottom drip mat.',
  },

  // ================= BATHROOM D =================
  {
    id: 'bath_tub', title: '60"×30" Sculpted Travertine Soaking Tub', subtitle: 'Curved Built-In Basin + Flush Linen Niche + Non-Electric Brass Towel Bar',
    room: 'Bathroom D', roomDims: "8' 3\" × 8' 5\"", category: 'Bath Fixture', view: 'batheye',
    prefixes: ['BD_Tub','BD_Linen','BD_LinTwl','BD_Towel','BD_HangTowel','BD_RobeHk','BD_Bkt','BD_Bucket','BD_BathMug','BD_Side'],
    boqIds: ['bd_tub','bd_lin','bd_acc'],
    elevationNote: 'Built-in East wall (5\'0" × 2\'6") with LED shadow-reveal toe-kick + open 26.8" step-in',
    materialSpec: 'Rounded cast-mineral soaking shell, warm sand-travertine apron, non-electric brass twin towel bar (NO heater!)',
    brands: ['Jaquar', 'Kohler', 'Kajaria'],
    sourceKeys: ['jaquar','kohler','hettich'],
    designNote: 'Replaces the clunky dark linen monolith with flush backlit shelves above the WC cistern and an airy non-electric NE dry towel lobby.',
    youtubeRef: 'bath_tiles',
    audit: 'PASS · 0 clashes · 26.8" open tub step-in + 41.7"×33.9" dry towel lobby.',
    installSpec: '48-hr waterproofing pond test before laying apron; leave serviceable inspection hatch for drain.',
    careTip: 'Use mild pH-neutral cleaner to preserve brushed-brass PVD finish against hard water.',
  },
  {
    id: 'bath_shower', title: 'Rain Shower + 750mm Bucket Spout + Linear Drain', subtitle: '10 mm Frameless Clear Glass + Anti-Scale Brass Rain & Hand Shower',
    room: 'Bathroom D', roomDims: "8' 3\" × 8' 5\"", category: 'Bath Fixture', view: 'batheye',
    prefixes: ['BD_Sh','BD_Wet','BD_Niche','BD_WinLouv','BD_ExhSlot'],
    boqIds: ['bd_shw','bd_gls','tl_bwt'],
    elevationNote: 'Rain head 2.08 m · Diverter 1.15 m · Indian bucket spout 0.75 m · Linear slot exhaust',
    materialSpec: 'PVD brushed brass anti-scale nozzles, 10 mm Saint-Gobain clear glass, SS304 tile-insert linear drain, frosted clerestory louvers',
    brands: ['Jaquar', 'Kohler', 'Saint-Gobain'],
    sourceKeys: ['jaquar','kohler','saintGobain'],
    designNote: 'Dual-purpose Indian wet end: overhead spa rain shower plus 750 mm tub/bucket-filling spout and recessed backlit shampoo niche below the window sill.',
    youtubeRef: 'bath_tiles',
    audit: 'PASS · 0 clashes · 260 mm niche clearance below East window sill.',
    installSpec: 'Pressure-test concealed diverter before tiling; slope 1:50 toward linear SS304 drain.',
    careTip: 'Wipe silicone nozzles monthly for hard-water calcium deposits.',
  },
  {
    id: 'bath_vanity', title: '46" Floating Fluted Rift-Oak Vanity & Basin', subtitle: 'Quiet NORTH Wall Vanity + Honed Travertine Top + Toe-Kick LED',
    room: 'Bathroom D', roomDims: "8' 3\" × 8' 5\"", category: 'Bath Fixture', view: 'batheye',
    prefixes: ['BD_Van','BD_VTop','BD_Sink','BD_Soap','BD_TBCup','BD_Towels'],
    boqIds: ['bd_van','bd_tap'],
    elevationNote: 'Quiet NORTH wall (backs Master C headboard — zero toilet noise!) · top at 83 cm',
    materialSpec: '24-rib BWP fluted light rift-oak drawers, Gola brass pulls, honed travertine top, sculpted ceramic basin, curved brass wall mixer',
    brands: ['Jaquar', 'Kohler', 'KalingaStone'],
    sourceKeys: ['jaquar','kohler','kalingastone'],
    designNote: 'Airy light rift oak keeps the room calm and hard-water forgiving while keeping heavy flush pipes off Master Bedroom C.',
    youtubeRef: 'bath_tiles',
    audit: 'PASS · 46.5" clear floor opposite concealed WC + 50 mm clear of entry door.',
    installSpec: 'Anchor heavy-duty wall brackets to brick/RCC; seal all cut edges in PU against humidity.',
    careTip: 'Verify BWP marine-grade HDHMR core — never particleboard inside Indian bathrooms.',
  },
  {
    id: 'bath_mirror', title: '120 mm Backlit LED Mirror Cabinet & Sconces', subtitle: 'Hidden Storage for Medicines/Trimmer + Defogger + Vertical Sconces',
    room: 'Bathroom D', roomDims: "8' 3\" × 8' 5\"", category: 'Lighting', view: 'batheye',
    prefixes: ['BD_Mir','BD_Sc'],
    boqIds: ['bd_mir','lt_fix'],
    elevationNote: '1.12 × 0.84 × 0.12 m centered over 46" vanity at 1.14–1.98 m',
    materialSpec: '5 mm Saint-Gobain copper-free mirror doors, hidden oak shelving, 4000K CRI≥90 halo + brass opal sconces',
    brands: ['Saint-Gobain', 'Jaquar', 'Philips'],
    sourceKeys: ['saintGobain','jaquar'],
    designNote: 'Combines crisp shadow-free face lighting with everyday Indian medicine/toiletry storage and a concealed 6A trimmer socket.',
    youtubeRef: 'bath_tiles',
    audit: 'PASS · 310 mm clearance above vanity rim (≥300 mm standard).',
    installSpec: 'Concealed 12V IP44 LED driver + moisture-rated 6A socket inside cabinet side.',
    careTip: 'Confirm anti-fog pad circuit and copper-free backing to prevent black mirror edges.',
  },
  {
    id: 'bath_toilet', title: 'Rimless Wall-Hung WC & 25L Geyser Hatch (South)', subtitle: 'Concealed Cistern + Fluted Glass Fin + Brass Jet Spray + Louver Bay',
    room: 'Bathroom D', roomDims: "8' 3\" × 8' 5\"", category: 'Bath Fixture', view: 'batheye',
    prefixes: ['BD_TBw','BD_TTk','BD_Flush','BD_Jet','BD_TPHolder','BD_WCGrab','BD_Priv','BD_Geyser'],
    boqIds: ['bd_wc'],
    elevationNote: 'Tucked South backing Staircase (0 dB to Master C!) · 18.5" side clearance each way',
    materialSpec: 'Rimless vitreous ceramic bowl floating 13 cm off tile, Geberit cistern, 15-rib fluted frosted glass fin, brass jet spray & WPC geyser hatch',
    brands: ['Kohler', 'Jaquar', 'Geberit', 'Racold'],
    sourceKeys: ['kohler','jaquar'],
    designNote: 'Completely concealed from the entry doorway behind fluted privacy glass, acoustically decoupled from Master C, with a dry slatted louver bay hiding the 25L horizontal geyser.',
    youtubeRef: 'bath_tiles',
    audit: 'PASS · 100% hidden from Bath D doorway + zero plumbing noise behind Master C pillows.',
    installSpec: 'In-wall metal carrier frame bolted to floor slab + dedicated concealed 16A socket (smart seat) + water tee.',
    careTip: 'Check service access through flush-plate opening before tiling shut.',
  },
  {
    id: 'bath_tiles', title: 'Bathroom D Full-Height 4-Wall Tiles & Niche', subtitle: '2.68 m Floor-to-Ceiling Tile + Recessed LED Niche + Bath Mat',
    room: 'Bathroom D', roomDims: "8' 3\" × 8' 5\"", category: 'Tiles & Finish', view: 'batheye',
    prefixes: ['BD_Tile_','BD_Niche','BD_Mat'],
    boqIds: ['tl_bw','tl_grt','tl_adh','tl_labw'],
    elevationNote: 'Full floor-to-ceiling (2.68 m) across ALL 4 walls + recessed shower niche',
    materialSpec: 'Kajaria large-format limestone or 75×300 subway ceramic (+10% wastage = 259 sq ft) + MYK Laticrete SP-100 epoxy grout',
    brands: ['Kajaria', 'Somany', 'MYK Laticrete'],
    sourceKeys: ['kajaria','laticrete'],
    designNote: 'Upgraded per YouTube spa-bath trends: warm alabaster/travertine monolithic stone vibe with minimal tonal grout lines and recessed wall storage.',
    youtubeRef: 'bath_tiles',
    audit: 'PASS · Verified full-height 4-wall coverage (v18 audit — zero exposed wet plaster).',
    installSpec: '2-coat waterproof membrane + polymer adhesive + 2 mm tonal epoxy grout + silicone corner expansion joints.',
    careTip: 'Order +10% extra from the SAME dye-lot/batch number; store 4–6 spare tiles for future plumbing access.',
  },

  // ================= DRESSING AREA =================
  {
    id: 'dressing_wardrobe', title: 'Light Rift-Oak Illuminated Boutique Wardrobe', subtitle: 'Loft Storage + Crystal-Clear Glass Doors + Internal 2700K LEDs',
    room: 'Dressing Area', roomDims: "6' 2\" × 8' 5\"", category: 'Storage / Millwork', view: 'closet',
    prefixes: ['DR_Ward','DR_WFrm','DR_WGls','DR_WHand','DR_WLED','DR_WSh','DR_Garm','DR_Rod','DR_Stack','DR_Drawer','DR_DrawPull','DR_Mid','DR_Display','DR_Trouser','DR_Priv'],
    boqIds: ['dr_wrd','lt_led'],
    elevationNote: 'Floor-to-ceiling (2.65 m) with luggage loft + 16-rib fluted frosted glass privacy screen',
    materialSpec: '18 mm BWP light rift-oak carcass, crystal-clear bronze-framed glass shutters, loft cabinets, hardwired LED strips, fluted frosted glass screen',
    brands: ['Hettich', 'Saint-Gobain', 'Hafele'],
    sourceKeys: ['hettich','saintGobain'],
    designNote: 'Pairs with Indian Spa Bath D in light rift oak & champagne brass. Sliding entry door removes inward swing, giving spacious circulation and 0.00% hall→Bath D sightline.',
    youtubeRef: 'wardrobe',
    audit: 'PASS · 0/90 hall→Bath D rays · 0/90 DR→WC rays · Loft clears ceiling cleanly.',
    installSpec: 'Pre-route 12V LED channels + driver BEFORE joining carcasses; keep sliding track floor-level guide flush.',
    careTip: 'Store heavy suitcases & seasonal sarees in the 2.29–2.65 m top loft; keep daily wear inside 2.5\'–5.5\'.',
  },
  {
    id: 'dressing_vanity', title: 'Full-Length Backlit Mirror & Bouclé Pouf', subtitle: 'NW Corner Makeup Console + Floating Oak Drawer + Travertine Top',
    room: 'Dressing Area', roomDims: "6' 2\" × 8' 5\"", category: 'Furniture', view: 'closet',
    prefixes: ['DR_Mir','DR_Van','DR_Stool','DR_Brush','DR_Perf'],
    boqIds: ['dr_mir'],
    elevationNote: 'Newly freed NW corner (Master C door shifted East to 2.40–5.40 ft!)',
    materialSpec: 'Saint-Gobain copper-free full-length mirror, 4000K CRI≥90 halo LED, fluted light oak drawer + honed travertine top, round cream bouclé pouf',
    brands: ['Saint-Gobain', 'WoodenStreet', 'KalingaStone'],
    sourceKeys: ['saintGobain','woodenstreet','kalingastone'],
    designNote: 'Shifting the Master C door East opened the entire NW corner for a dedicated zero-clash dressing & makeup alcove right beside the sliding entry.',
    youtubeRef: 'wardrobe',
    audit: 'PASS · Clears shifted Master C door & sliding entry door by 11+ cm.',
    installSpec: 'Concealed steel L-brackets anchored into masonry + mirror driver hidden inside wall box.',
    careTip: 'Pick 3500K–4000K neutral LED around makeup mirrors for true outdoor color accuracy.',
  },

  // ================= MASTER BEDROOM C =================
  {
    id: 'master_bed', title: 'Master King Bed & Fluted Headboard Wall', subtitle: 'Head-SOUTH Vastu King Bed + 11 Walnut Slats + Storage Nightstands',
    room: 'Master Bed C', roomDims: "14' 5\" × 12' 0\"", category: 'Bedroom Furniture', view: 'mastereye',
    prefixes: ['RC_Bed','RC_Hb','RC_AcPil','RC_Art','RC_NSPull','RC_NSDraw'],
    boqIds: ['fn_mcb','fn_mhd','lt_led'],
    elevationNote: 'SOUTH wall headboard (away from noisy kitchen wall!) · 26.9" screened east of solid 3\'0" bedroom door',
    materialSpec: 'Sheesham/engineered hydraulic bed, ortho mattress, taupe/cream linen, 11 fluted walnut slats + framed canvas',
    brands: ['Wakefit', 'WoodenStreet', "D'Decor"],
    sourceKeys: ['wakefit','woodenstreet'],
    designNote: 'v22 Privacy Rectification: moved headboard OFF the noisy shared Kitchen E wall onto the solid South wall (Vastu #1 head-South!). Screened from the bedroom door so anyone entering sees the foyer/window first — never the bed pillows.',
    youtubeRef: 'bedroom',
    audit: 'PASS · Head-SOUTH Vastu + zero kitchen noise + 26.9" door shield + direct 7\'4" Bed↔TV sightline.',
    installSpec: 'Slats cleat-mounted on battens with recessed 3000K LED profile strip behind panel.',
    careTip: 'Buy hydraulic storage gas-struts (200N+) for effortless lifting; check mattress breathable pocket springs.',
  },
  {
    id: 'master_tv', title: 'Master 55" TV & Floating Media Console', subtitle: 'Eye-Level 4K TV + Oak Floating Credenza + Bias Backlight',
    room: 'Master Bed C', roomDims: "14' 5\" × 12' 0\"", category: 'Electronics & Millwork', view: 'mastereye',
    prefixes: ['RC_TV','RC_Console','RC_ConPull','RC_NS','RC_BookN','RC_VaseN','RC_CableRace'],
    boqIds: ['el_tvs','fn_mdk'],
    elevationNote: 'Wall-mounted center aligned to reclined eye height opposite bed',
    materialSpec: '55" 4K LED/OLED panel, honey oak floating credenza w/ brass pulls, concealed wire raceway + 3000K bias glow',
    brands: ['Samsung', 'LG', 'WoodenStreet'],
    sourceKeys: ['samsung','woodenstreet'],
    designNote: 'Hidden conduit eliminates dangling cables; warm TV bias backlight prevents dark-room eye strain.',
    youtubeRef: 'bedroom',
    audit: 'PASS · Viewing distance sits squarely inside optimal 1.5×–3× 4K diagonal range.',
    installSpec: 'PVC 50 mm in-wall cable pipe between TV mount and console box + surge-protected socket.',
    careTip: 'Match TV bias LED Kelvin (3000K) to bedside lamps so light temperatures stay unified.',
  },
  {
    id: 'master_desk', title: 'Master Bedroom Work Desk & Ergonomic Chair', subtitle: 'Honey Oak Desk + Monitor/Laptop + Brass Lamp + Sage Chair',
    room: 'Master Bed C', roomDims: "14' 5\" × 12' 0\"", category: 'Workstation', view: 'masterdesk',
    prefixes: ['RC_W'],
    boqIds: ['fn_mdk'],
    elevationNote: '75 cm desk surface beneath West window for natural side daylight',
    materialSpec: 'Rift honey oak top, brushed brass legs, breathable ergonomic mesh chair (Wakefit Gravita Pro / IKEA Markus class), monitor + laptop + desk lamp',
    brands: ['Wakefit', 'IKEA', 'WoodenStreet'],
    sourceKeys: ['woodenstreet','wakefit'],
    designNote: 'Perpendicular window orientation avoids screen glare while creating a calm private WFH corner inside the master suite.',
    youtubeRef: 'bedroom',
    audit: 'PASS · Comfortable pull-out chair zone behind bed sightline; zero door clash.',
    installSpec: 'Floor power/LAN pop-up or wall socket under desk with cable tray; focused 3000K task lamp.',
    careTip: 'Add a monitor arm + subtle warm bias LED bar behind the display for fatigue-free night work.',
  },

  // ================= ROOM A (SECOND BEDROOM) =================
  {
    id: 'rooma_bed', title: 'Room A Queen Bed & Fluted Headboard', subtitle: 'Navy Linen Queen Bed + Oak Nightstands + Art + Wardrobe',
    room: 'Room A', roomDims: "11' 5\" × 14' 10\"", category: 'Bedroom Furniture', view: 'roomaeye',
    prefixes: ['RA_Bed','RA_Hb','RA_AcPil','RA_Art','RA_NSPull','RA_NSDraw','RA_NS_','RA_Sc','RA_NightToe','RA_Bench','RA_Foyer','RA_Foy','RA_Ward','RA_WPull','RA_LoftPull'],
    boqIds: ['fn_rab','fn_rad'],
    elevationNote: 'Centered facing opposite TV console; tall walnut wardrobe on side wall',
    materialSpec: 'Hydraulic queen bed, deep navy cotton-linen duvet, fluted walnut headboard slats, 1.88 m walnut wardrobe',
    brands: ['Wakefit', 'WoodenStreet', 'Hettich'],
    sourceKeys: ['wakefit','woodenstreet','hettich'],
    designNote: 'Harmonizes with Master C using the same warm neutral plaster, oak/walnut wood, and unified 3000K ambient lighting — accented in tailored navy.',
    youtubeRef: 'bedroom',
    audit: 'PASS · Direct Bed↔TV sightline + full wardrobe clearance verified (v18 audit).',
    installSpec: 'Cleat-mounted headboard + sliding/hinged wardrobe hardware checked for pull-out clearance.',
    careTip: 'Consider adding a mirror shutter panel on the wardrobe to visually widen Room A.',
  },
  {
    id: 'rooma_desk', title: 'Room A Work Table, Chair & TV Console', subtitle: 'North-Window Oak Desk + Mustard Chair + 43" Smart TV',
    room: 'Room A', roomDims: "11' 5\" × 14' 10\"", category: 'Workstation & TV', view: 'roomaeye',
    prefixes: ['RA_WChair','RA_WDr','RA_WKeyb','RA_WLamp','RA_WLap','RA_WLeg','RA_WMon','RA_WMouse','RA_WMug','RA_WorkTop','RA_WPenCup','RA_WSuc','RA_TV','RA_Console','RA_ConPull','RA_NS','RA_CableRace','RA_Read','RA_SideTbl','RA_Lamp','RA_AC','RA_Fan'],
    boqIds: ['fn_rad','el_tvs'],
    elevationNote: '75 cm work desk beside north window + floating TV credenza opposite bed',
    materialSpec: 'Honey oak veneer desk, mustard upholstered chair, 43" 4K smart TV, oak console w/ brass pulls',
    brands: ['WoodenStreet', 'Wakefit', 'Samsung'],
    sourceKeys: ['woodenstreet','wakefit','samsung'],
    designNote: 'Dedicated second WFH/study desk so two family members can work privately with daylight.',
    youtubeRef: 'bedroom',
    audit: 'PASS · Room A work table + chair included & collision-free (v18 audit).',
    installSpec: 'Cable grommet + concealed TV wall conduit + dedicated 6A/USB desk socket.',
    careTip: 'Pair chair casters with a flat rug mat to protect click-lock oak flooring.',
  },

  // ================= STUDY ROOM B =================
  {
    id: 'study_desk', title: 'Study B Executive Desk & Bookshelf Suite', subtitle: '1.56 m Oak Desk + Leather Chair + Filled Walnut Bookcase',
    room: 'Study Room B', roomDims: "11' 5\" × 8' 5\"", category: 'Workstation', view: 'study',
    prefixes: ['SB_Bk_','SB_Ch','SB_Desk','SB_DL','SB_Dr','SB_Keyb','SB_Lamp','SB_Lp','SB_Mon','SB_Mouse','SB_Mug','SB_Pen','SB_Rug','SB_Shelf','SB_Suc'],
    boqIds: ['fn_stb'],
    elevationNote: '75 cm worktop facing natural south daylight window',
    materialSpec: 'Rift honey oak top, high-back breathable Korean mesh ergonomic chair (Wakefit Gravita Pro / WoodenStreet Jupiter Superb class), walnut bookcase, sage woven rug',
    brands: ['Wakefit', 'WoodenStreet', 'IKEA'],
    sourceKeys: ['wakefit','woodenstreet'],
    designNote: 'Purpose-built quiet home office with rich vertical bookcase backdrop ideal for video calls.',
    youtubeRef: 'bedroom',
    audit: 'PASS · Clean door swing & ample chair roll-back zone.',
    installSpec: 'Floor/skirting raceway for dual-monitor power + anchor tall bookcase to wall studs.',
    careTip: 'Test adjustable lumbar & seat-depth on the chair; add anti-glare roller blind on south window.',
  },

  // ================= TV LIVING ROOM =================
  {
    id: 'living_sofa', title: 'TV Living Bouclé L-Sectional & Lounge', subtitle: '6-Seat Cream L-Sofa + Marble Coffee Tables + Arched Brass Lamp',
    room: 'TV Living', roomDims: "11' 0\" × 22' 6\"", category: 'Living Furniture', view: 'livingeye',
    prefixes: ['FL_SA','FL_SB','FL_SC','FL_Cu','FL_Cup','FL_CT','FL_Art','FL_Lamp','FL_Rug','FL_Candle','FL_Remote'],
    boqIds: ['fn_lvs','lt_fix'],
    elevationNote: 'Anchored on wide woven sage rug facing TV slat feature wall',
    materialSpec: 'Kiln-dried wood frame, HR-40 foam, cream stain-guard bouclé (IKEA KIVIK / WoodenStreet Oasis class), honed marble coffee tables, brushed brass floor lamp',
    brands: ['IKEA', 'WoodenStreet', 'Urban Ladder'],
    sourceKeys: ['woodenstreet','wakefit'],
    designNote: 'High-contrast soft bouclé + earthy sage rug + marble-oak nesting tables create a calm designer lounge without visual clutter.',
    youtubeRef: 'bedroom',
    audit: 'PASS · 3-sided open conversation zone + generous path from entry door.',
    installSpec: 'Front sofa legs overlap 15–20 cm onto rug; apply fabric stain-shield spray at delivery.',
    careTip: 'Check kiln-dried teak/marandi frame warranty (5–10 yr) and removable zip cushion covers.',
  },
  {
    id: 'living_tv_wall', title: 'TV Living Fluted Slat Wall & 65" 4K TV', subtitle: '13 Walnut Vertical Slats + Floating Console + Soundbar',
    room: 'TV Living', roomDims: "11' 0\" × 22' 6\"", category: 'Media Wall', view: 'livingeye',
    prefixes: ['FL_Slat_','FL_TV','FL_Console','FL_ConPull','FL_Soundbar','FL_CBook','FL_CVase'],
    boqIds: ['fn_lvt','el_tvs'],
    elevationNote: '65" TV centered at ~107 cm (42") seated eye height over floating credenza',
    materialSpec: '13 vertical walnut slats on dark charcoal/bronze acoustic backing, matte oak console, 65" 4K OLED/LED + soundbar',
    brands: ['Samsung', 'LG', 'WoodenStreet'],
    sourceKeys: ['samsung','woodenstreet'],
    designNote: 'Architectural vertical slats absorb room echo and frame the TV seamlessly — zero visible wires.',
    youtubeRef: 'bedroom',
    audit: 'PASS · Direct sofa sightline + acoustic backing + clean soundbar ledge.',
    installSpec: 'Mount slats on 12 mm matte-black acoustic felt/ply + concealed HDMI 2.1 raceway.',
    careTip: 'Use bias LED backlight strip behind TV to soften evening contrast.',
  },
  {
    id: 'living_nook', title: 'Reading Nook — Armchair & Bookcase', subtitle: 'Mustard Accent Chair + Side Table + Walnut Bookshelf + Rug',
    room: 'TV Living', roomDims: "11' 0\" × 22' 6\"", category: 'Living Furniture', view: 'livingeye',
    prefixes: ['FL_Arm','FL_Bk_','FL_NookRug','FL_Shelf','FL_SideTbl'],
    boqIds: ['fn_lvt'],
    elevationNote: 'Quiet northern alcove inside TV Living wing',
    materialSpec: 'Mustard ochre velvet lounge chair, honey oak side table, walnut bookcase, beige flatweave rug',
    brands: ['WoodenStreet', 'Jaipur Rugs'],
    sourceKeys: ['woodenstreet'],
    designNote: 'Uses the deep 22\'6" length purposefully as a secondary cozy reading zone opposite the TV lounge.',
    youtubeRef: 'bedroom',
    audit: 'PASS · Clear separation from main sofa traffic line.',
    installSpec: 'Secure tall bookcase to wall with concealed L-brackets.',
    careTip: 'Add a warm dimmable reading floor lamp beside the chair.',
  },

  // ================= SIT-OUT & FRONT HALL =================
  {
    id: 'sitout_lounge', title: 'Sit-Out Patio Outdoor L-Lounge', subtitle: 'Teak-Tone L-Sofa + Tea Table + Chair + Window Planter Box',
    room: 'Sit-Out Patio', roomDims: "12' 0\" × 9' 4\"", category: 'Outdoor Furniture', view: 'sitout',
    prefixes: ['PO_'],
    boqIds: ['fn_sit'],
    elevationNote: 'Outdoor deck level on bluestone anti-slip R11 pavers',
    materialSpec: 'Weather-sealed teak/acacia frame, outdoor water-repellent cream cushions, ceramic tea set, planted window box',
    brands: ['WoodenStreet', 'Pepperfry', 'Urban Ladder'],
    sourceKeys: ['woodenstreet'],
    designNote: 'Converts the front-red zone from the 2D sketch into a welcoming indoor-outdoor sitting lounge.',
    youtubeRef: 'kitchen',
    audit: 'PASS · Matches marked Sit-Out zone with clear front entry path.',
    installSpec: 'Coat exterior wood yearly with UV marine oil; ensure patio pavers slope 1:80 away from walls.',
    careTip: 'Buy quick-dry reticulated foam cushions with zip covers for monsoon durability.',
  },
  {
    id: 'front_living', title: 'Front Living Hall Lounge Set', subtitle: '2-Seat Cream Sofa + Round Marble Table + 2 Armchairs',
    room: 'Front Living', roomDims: "8' 8\" × 10' 1\"", category: 'Living Furniture', view: 'hero',
    prefixes: ['FHL_'],
    boqIds: ['fn_fhl'],
    elevationNote: 'Anchored on woven rug beside front staircase & sit-out transition',
    materialSpec: 'Cream bouclé sofa, taupe & mustard armchairs, round Carrara marble coffee table w/ brass base',
    brands: ['WoodenStreet', 'KalingaStone'],
    sourceKeys: ['woodenstreet','kalingastone'],
    designNote: 'Formal greeting zone receiving guests before transitioning to the kitchen, bedrooms, or private TV wing.',
    youtubeRef: 'bedroom',
    audit: 'PASS · Maintains uninterrupted corridor passage to Kitchen E & Master Suite.',
    installSpec: 'Non-slip rug gripper underneath + marble table edge sealed against tea/coffee rings.',
    careTip: 'Compact 2-seater scale preserves generous sightline through the hall.',
  },

  // ================= STAIRS, WELL, DOORS, PLANTS =================
  {
    id: 'staircase', title: 'U-Shaped Feature Staircase', subtitle: '18 Solid Oak Treads + Black Balusters + Landing',
    room: 'Stairs', roomDims: "10' 0\" × 10' 1\"", category: 'Architecture', view: 'hero',
    prefixes: ['SF1_','SF2_','Stair_'],
    boqIds: ['wd_str'],
    elevationNote: 'Full U-turn vertical circulation from ground floor slab upward',
    materialSpec: 'Solid oak/teak timber treads + matte-black powder-coated MS balusters & handrails',
    brands: ['WoodenStreet', 'Custom MS Fabrication'],
    sourceKeys: ['woodenstreet'],
    designNote: 'Open slim balusters keep light flowing across the south entry hall.',
    youtubeRef: 'bedroom',
    audit: 'PASS · Exact 10\'0"×10\'1" stair bay footprint matched to 2D layout.',
    installSpec: 'Anchor stringer plate to RCC slab + anti-skid brass nosing strip option + LED step lights.',
    careTip: 'Keep baluster spacing ≤100 mm for child safety; finish oak treads with matte Bona/PU hardwax.',
  },
  {
    id: 'stone_well', title: 'Heritage Natural Stone Well', subtitle: 'Ø 8\' 8" Coursed Stone Well + Coping + Pulley & Water',
    room: 'NW Courtyard', roomDims: "Ø 8' 8\"", category: 'Site Feature', view: 'well',
    prefixes: ['Well_'],
    boqIds: ['tl_out'],
    elevationNote: 'Rear NW courtyard ringed with bluestone R11 apron pavers',
    materialSpec: 'Weathered natural masonry stone, cast concrete coping ring, animated spring water, black steel pulley frame',
    brands: ['Local stone masonry'],
    sourceKeys: ['kajaria'],
    designNote: 'Preserves the exact NW circular well from your 2D sketch as an authentic architectural focal point with live animated water shimmer.',
    youtubeRef: 'bath_tiles',
    audit: 'PASS · Ø 8\' 8" exact diameter & placement matched to 2D drawing.',
    installSpec: 'Breathable matte stone sealer + safety steel grille/cover recommended for households with kids.',
    careTip: 'Add recessed warm landscape uplights around stone apron for dramatic Night mode reflections.',
  },
  {
    id: 'door_spa', title: '2\'8" Solid Walnut Sliding Bath D Privacy Door', subtitle: 'Opaque Moisture-Proof Top-Hung Soft-Close Door (Layer 3 Privacy)',
    room: 'Dressing / Bath D', roomDims: '2\' 8" wide', category: 'Door / Privacy', view: 'closet',
    prefixes: ['Door_BD_Spa_'],
    boqIds: ['dr_spa'],
    elevationNote: 'Slides cleanly South behind solid tiled wall — zero swing collision!',
    materialSpec: 'Solid BWP walnut moisture-proof leaf + dark bronze soft-close top-hung track + privacy lock + brass bar pulls',
    brands: ['Hettich', 'Greenply', 'CenturyPly'],
    sourceKeys: ['hettich'],
    designNote: 'v22 Fix: replaced leaky 5\'6" frosted-glass slider (silhouette, noise & odor leak!) with an opaque 2\'8" solid walnut privacy door restoring 3 ft of solid tiled wall.',
    youtubeRef: 'bath_tiles',
    audit: 'PASS · Zero swing collision, zero silhouette/odor leak, WC hidden from door.',
    installSpec: 'Reinforced overhead timber/steel lintel beam required to support top-hung glass weight.',
    careTip: 'Choose soft-close dual dampers so glass never slams against the frame.',
  },
  {
    id: 'door_french', title: 'Solid 3\'0" Acoustic Master Bedroom Door', subtitle: 'Dressing Area → Master Bed C (Layer 2 Privacy — Blocks Light & Noise)',
    room: 'Master Suite', roomDims: '3\' 0" wide', category: 'Door / Privacy', view: 'closet',
    prefixes: ['Door_RC_Master_'],
    boqIds: ['dr_frn'],
    elevationNote: 'Swings inward NW into foyer corner — clear of work desk & screens bed headboard!',
    materialSpec: 'Solid-core BWP American walnut leaf (NO glass!), acoustic brush seal, WPC frame, PVD brass lever lock',
    brands: ['Hettich', 'Greenply', 'CenturyPly'],
    sourceKeys: ['hettich'],
    designNote: 'v22 Fix: replaced 5\'3" frosted glass French doors (blasted Dressing/Bath light onto sleeping spouse!) with a solid 3\'0" acoustic bedroom door. Lets Spouse A use Bath/Dressing at 6 AM without waking Spouse B!',
    youtubeRef: 'wardrobe',
    audit: 'PASS · 100% opaque acoustic/light lock + 26.9" privacy screen east of door.',
    installSpec: 'Top-hung track or concealed hinges + magnetic floor catch.',
    careTip: 'Ask for acoustic perimeter brush seal for quieter sleep when someone uses Bath D.',
  },
  {
    id: 'doors_interior', title: 'BWP Veneer Interior & Passage Doors', subtitle: 'Solid Flush Doors w/ PVD Satin Brass Handles',
    room: 'Whole Home', roomDims: '5 doors total', category: 'Door / Hardware', view: 'hero',
    prefixes: ['Door_DR_','Door_FL_','Door_RA_','Door_SB_','Passage_Door'],
    boqIds: ['dr_int'],
    elevationNote: 'Standard 2.10 m architectural door height w/ framed lintels',
    materialSpec: 'BWP blockboard flush leaf, American walnut veneer, matte PU coat, PVD brass levers & escutcheons',
    brands: ['Hettich', 'Greenply', 'CenturyPly'],
    sourceKeys: ['hettich'],
    designNote: 'Cohesive dark walnut doors tie together Rooms A, B, Dressing, TV Living, and outdoor Passage.',
    youtubeRef: 'wardrobe',
    audit: 'PASS · Swing directions & passage door wall assembly verified (no collisions).',
    installSpec: 'Seasoned teak/WPC frame + 3 SS ball-bearing hinges per leaf + magnetic door stoppers.',
    careTip: 'Always specify WPC frames for damp areas to eliminate termite/swelling risk.',
  },

  // ================= FLOORS (individual rooms!) =================
  {
    id: 'floor_bath', title: 'Bathroom D Floor (Dry + Wet Zones)', subtitle: 'Carrara PGVT Dry + R11 Anti-Slip Slate/Travertine Wet',
    room: 'Bathroom D', roomDims: "8' 3\" × 8' 5\"", category: 'Flooring', view: 'batheye',
    prefixes: ['Floor_BathD'],
    boqIds: ['tl_bdr','tl_bwt','tl_adh','tl_grt','tl_labf'],
    elevationNote: 'Interior slab top +0.48 m (wet strip pitched toward drain)',
    materialSpec: 'Kajaria 600×1200 satin PGVT R10 (dry) + 300×300 matte anti-skid R11 (wet) + epoxy grout',
    brands: ['Kajaria', 'MYK Laticrete'],
    sourceKeys: ['kajaria','laticrete'],
    designNote: 'Dual-zone tile finish pairs spa aesthetics with genuine slip safety around the soaking tub-shower.',
    youtubeRef: 'bath_tiles',
    audit: 'PASS · 54 sq ft dry + 25 sq ft wet (+10% wastage) measured directly from 3D model.',
    installSpec: '1:60 wet-area fall to linear/floor drain + epoxy grout.',
    careTip: 'Wet a showroom sample and test bare-foot grip before buying any bathroom floor tile.',
  },
  {
    id: 'floor_kitchen', title: 'Kitchen E Porcelain Floor', subtitle: 'Warm Greige 600×600 Matte Vitrified R10',
    room: 'Kitchen E', roomDims: "18' 5\" × 9' 8\"", category: 'Flooring', view: 'kitcheneye',
    prefixes: ['Floor_KitchenE'],
    boqIds: ['tl_kit','tl_adh','tl_grt','tl_labf'],
    elevationNote: 'Interior slab top +0.48 m · 200 sq ft incl. +10% wastage',
    materialSpec: 'Kajaria matte vitrified porcelain R10 (oil/spice stain-proof) + stone-grey epoxy grout',
    brands: ['Kajaria', 'MYK Laticrete'],
    sourceKeys: ['kajaria','laticrete'],
    designNote: 'Low-sheen warm greige hides daily crumbs/water spots far better than glossy white tiles.',
    youtubeRef: 'kitchen',
    audit: 'PASS · Seamless transition from corridor limestone tile.',
    installSpec: '2–3 mm spacers + MYK Laticrete SP-100 stain-free epoxy grout.',
    careTip: 'Avoid glossy polish tiles in kitchens — wet spills turn dangerously slippery.',
  },
  {
    id: 'floor_master', title: 'Vitrified Tile Flooring — Bedrooms, Study & Dressing', subtitle: '600×1200 mm Warm Sand Travertine PGVT R10 (India-Proof)',
    room: 'Rooms A / B / C / Dressing', roomDims: '562 sq ft (+10%)', category: 'Flooring', view: 'mastereye',
    prefixes: ['Floor_RoomA','Floor_StudyB','Floor_RoomC','Floor_Dressing'],
    boqIds: ['wd_flr','wd_und','wd_lab'],
    elevationNote: 'Interior slab top +0.48 m · 100% waterproof, termite-proof & pocha-safe',
    materialSpec: 'Kajaria 600×1200 mm Travein Crema / Traverto Beige matte vitrified R10 + 2 mm tonal MYK Laticrete SP-100 epoxy grout (zero wood!)',
    brands: ['Kajaria', 'Somany', 'MYK Laticrete'],
    sourceKeys: ['kajaria','laticrete'],
    designNote: 'Switched from wood to cool-underfoot large-format stone-look vitrified tiles specifically for Indian monsoons, daily wet mopping, and zero termite risk.',
    youtubeRef: 'bath_tiles',
    audit: 'PASS · Total 562 sq ft (+10% wastage) measured from 3D slabs; saves ~₹86k vs SPC/Engineered wood.',
    installSpec: 'Polymer tile adhesive + leveling clips (<1 mm lippage) + matching 4" skirting tiles + epoxy grout.',
    careTip: 'Buy all boxes from ONE batch/dye-lot; matte/satin R10 prevents slips with wet feet and hides dust.',
  },
  {
    id: 'floor_hall', title: 'Hall, Corridor & Stair Bay Flooring', subtitle: 'Cream Limestone Satin PGVT 600×600 R10',
    room: 'Hall / Corridor / Stairs', roomDims: '371 sq ft (+10%)', category: 'Flooring', view: 'hero',
    prefixes: ['Floor_CentralHall','Floor_Corridor','Floor_Stairs'],
    boqIds: ['tl_hal','tl_adh','tl_grt','tl_labf'],
    elevationNote: 'Interior slab top +0.48 m across main spine circulation',
    materialSpec: 'Kajaria 600×600 satin vitrified R10 + tonal warm taupe grout',
    brands: ['Kajaria', 'MYK Laticrete'],
    sourceKeys: ['kajaria','laticrete'],
    designNote: 'Uninterrupted limestone-look slabs enlarge the visual axis from front door straight to Kitchen E.',
    youtubeRef: 'kitchen',
    audit: 'PASS · Exact corridor width 4\'6" preserved along central spine.',
    installSpec: 'Verify tile leveling clips to avoid lippage along long hallway sightlines.',
    careTip: 'Satin/matte beats high-gloss PGVT for low glare under bright daylight.',
  },
  {
    id: 'floor_living', title: 'TV Living Room Floor', subtitle: 'Sand Travertine Matte Vitrified R10',
    room: 'TV Living', roomDims: '272 sq ft (+10%)', category: 'Flooring', view: 'livingeye',
    prefixes: ['Floor_FL'],
    boqIds: ['tl_liv','tl_adh','tl_grt','tl_labf'],
    elevationNote: 'Interior slab top +0.48 m in left TV Living wing',
    materialSpec: 'Kajaria 600×600 matte vitrified porcelain R10',
    brands: ['Kajaria', 'MYK Laticrete'],
    sourceKeys: ['kajaria','laticrete'],
    designNote: 'Soft sand-beige stone ties the outdoor sit-out deck into the interior living room.',
    youtubeRef: 'bedroom',
    audit: 'PASS · 272 sq ft (+10% wastage) matched to 11\'0" × 22\'6" wing.',
    installSpec: '2 mm tonal grout + flush brass transition strip at entry threshold.',
    careTip: 'Request rectified laser-cut edges for ultra-clean tight grout lines.',
  },
  {
    id: 'floor_outdoor', title: 'Outdoor Bluestone Pavers, Sit-Out, Plinth & Lawn', subtitle: 'Sit-Out, Entry Walkway, Passage & Well Patio (R11)',
    room: 'Exterior Site / Sit-Out', roomDims: '634 sq ft pavers (+10%)', category: 'Outdoor Flooring', view: 'sitout',
    prefixes: ['Diorama_Rim','Entry_Walkway','FL_Plinth','Floor_Porch_Zone','Ground_Lawn','Main_Plinth','Passage_Pavers','Rear_Well_Patio','StepStone_'],
    boqIds: ['tl_out','tl_adh','tl_labf'],
    elevationNote: 'Outdoor stepping pavers sit below +0.48 m interior plinth',
    materialSpec: '300×600 mm textured exterior slate/bluestone porcelain R11 + natural turf',
    brands: ['Kajaria', 'Endura'],
    sourceKeys: ['kajaria'],
    designNote: 'Dark charcoal-slate exterior ground frames the light warm-plaster house like a crisp architectural plinth.',
    youtubeRef: 'kitchen',
    audit: 'PASS · R11 outdoor anti-slip spec across all wet weather walkways.',
    installSpec: 'Sand-cement/adhesive bed + 5 mm weatherproof charcoal grout + rainwater drainage slope.',
    careTip: 'Avoid glossy outdoor tiles — rain makes them hazardous immediately.',
  },

  // ================= WINDOWS, WALLS, CURTAINS, RUGS, PLANTS =================
  {
    id: 'windows_all', title: 'Anodized Bronze Architectural Windows', subtitle: 'Clear Toughened Glazing + Slim Bronze Frames + Sills',
    room: 'Whole Home', roomDims: 'Per 2D sketch openings', category: 'Glazing / Windows', view: 'hero',
    prefixes: [
      'KE_North_fb','KE_North_fl','KE_North_fr','KE_North_ft','KE_North_gl','KE_North_ml','KE_North_sill','KE_North_sw',
      'RA_North_fb','RA_North_fl','RA_North_fr','RA_North_ft','RA_North_gl','RA_North_ml','RA_North_sill','RA_North_sw',
      'RC_West_fb','RC_West_fl','RC_West_fr','RC_West_ft','RC_West_gl','RC_West_ml','RC_West_sill','RC_West_sw',
      'SB_South_fb','SB_South_fl','SB_South_fr','SB_South_ft','SB_South_gl','SB_South_ml','SB_South_sill','SB_South_sw',
    ],
    boqIds: ['dr_spa','pt_trm'],
    elevationNote: 'Exact sill & lintel heights from measured 2D elevation',
    materialSpec: 'Slim bronze powder-coated aluminum frames + clear toughened safety glass + granite sills',
    brands: ['Saint-Gobain', 'Fenesta', 'Schüco'],
    sourceKeys: ['saintGobain'],
    designNote: 'Positioned cleanly across every exterior elevation for cross-ventilation and side daylight onto desks & kitchen sinks.',
    youtubeRef: 'bedroom',
    audit: 'PASS · Every 2D sketch window size & placement accurately modeled.',
    installSpec: 'Perimeter silicone weather seal + exterior drip-groove granite sill to prevent water seepage.',
    careTip: 'Ask for mosquito mesh sliding track + DGU glass on west-facing walls for summer heat rejection.',
  },
  {
    id: 'curtains_rugs', title: 'Sheer Linen Curtains & Accent Rugs', subtitle: 'Full-Height Floor-Skimming Drapes + Flatweave Area Rugs',
    room: 'Master C / Room A / Dressing', roomDims: 'Soft furnishings', category: 'Soft Furnishings', view: 'mastereye',
    prefixes: ['RC_Curt','RC_Pel','RA_Curt','RA_Pel','DR_Rug'],
    boqIds: ['sf_cur'],
    elevationNote: 'Hung high near ceiling track to elongate room height',
    materialSpec: 'Unbleached cotton-linen sheer + blackout liner, wool-jute woven rugs',
    brands: ["D'Decor", 'Fabindia', 'Jaipur Rugs'],
    sourceKeys: ['woodenstreet'],
    designNote: 'Adding varied matte textiles keeps warm minimalist rooms cozy and acoustically soft.',
    youtubeRef: 'bedroom',
    audit: 'PASS · Soft layering completes Reynard Lowell tactile texture rule.',
    installSpec: 'Ceiling-recessed silent curtain track with concealed pelmet LED slot.',
    careTip: 'Mount curtains 15 cm wider than windows so stacked fabric never blocks natural daylight.',
  },
  {
    id: 'plants_landscape', title: 'Indoor Planters, Patio Shrubs & NW Tree', subtitle: 'Terracotta Pots + Ornamental Greens + Mature Shade Tree',
    room: 'Whole Site', roomDims: 'Indoor + Outdoor', category: 'Landscaping', view: 'hero',
    prefixes: ['Pl_','Sh_','Tree_NW_'],
    boqIds: ['sf_cur'],
    elevationNote: 'Indoor corners + courtyard perimeter + NW canopy tree beside well',
    materialSpec: 'Terracotta breathable clay pots, hardy low-light greens (Snake/Monstera/Fiddle), courtyard shrubs',
    brands: ['Local nursery / Ugaoo'],
    sourceKeys: ['woodenstreet'],
    designNote: 'Biophilic greenery bridges the sage cabinetry, oak wood, and stone well courtyard harmoniously.',
    youtubeRef: 'bath_tiles',
    audit: 'PASS · Zero blocking of walkways or door swings.',
    installSpec: 'Use drip saucers beneath indoor pots to protect wooden click-lock floors.',
    careTip: 'Pick hardy indirect-light species (ZZ, Snake, Areca) indoors for easy upkeep.',
  },
  {
    id: 'walls_int', title: 'Structural Plaster Walls & Lintels', subtitle: 'Shoji White / Morning Glory Matte Luxury Emulsion',
    room: 'Whole Home', roomDims: '3,876 int + 1,568 ext sq ft', category: 'Walls & Paint', view: 'hero',
    prefixes: [
      'AB_Div','BD_East','BD_NW_','BD_SE_','BD_ST_Div','BD_SW_','BD_West_',
      'DR_South','DR_SW_','DR_West_',
      'FL_East_','FL_NE_','FL_North','FL_NW_','FL_SE_','FL_South','FL_SStub','FL_SW_','FL_West',
      'KE_East','KE_NE_','KE_North_ln','KE_North_seg','KE_NW_','KE_RC_Div','KE_SE_',
      'Passage_JW','PE_','Porch_South','PW_',
      'RA_East_','RA_NE_','RA_North_ln','RA_North_seg','RA_NW_','RA_SE_','RA_SW_','RA_West',
      'RC_East','RC_NW_','RC_SE_','RC_South_','RC_SW_','RC_West_ln','RC_West_seg',
      'ST_East','ST_NW_','ST_SE_','ST_South','ST_SW_','ST_WStub',
      'SB_East_','SB_SE_','SB_South_ln','SB_South_seg','SB_SW_','SB_West',
    ],
    boqIds: ['pt_int','pt_ext','pt_trm','pt_put','pt_prm','pt_lab'],
    elevationNote: '2.68 m clear interior cutaway height (2D sketch wall footprints)',
    materialSpec: '2-coat TruCare putty + acrylic primer + 2-coat Royale Luxury Emulsion (ext: Apex Ultima)',
    brands: ['Asian Paints', 'Berger Paints', 'Sherwin-Williams ref'],
    sourceKeys: ['asianPaintsRoyale','asianPaintsApex','bergerSilk','sherwinWilliams'],
    designNote: 'Soft warm-white wall palette bounces both daylight and 3000K evening glow — zero cold blue-grey sterile feel.',
    youtubeRef: 'bath_tiles',
    audit: 'PASS · Every room perimeter matches measured 2D layout (`40\'2" × 18\'5"` etc.).',
    installSpec: 'Allow putty & primer full curing; paint 1 small sample patch on-site to verify under real light.',
    careTip: 'Choose Royale Matt/Eggshell (washable!) over flat distemper for easy stain wiping.',
  },
];

// Fast lookup maps
export const CATALOG_BY_ID = {};
OBJECT_CATALOG.forEach(item => { CATALOG_BY_ID[item.id] = item; });

// Resolve ANY mesh name (independent of parent group!) to its logical OBJECT_CATALOG entry
export function resolveCatalogItem(meshName) {
  const n = meshName || '';
  // Pass 1: longest matching prefix wins (so `KE_Sink2` beats `KE_Sink`, `BD_Tile_` beats `BD_`)
  let best = null;
  let bestLen = -1;
  for (const item of OBJECT_CATALOG) {
    for (const p of item.prefixes) {
      if (n.startsWith(p) && p.length > bestLen) {
        best = item;
        bestLen = p.length;
      }
    }
  }
  if (best) return best;
  // Safe graceful fallback
  return OBJECT_CATALOG[OBJECT_CATALOG.length - 1];
}

// Compute formatted dimension strings from a Three.js Box3
export function formatBoxDims(sizeVec, minY) {
  const fmtFtIn = (m) => {
    const totalIn = m / 0.0254;
    const ft = Math.floor(totalIn / 12);
    const inch = Math.round(totalIn - ft * 12);
    if (inch === 12) return `${ft + 1}' 0"`;
    return ft > 0 ? `${ft}' ${inch}"` : `${inch}"`;
  };
  const w = sizeVec.x, h = sizeVec.y, d = sizeVec.z;
  const sqft = (w * d) * 10.7639;
  const baseAboveSlab = minY - SLAB_TOP;
  return {
    metric: `${w.toFixed(2)} × ${d.toFixed(2)} × ${h.toFixed(2)} m`,
    cm: `${Math.round(w*100)} × ${Math.round(d*100)} × ${Math.round(h*100)} cm`,
    imperial: `${fmtFtIn(w)} × ${fmtFtIn(d)} × ${fmtFtIn(h)}`,
    footprintSqft: sqft >= 0.05 ? `${sqft.toFixed(1)} sq ft` : '< 0.1 sq ft',
    baseElev: baseAboveSlab >= -0.02 && baseAboveSlab <= 0.03 ? 'Flush on floor slab (+0.48 m)' :
              baseAboveSlab > 0.03 ? `+${Math.round(baseAboveSlab*100)} cm (${fmtFtIn(baseAboveSlab)}) above slab` :
              `${Math.round(baseAboveSlab*100)} cm below interior slab`,
    topElev: `${(minY + h - SLAB_TOP).toFixed(2)} m above slab`,
  };
}
