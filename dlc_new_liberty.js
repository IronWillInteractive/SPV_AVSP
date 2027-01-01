// Speedverse Light — Advance SP Edition
// External DLC Chunk Pack: New Liberty City (9x9 Handcrafted Core + Procedural Off-Grid)
// Powered by Bismuth Lite • Owner: Iron Will Interactive
(function (root) {
  'use strict';

  const WORLD_SEED = 0x4e4c4331; // "NLC1"
  const CHUNK_SIZE = 64000;        // world pixels per macro biome chunk
  const MAX_BOUND = 1200000;       // Motocross Madness green wireframe rim (near-infinite Off-Grid!)
  const WARN_BOUND = 1160000;      // warning haze/grid becomes visible approaching rim

  // Exact 9x9 Handcrafted Core Matrix (rows: cy = -4..+4 North->South, cols: cx = -4..+4 West->East)
  // DT = Downtown Hub (0,0), SL = Slums & Favelas, HB = Harbor & Suspension Bridge,
  // WL = Florida Wetlands & Canals, SU = Suburbs Bleed, CN = Nevada Desert & Canyons,
  // TN = Tundra & Mountain Pass, SF = Salt Flats, OG = Off-Grid Wilderness
  const GRID_9X9 = [
    ['OG', 'HB', 'HB', 'HB', 'HB', 'HB', 'HB', 'SU', 'OG'], // cy = -4 (North)
    ['TN', 'CN', 'SL', 'SL', 'SL', 'SL', 'SL', 'SU', 'SU'], // cy = -3
    ['TN', 'CN', 'SL', 'DT', 'DT', 'DT', 'SL', 'SU', 'SU'], // cy = -2
    ['CN', 'CN', 'SL', 'DT', 'DT', 'DT', 'SL', 'SU', 'SU'], // cy = -1
    ['CN', 'CN', 'SL', 'DT', 'DT', 'DT', 'SL', 'SU', 'SU'], // cy =  0 (Origin)
    ['CN', 'SL', 'SL', 'DT', 'DT', 'DT', 'SL', 'SU', 'SU'], // cy = +1
    ['SF', 'SL', 'SL', 'WL', 'WL', 'SU', 'SU', 'SU', 'SU'], // cy = +2
    ['SF', 'SF', 'WL', 'WL', 'WL', 'SU', 'SU', 'SU', 'SU'], // cy = +3 (South)
    ['OG', 'SF', 'SF', 'WL', 'OG', 'OG', 'SU', 'OG', 'OG'], // cy = +4
  ];

  const BIOMES = {
    DT: { id: 'DT', name: 'DOWNTOWN',  traffic: 1.00, stacks: 52, mapCol: 0x2563eb, ground: 0x262932, road: 0x1c202a, dark: 0.78, neon: true,  clouds: false, boats: false },
    SL: { id: 'SL', name: 'SLUMS',     traffic: 0.65, stacks: 26, mapCol: 0xb45309, ground: 0x3f362c, road: 0x2c2825, dark: 0.72, neon: false, clouds: false, boats: false },
    HB: { id: 'HB', name: 'HARBOR',    traffic: 0.55, stacks: 30, mapCol: 0x0284c7, ground: 0x12324d, road: 0x2a303c, dark: 0.80, neon: true,  clouds: false, boats: true  },
    WL: { id: 'WL', name: 'WETLANDS',  traffic: 0.50, stacks: 18, mapCol: 0x15803d, ground: 0x284b36, road: 0x333840, dark: 0.70, neon: false, clouds: false, boats: true  },
    SU: { id: 'SU', name: 'SUBURBS',   traffic: 0.60, stacks: 20, mapCol: 0x4d7c0f, ground: 0x3a5c32, road: 0x2d323e, dark: 0.65, neon: false, clouds: false, boats: false },
    CN: { id: 'CN', name: 'CANYONS',   traffic: 0.22, stacks: 28, mapCol: 0xc2410c, ground: 0xa3512f, road: 0x7a593b, dark: 0.62, neon: false, clouds: true,  boats: false },
    TN: { id: 'TN', name: 'TUNDRA',    traffic: 0.18, stacks: 24, mapCol: 0x93c5fd, ground: 0xb6c8d8, road: 0x5c6876, dark: 0.76, neon: false, clouds: true,  boats: false },
    SF: { id: 'SF', name: 'SALT FLATS',traffic: 0.00, stacks: 8,  mapCol: 0xe2e8f0, ground: 0xe8edf3, road: 0xd0d8e2, dark: 0.60, neon: false, clouds: false, boats: false },
    OG: { id: 'OG', name: 'OFF-GRID',  traffic: 0.00, stacks: 10, mapCol: 0x57534e, ground: 0x8f7458, road: 0x7c644b, dark: 0.85, neon: false, clouds: false, boats: false },
  };

  function hashChunk(cx, cy, salt) {
    let h = (cx * 374761393 + cy * 668265263 + (salt || 0) * 1442695041 + WORLD_SEED) | 0;
    h = Math.imul(h ^ (h >>> 13), 1274126177);
    return (h ^ (h >>> 16)) >>> 0;
  }

  function getBiomeId(cx, cy) {
    if (cx >= -4 && cx <= 4 && cy >= -4 && cy <= 4) {
      return GRID_9X9[cy + 4][cx + 4];
    }
    // Deterministic procedural Off-Grid biome distribution (|cx|>4 or |cy|>4)
    const h = hashChunk(cx, cy, 11) % 100;
    if (cy < -5 && h < 22) return 'TN';
    if (cx < -5 && h < 34) return 'CN';
    if (h < 20) return 'SF';
    if (h < 42) return 'CN';
    return 'OG';
  }

  function getBiomeAtWorld(wx, wy) {
    const cx = Math.floor((wx + CHUNK_SIZE * 0.5) / CHUNK_SIZE);
    const cy = Math.floor((wy + CHUNK_SIZE * 0.5) / CHUNK_SIZE);
    const id = getBiomeId(cx, cy);
    return { cx, cy, id, meta: BIOMES[id] || BIOMES.OG, isCore: Math.abs(cx) <= 4 && Math.abs(cy) <= 4 };
  }

  // Animated sprite boat lanes in Harbor (HB) and Florida Wetlands (WL)
  const BOAT_LANES = [
    { biome: 'HB', x0: -1620, y0: -2220, x1: 1620, y1: -2220, speed: 58, col: 0xf8fafc, stripe: 0xef4444 },
    { biome: 'HB', x0: 1580,  y0: -2060, x1: -1580, y1: -2060, speed: 46, col: 0xe2e8f0, stripe: 0x0ea5e9 },
    { biome: 'HB', x0: -1200, y0: -2360, x1: 1200, y1: -2360, speed: 68, col: 0xfef3c7, stripe: 0x1e293b },
    { biome: 'WL', x0: -1020, y0: 1480,  x1: 320,  y1: 1480,  speed: 44, col: 0xf8fafc, stripe: 0x22c55e },
    { biome: 'WL', x0: 260,   y0: 1780,  x1: -1080, y1: 1780, speed: 52, col: 0xe0f2fe, stripe: 0xf97316 },
  ];

  // Handcrafted landmark descriptors (Golden Gate Bridge, Downtown Banks, Rail Yard, etc.)
  const LANDMARKS = [
    { id: 'goldengate', name: 'Liberty Suspension Bridge', x: 0, y: -2140, w: 96, h: 680, col: 0xc93b2b },
    { id: 'central_bank', name: 'Liberty Central Bank', x: -160, y: -160, w: 80, h: 80, col: 0xcbb89d },
    { id: 'central_park', name: 'Liberty Park', x: 280, y: 280, w: 320, h: 320, col: 0x22c55e },
  ];

  // Police Pursuit v1.0 tuning (global cap = 10, direct tail <= 3, overflow roles)
  const PURSUIT_CFG = {
    maxActiveTotal: 10,
    directTailCap: 3,
    byHeat: [2, 2, 4, 6, 8, 10], // index = wantedStars 0..5
    offGridSpawnMul: 0.22,
    offGridSightMul: 0.55,
  };

  root.SV_DLC_NLC = {
    version: '1.0.0',
    WORLD_SEED,
    CHUNK_SIZE,
    MAX_BOUND,
    WARN_BOUND,
    GRID_9X9,
    BIOMES,
    BOAT_LANES,
    LANDMARKS,
    PURSUIT_CFG,
    hashChunk,
    getBiomeId,
    getBiomeAtWorld,
  };
})(typeof window !== 'undefined' ? window : globalThis);
