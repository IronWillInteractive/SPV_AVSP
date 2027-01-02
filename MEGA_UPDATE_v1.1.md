<div align="center">

# SPEEDVERSE LIGHT — ADVANCE SP EDITION
## MEGA UPDATE v1.1.0 — Full Feature List & Polish Pass

**New Liberty Open-World Metropolis · 100 Distinct Skyscrapers · NFS-Style Pursuit & Street Cred · 3D Retro Driver's License · Building-Occluded Voxel Lighting · Continuous Day/Night & Weather · Adaptive Per-Controller Hints**

*Owner: Iron Will Interactive (`gamedev44`) • Powered by Bismuth Lite*

**[← Back to Main README](README.md)** · **[Play Live on GitHub Pages](https://ironwillinteractive.github.io/SPV_AVSP/)** · **[Releases](https://github.com/IronWillInteractive/SPV_AVSP/releases/latest)**

</div>

---

Everything added, rebuilt, and polished after the initial `v1.0.0` GitHub release — built to Iron Will Interactive standards across rendering, gameplay, physics, audio, multiplayer, and cross-platform packaging.

---

## Table of Contents

- [1. New Liberty Open-World Metropolis (`dlc_new_liberty.js`)](#1-new-liberty-open-world-metropolis)
- [2. 100 Distinct 3D Skyscrapers & 4 Hero Landmarks](#2-100-distinct-3d-skyscrapers--4-hero-landmarks)
- [3. Refined Biomes, Ground Shaders, Water & Boats](#3-refined-biomes-ground-shaders-water--boats)
- [4. Building-Occluded Voxel Light Cones & Vehicle Color Isolation](#4-building-occluded-voxel-light-cones--vehicle-color-isolation)
- [5. Continuous Day/Night Cycle & Stylized AAA Weather](#5-continuous-daynight-cycle--stylized-aaa-weather)
- [6. NFS-Style Pursuit AI, Variant A Awareness Arcs & Street Cred](#6-nfs-style-pursuit-ai-variant-a-awareness-arcs--street-cred)
- [7. Cop Sirens & Helicopter Chopper Audio Overhaul](#7-cop-sirens--helicopter-chopper-audio-overhaul)
- [8. 3D Bayer-Dithered Driver's License Profile Card & PeerJS Sync](#8-3d-bayer-dithered-drivers-license-profile-card--peerjs-sync)
- [9. Adaptive Per-Controller Hints & Live Switching](#9-adaptive-per-controller-hints--live-switching)
- [10. Music Auto-Start (Local & GitHub Pages Routing)](#10-music-auto-start-local--github-pages-routing)
- [11. Core Fixes, Destruction, Penalties & Cursor Lock](#11-core-fixes-destruction-penalties--cursor-lock)
- [12. Proprietary Legal License](#12-proprietary-legal-license)

---

## 1. New Liberty Open-World Metropolis

- **External DLC Chunk Pack (`dlc_new_liberty.js`)** — `9×9` handcrafted macro biome core (`-4` to `+4` on both axes, Downtown Hub anchored at `(0,0)`) surrounded by coordinate-seeded procedural Off-Grid wilderness expanding out to `±1,200,000 px`.
- **On-Demand Cell Streaming** — dynamically streams detailed blocks around the player (`CITY_CELL = 360`) so driving out of the city core into outer neighborhoods and desert stretches feels genuinely vast.
- **Natural Hub-and-Spoke Road Network** — Manhattan-style grid strictly inside the Downtown core, sweeping curved Broadway boulevard, rounded superellipse expressway beltway (`CITY_RING_R = 1620`), stripe-free clean intersections, and zero rigid grids outside Downtown.
- **Full Custom Mode & Quick Play Integration** — selectable directly under Quick Play, Custom Playlists, and the main Play hub (`New Liberty — Metropolis`).
- **Off-Grid Boundary & *Motocross Madness* Rim Launch** — leaving the core triggers the `OFF-GRID` warning; reaching the glowing green wireframe boundary wall launches your vehicle skyward and back toward the center of the map.
- **Synced Open-World Traffic & Minimap** — ambient traffic follows curved road tangents, scales smoothly by biome density (`DT` dense → `SL`/`SU`/`WL` medium → `CN`/`TN` sparse → `SF`/`OG` zero), yields for sirens, and renders on a crisp retro vector navmesh minimap with live biome name, clock, and patrol/pursuit/last-known radar blips.

---

## 2. 100 Distinct 3D Skyscrapers & 4 Hero Landmarks

- **10 Completely Distinct 3D Massing Archetypes (`× 10` variations = 100 unique `nyc_v00..nyc_v99`)**:
  1. Stepped Art-Deco Ziggurat + Spire
  2. Twin-Tower Podium + High-Altitude Skybridge
  3. Cylindrical Glass/Stone Drum + Dome & Spire
  4. Slanted Diagonal Wedge Crown
  5. L-Shaped Asymmetric Courtyard Tower + Terrace Garden
  6. Brutalist Cantilevered Monolith + Vertical Fins
  7. Cruciform Cross-Shaped Tower
  8. Corporate Slab Tower w/ Rooftop `H` Helipad & Corner Beacons
  9. Split-Height Brick Rowhouse Trio
  10. Open-Deck Multi-Story Parking Garage / Corner Skylight Arcade
- **4 Hero Landmarks** — *MGM Grand*, *Chrysler Spire*, *Grand Bank*, and *Hotel Plaza*.
- **Zero-Bloat Live 3D Rotation (`N: 1, skipAtlas: true`)** — every skyscraper renders at continuous floating-point angles through `drawStackLive()` with zero jitter and zero atlas VRAM bloat.
- **Non-Repeating Block Selection** — prime-shuffled archetype and variant selection prevents repeated silhouettes inside city blocks.
- **Bulletproof Footprint Clearance (`cityFootprintClear`)** — end-clamped `4 px` full rotated-box sampling (all 4 corners & edges guaranteed), strict sidewalk/road/water/rail-margin rejection (`+48 px` 8-way railroad setback), and verified `0` overlaps across `DT_HERO`, `DT_EAST`, `DT_BELT`, `SL`, `SL_2`, `WL`, and `SU`.
- **Clean Rooftop Props** — water towers and neon mounts strictly anchored to solid tallest roof slabs (zero floating tanks over L-terraces or setbacks).

---

## 3. Refined Biomes, Ground Shaders, Water & Boats

- **Exact Rally Ground Textures Game-Wide** — ported the full rally texture stack (`COUNTRIES`, `ROADS`, `BAYER`, `fbm`, `evalRallyGround`, `evalRallyTarmac`, `evalRallyLoose`, `evalRallyCobble`) directly into `renderCityChunk()`.
- **Shared Unified Caustic Water (`evalWaterSurface`)** — used across both New Liberty and rally maps (keeping Sweden frozen lakes as ice): see-through sandy seabed, organic domain-warped 2D caustic net, lacy frothy shoreline/object edge foam, deep ocean darkening, Everglades green-blue wetlands hue, animated water-stack shimmer, and pulsing dock/bridge-tower/hull foam collars.
- **Slums & Favelas (`SL`)** — 7 distinct structures (`nlc_shack_a..d`, `nlc_slum_market`, `nlc_slum_tenement`, `nlc_slum_tower`), winding rally-dirt alleys, tangent-aligned dual-tone steel railroad corridor, and freight railcars projected dead-center onto the tracks.
- **Harbor, Piers & Suspension Bridge (`HB`)** — widened Art-Deco red suspension bridge towers (`24×140×92`, rotated `π/2`, `col: 0`) whose twin legs stand strictly at `±56..±68 px` **outside** the `±52 px` roadway and red girders, plus dry-pier-verified cranes, warehouses, and container stacks.
- **Florida Wetlands & Suburbs (`WL` / `SU`)** — upgraded `nlc_suburb_house`, `nlc_suburb_house_blue`, `nlc_gas_station`, `nlc_diner`, `nlc_palm`, `nlc_cypress`, `nlc_dock`, and `nlc_reeds` along winding canals & bridges.
- **Canyons (`CN`), Hilly Tundra (`TN`) & Salt Flats (`SF`)** — Nevada red-rock mesas & desert outpost with drifting low canyon clouds, 5-band hilly alpine snow terrain with slate ridges, warm desert hardpan wrapping white cracked alkaline salt patches, and crisp night-sky star reflections & shooting stars.
- **4 Sculpted Deep-V Boats (`nlc_boat_a..d`)** — Viper Red Speedboat, Cyan Interceptor, Harbor Patrol Cruiser (R/W/B lightbar), and Sunliner Gold Yacht (teak deck & flybridge) gated strictly to `citySample(bx, by).kind === 'water'` along real `HB` and `WL` water lanes.

---

## 4. Building-Occluded Voxel Light Cones & Vehicle Color Isolation

- **Offscreen Cone Buffer (`V.coneBuf`)** — renders the approved 8-step ground pool + 11-slice sprite-stacked 3D light cone (`drawVoxelLightCone()`) strictly in `source-over` onto `V.coneBuf` with tightened local radii (`44–58 px`), preventing crossing lamps from stacking into milky white fog-lights.
- **Per-Pixel Building Occlusion** — solid buildings and skyscrapers punch out of `V.coneBuf` via `destination-out` in exact back-to-front draw order so light cones never bleed onto rooftops or through walls.
- **Building-Blocked Shadows & Shafts Preserved** — sharp diagonal building shadows (`V.sh`) and directional golden/cobalt light shafts remain fully intact across wet streets and sidewalks.
- **3 Clean Color Families + LED Lamps** — strictly White, Blue, and Yellowish-Orange cones across all 26 maps (`lamp`, `nlc_led_lamp`, `nlc_utility_pole`, `nlc_gas_station`, `nlc_diner`, `lantern`, `pole_jp`), scaling smoothly across time-of-day and weather.
- **Vehicle Color Isolation Layer (`V.carBuf`)** — all vehicles (player, P2, cops, ambient traffic, remote multiplayer cars, pursuit choppers, and boats) render onto a dedicated isolation buffer with per-pixel building occlusion (`destination-out`) and composite **after** map ambient grading (`tod.amb`, `tod.glow`, `world.season.tint`, rain/sleet/sand dim tint) and **before** `V.coneBuf`. Map color grading never bleeds onto car paint — only direct lamp light cones illuminate them.

---

## 5. Continuous Day/Night Cycle & Stylized AAA Weather

- **Smoothstep 6-Keyframe Day/Night Cycle (`evalDayTod`)** — eliminates abrupt lighting snaps with smooth RGB interpolation across Crisp Dawn, Clean Morning, Punchy Midday, Golden Hour, Blue-Hour Dusk, and Deep Ink-Cobalt Midnight (`[54, 68, 118]`).
- **5-Season Dynamic Climate (`CITY_SEASONS`)** — `SPRING` (`rain`), `SUMMER` (`clear`), `AUTUMN` (`fog`), `LATE FALL` (`sleet`), and `WINTER` (`snow`) with deep subtle accents instead of pale washouts.
- **Stylized Atmospheric Weather**:
  - **`rain`**: Multi-depth parallax diagonal pixel droplets, crisp street splash crowns, realistic world-locked evaporating road puddles, and subtle distant storm lightning glint at night.
  - **`sleet`** *(New)*: Mixed fast icy diagonal needles and chunky slush pellets.
  - **`snow`**: 2-layer parallax snow (fine distant flakes + bright drifting foreground flakes).
  - **`fog`**: Day/night-aware atmospheric depth bands (dark cobalt night mist instead of whiteout curtain, slate coastal mist by day + drifting mist ribbons).
  - **`sand`**: Sweeping golden dust streaks with world-only haze.
- **Subtle Cinematic Edge Vignette** — enhances depth and night contrast while keeping the center road and vehicles razor-sharp.

---

## 6. NFS-Style Pursuit AI, Variant A Awareness Arcs & Street Cred

- **Calm Heat-0 Start in New Liberty** — free-roam starts calmly with up to 2 neutral patrol cruisers (lights off, blue minimap dots). No instant 3-star chase on spawn.
- **Fair Hard Cap of 3 Chasing Units (`byHeat: [0, 1, 2, 3, 3, 3]`)** — eliminates unfair GTA-style dogpiling with `64 px` cop-to-cop separation and readable tactical roles:
  - Slot 0: **`pit`** — rear-quarter PIT nudge attempt with a `5.5 s` counter-steerable cooldown.
  - Slot 1: **`overtake`** — arcs wider ahead along your lane vector to test corner exits.
  - Slot 2: **`flanker`** — applies opposite-lane pressure.
- **Variant A — Directional Cop Awareness Arcs** — crisp dark-outlined arcs with outward chevron arrows orbit the player pointing toward every nearby cop (even off-screen):
  - **White (`WATCH`)**: Cruising politely past a cop (never escalates).
  - **Yellow (`SPEEDING` / `WRONG LANE` / `ERRATIC`)**: Infraction spotted with active LOS — fills smoothly based on proximity.
  - **Red Pulsing (`PURSUIT!`)**: Full suspicion or active chase.
  - **Cyan (`SEARCH`)**: Active during evasion cooldown.
- **Instant Impact Escalation** — hitting a calm patrol cruiser triggers **immediate pursuit + `2★`** (`heat = 2.05`, `peakChaseHeat = 2`).
- **True LOS Breaking & Cooldown (`hasPursuitLOS`, `isPlayerInCover`)** — break cop and Chopper 7 lock by ducking behind tall Downtown skyscrapers, cutting hard corners, or slipping under bridge tower cover. Cops switch to patrolling your `lastKnown` spot (dashed amber crosshair on minimap) while the **`EVADING` cooldown bar** fills (`1.65×` faster under cover).
- **Persistent Street Cred & Heat Tier Notoriety** — escaping awards Street Cred (`+150` to `+2000`, plus `+250` chopper evade bonus), increments `escapes`, and raises your persistent `heatTier` (`1–5★`) across 5 ranks (*Rookie → Street Runner → Night Outlaw → Most Wanted → Liberty Legend*).

---

## 7. Cop Sirens & Helicopter Chopper Audio Overhaul

- **Fixed Free-Roam Siren Bug** — `Audio2.update()` now runs sirens in `run.state === 'free'` (New Liberty open world) as well as `'run'` and `'attract'`.
- **Dual-Harmonic American PD Siren** — resonant bandpass dual-oscillator switching between slow **WAIL** and urgent **YELP** close-up, muffled while evading, silent during calm patrol, and active when driving a police car above speed `45`.
- **Overhead Blade-Slap & Turbine Whine** — rhythmic LFO-chopped blade-slap (`WOP-WOP-WOP`) plus high turbine harmonic (`rotorTurbOsc`) with `680 px` falloff for both **Chopper 7** and whenever **you fly `chopper7` / `chopper_pd`**.
- **Gesture Auto-Resume** — `AudioContext` initializes/resumes cleanly on first key or pointer press even on direct `?gp=pursuit_nyc` auto-launch.

---

## 8. 3D Bayer-Dithered Driver's License Profile Card & PeerJS Sync

- **Pre-Baked 24-Frame 3D Holographic Sprite Sheet (`nlc_license_sheet.png`)** — generated offline from custom front/back card art (`nlc_license_front.jpg`, `nlc_license_back.jpg`) using a real **Three.js `ExtrudeGeometry` WebGL shader** with iridescent rainbow foil sheen, seamless rounded anodized cyan edges, and Bayer 4×4 ordered dithering (`116 KB`, **zero Three.js loaded during gameplay**).
- **Interactive Profile Card Modal** — draggable 3D spinning license card showing Rank Crest SVG, Street Cred progress bar, Heat Tier (`★`), total Escapes, and live chase status (`CALM`, `CHASING`, `EVADING`, `ESCAPED`). Accessible from the Modes header badge, Pause menu, and clicking any player in the Online Lobby.
- **Qualification Checklist** — tracks `2` basic rallies cleared, `1` medal earned (`medalCount()` or `paidMedal`), and `1` Grand Prix finished or chase escape.
- **One-Time Lazy-Loaded Three.js License Studio** — opens only when customizing/issuing your license (with an automatic offline Bayer-dithered fallback). Edit Name, Callsign/Tag, Home District, Accent Foil (`cyan` / `gold` / `emerald` / `crimson`), and stamp your voxel car portrait inside the left glass window. Hitting **Apply & Bake** writes a 24-frame WebP sprite sheet into `Save.d.license.sheet` and **immediately disposes the WebGL renderer/context**.
- **Live `PeerJS` (`SpeedverseNet`) Sync** — broadcasts `cr` (Street Cred), `ht` (Heat Tier), `es` (Escapes), `hs` (live Heat), `cs` (chaseState), and `lic` metadata across `hi`, `lobby`, `p`, and instant `cred` packets on escape.

---

## 9. Adaptive Per-Controller Hints & Live Switching

- **Per-Player Controller Profiles (`ctrlP1`, `ctrlP2`)** — supports `AUTO`, `KB`, `L-JC`, `R-JC`, `XBOX`, `ALLY X`, and `PS5/DS`.
- **Dynamic On-Screen Prompts (`svHintKey`)** — updates `#h-nos-lbl`, `#h-portal` (`Q` / `L-X` / `R-X` / `LB` / `L1` — zero collision with handbrake `X`/`□`), and portal link toasts in real time, reading custom remapped `padMap` buttons for full controllers.
- **Switch Anytime, Per Player** — compact 1-click controller switcher built directly into the **Pause Menu** (mid-race) and **2P Split-Screen Setup**.
- **Zero-Driver Plug-and-Play** — native Web Gamepad / WebHID mapping with full remappability for Xbox 360, Xbox One, PowerA Xbox One, ROG Ally X, DualSense, and DualShock (fixed overhead layout for single sideways Left/Right Joy-Cons).

---

## 10. Music Auto-Start (Local & GitHub Pages Routing)

- **Fixed `cmLaunch()` Auto-Start** — New Liberty, Formula, SimCade, Free Play, Quick Play, and Custom Playlists now all trigger `RaceRadio.onRaceStart()` automatically, with first-gesture retry if a browser blocks direct-link autoplay.
- **Environment-Aware Selection (`pickAutoTrack`)**:
  - **Local (`127.0.0.1` / `localhost` / `file:`)** — automatically starts on *Times I Miss — Poker Face* (or local tracks).
  - **GitHub Pages (`github.io`)** — strictly selects royalty-free tracks (`ship: true`), prioritizing Risk's *Concrete Oxygen* and *Paper Ceiling* when present in `music/playlist.json` and falling back cleanly to shipped Risk/Deathwish/VOID originals.

---

## 11. Core Fixes, Destruction, Penalties & Cursor Lock

- **Chopper 7 Blades** — replaced with recolored police helicopter blades.
- **Pixel Destruction Wreck Continuity** — `deformCarAt()` preserves `z ≤ 2` scorched steel chassis rails so destroyed cars show crisp torn-open wreckage with zero floating artifacts across all maps.
- **Wrong-Way & Out-of-Track Penalties** — full wrong-way detection & turnaround audio, Mario Kart-style out-of-track checkpoint recovery, and anti-skip enforcement in Race modes (customizable/free in Free Play & Custom Rules).
- **Rendering Flicker Fixes** — eliminated start/finish line Z-flicker and checkpoint spectator car-swap flicker.
- **Cursor Lock & Hide While Racing** — mouse cursor locks/hides automatically during active gameplay and reappears cleanly inside menus and pause screens.
- **Boats Strictly Water-Only** — hard `citySample(bx, by).kind === 'water'` gate keeps boats strictly inside Harbor and Wetlands water lanes.

---

## 12. Proprietary Legal License

- Added a formal, legally bound **Proprietary Source-Available Research License** (`LICENSE` — All Rights Reserved) citing applicable Oklahoma trade-secret / computer-espionage statutes, permitting read-only inspection for research purposes only and strictly prohibiting copying, redistribution, or unauthorized reuse with explicit legal and financial-loss remedies.

---

## 13. v1.1.5 Master Polish — Universal Controller Navigation, Modes Hub & Custom Scrollbars

- **Full End-to-End Controller Navigation (`SvPadNav`)** — Drive every single screen from the splash screen (`#sv-splash`) through the main menu, Modes Hub, Quick Play, Championship, Rally details, Garage, Vehicle Builder, Custom Modes, Online Lobby (including clickable player turntables), 2P Setup, Settings, Controller Info/Remap, Pause Menu (controller picker & GTA Radio Dial), Results, and 3D Driver License / Studio modals using **Left or Right single Joy-Con sideways**, Xbox/PowerA, ROG Ally X, or DualShock/DualSense.
- **Singular Joy-Con L/R Reliability Fixes** — Fixed `rebindJoyCons()` misclassifying single `(L)`/`(R)` Joy-Cons with 4+ axes as combined split controllers; added raw Windows Bluetooth `axes[9]` POV-hat sideways stick decoding and non-WebHID fallback mappings (`L` face `0..3` & `R` `SL/SR` `4/5`).
- **Focus Polish & Live Adaptive Hint Bar** — Glowing animated gold focus ring (`.sv-pad-focus`) that preserves position across re-renders (toggles, paint, radio, dice, controller pills), direct Left/Right control adjustment on sliders/dropdowns/color pickers, 3D card spinning on Profile modal, remap-mode lockout safety, and a compact live `#sv-pad-bar` hint pill matching the active controller.
- **No-Scroll 4×3 Modes Hub** — Reordered **Quick Play** directly between **Online Mode** and **Rally Championship** in a compact zero-orphan 4×3 Bento layout that fits cleanly on desktop screens (`1280×720` through `1920×1080`) without vertical scrolling.
- **Global Custom Themed Scrollbars & Sliders** — Applied Advance SP custom dark/amber-hot scrollbars globally across every scrollable screen, list, and modal (plus a cool cyan scrollbar variant for the Pause Radio Dial & Playlist) and custom-styled range sliders.

---

## 14. v1.1.6 Custom Racing Cursor & Seamless Controller Auto-Hide

- **Custom Black / Red-Outline / White-Center Cursors** — Replaced the default OS cursor across menus with crisp SVG racing cursors (black body, vivid `#ff1e2a` red outline, pure white center diamond), plus matching hover pointer and text I-beam variants.
- **Unconditional Hide While Racing & Using Controller** — Applies a 1×1 transparent SVG cursor + `none !important` to both `<html>` and `<body>` (`sv-racing` and `sv-hide-cursor`) so Chromium/Windows hides the hardware cursor immediately even without mouse movement, including when launching directly from a controller.
- **Seamless Mouse ↔ Controller Switching** — Touching any stick/D-pad/button instantly hides the cursor (and keeps it hidden through Pause until you move or click the mouse); moving the mouse > 5 px or clicking in a menu smoothly brings the custom cursor back.

---

## 15. v1.1.7 Mode-Aware Broadcast Race Announcer

- **22 Split Motorsport Announcer Clips (`audio/announcer/`)** — Cleanly sliced broadcast announcer lines covering grid intros, lights out, overtakes, yellow flags, carbon-fiber collisions, checkered flag, podium wins, Blue Verse Portal sequences, mid-air flat spins, clean landing boost fills, 200 mph showmanship, pit confirm / Box Box Box, and track-limits penalties.
- **Grand Prix (`gp`) Mode** — Full 22-clip commentator broadcast with preloaded audio, priority pre-emption (`Lights Out` cuts over `Grid Intro`), live overtake tracking, damage pit warnings, and track-limits/stewards calls.
- **Rally Mode** — Intelligent filtering plays only fitting rally/stunt/portal lines (checkered flag, podium, portals, big jumps, flat spins, landing boost fill, high-speed showmanship), suppresses all F1 grid/pit/flag/stewards calls, and automatically yields to active co-driver pace notes.
- **New Liberty City Mode** — Triggers only stunt, jump, high-speed, and portal cues while cruising.
- **Automatic Music Ducking & Voice Toggle** — Smoothly ducks `RaceRadio` and `CustomMusic` to `34%` while speaking, restores full volume on completion, and respects the global Co-driver voice mute toggle.

---

## 16. v1.1.8 Idle Title Climax Broadcast Reel

- **Normal Previews Escalating Into High-Stakes Broadcast Climax Reels** — Sitting idle on the Title screen plays 2 normal shuffled previews first, then launches into timed action-packed climax showcase sequences synced to the broadcast announcer voice clips (`Lights Out GP`, `Verse Portal Breach`, `200 MPH Flat Spin`, `Carbon Fiber Chaos`, `Stewards & Penalty`, and `Checkered Flag`).
- **Non-Repeating Shuffled Deck** — Uses Fisher-Yates shuffled decks for both climax scenarios and maps so no sequence or track ever repeats back-to-back, even across reshuffles.
- **Live Synced Action & Audio Ducking** — Fires real bot NOS blasts, camera kicks, portal spawn/flash effects, mid-air flat-spin launches, collision spark bursts, golden finish sparks, crimson `#sv-reel-pill.climax` broadcast chrome, and automatic menu-music ducking (`WelcomeIntro.setDuck`), then fades out cleanly into the next sequence and cancels immediately when entering any menu or race.

---

## 17. v1.1.9 Menu Tabs, All-Time Stats, 3-Tier Goals & Retro Driver License

- **Top Menu Tabs (`PLAY` | `STATS` | `GOALS`)** — Placed right next to **Play Speedverse**, fully navigable via mouse, keyboard (`Q`/`E` or `[`/`]`), and every controller (`LB`/`RB`, `L1`/`R1`, `SL`/`SR`, including singular Left/Right Joy-Cons!).
- **All-Time Global Stats Dashboard (`STATS`)** — 12-card telemetry grid tracking Tracks Cleared, Medals (G/S/B), Wins & Podiums, Total Distance, Race Time, Clean Runs, Top Speed record, Street Cred & Rank, Police Escapes, Portals Traversed, Total Airtime, Collisions/Resets, Credits Earned, and Favorite Ride.
- **3-Tier Qualification Ladder & Objectives (`GOALS`)** — Progress cleanly through **01 Rally Qualifier** (2 stages + 1 medal) → **02 Street Qualifier** (New Liberty escape or `150` CRED) → **03 Grand Prix Qualifier** (1 GP finish) to unlock the official 3D Driver's License, plus 6 milestone objectives with progress bars and quick-launch buttons.
- **License Studio: Age, 44 Vector Nation Flags & `retro_rendering.js` Photo Shader** — Add your **Age**, pick from **44 drawn vector nation flags** (USA, Pakistan, UK, Japan, Brazil, Germany, Mexico, Saudi Arabia, Finland, and more — no broken OS emojis, synced live over PeerJS and shown on cards & online lobbies), and upload a **driver photo** processed through a Three.js **`retro_rendering.js` / `retroPass`-style WebGL shader** (pixel grid, true ordered Bayer 4×4 matrix dither, 16-bit color quantization, CRT scanlines, and Sobel edge outlines, with exact Canvas2D offline fallback).

---

## 18. v1.2.0 Volumetric Stacked Puff Clouds & Curling Wisp Ribbons

- **Replaced Flat Ellipse Fog & Canyon Bands** — Removed the flat stretched grey ovals in both `fog` weather and low-lying `CN` / `TN` canyon/tundra clouds.
- **Cached 3-Layer Volumetric Puff Cloud Sprites (`svGetCloudSprite`)** — Generates 11–14 varied overlapping rounded puff lobes per seed with 3-tier sprite-stack depth shading (shadowed belly → mid body → bright crown), detached asymmetric crown domes, nearest-neighbor pixel stepping, and Bayer 4×4 underside feathering.
- **Drifting S-Curve Wisp Ribbons (`drawWispRibbon`)** — Adds animated twin-strand tapered pixel-stepped vapor ribbons with detached gossamer trailing flecks drifting gracefully across fog streets and canyon rims.

---

## 19. v1.2.1 Portal Fixes, Verse Leader Odds & Heat-Seeking Missiles

- **Start & Finish Invisible Wall Fix** — Removed the hidden roadside gantry collision posts (`add(null, ...)`) inside `arch()` so high-speed launches and finishes never snag on an invisible wall.
- **Portals Work Everywhere & Never Tunnel** — `window.__svJumpNextPortalMap` now transitions to a random different track (preferring GP circuits on Verse Portals) in Story, Quick Play, GP, Free Play, and Online modes when no custom playlist is active, and `startStage()` consumes `window.__svPendingExitPortal` to spawn the matching exit gate at full speed. Added swept segment hit checks (`hitPortalDist`), air-safe instant deploy-in-front (`24 px`) + immediate deployer suck-in (others must physically drive through), and controller `deployPortal` wiring (`LB`/`L1`, Joy-Con `L-TOP`/`R-Y`).
- **Verse Portal Leader & Close-2nd Eligibility (`svVerseEligibility`)** — Drivers in 3rd place or lower (or 2nd place outside overtake distance) can **never** receive or deploy a Verse Portal. Odds strongly favor 1st place (highest early in the race), while a close 2nd place within overtake range earns a scaled fighting chance.
- **Pack Catch-Up Pickups & Heat-Seeking Missiles (`svPickMissileTarget`)** — Drivers further back roll aggressive catch-up gear highlighted by the **Heat-Seeking Missile (`HEAT-SEEKER`)**, which intelligently locks onto **1st or 2nd place at random** (never just the nearest bumper!) with homing steering, exhaust embers, pulsing crimson target lock-on reticle, `INCOMING MISSILE!` HUD alert, shield-aware spinout blast, Web Audio launch/boom SFX, and PeerJS multiplayer relay (`fi`/`lap`, `missile`, `missile_hit`).

---

## 20. v1.2.2 Zero-Latency Dual-Channel Announcer Mixer

- **Pre-Decoded Web Audio Buffers & Silence Trimming** — Replaced lazy HTML5 `preload="none"` playback with eager Web Audio `fetch` + `decodeAudioData` buffer caching (with preloaded `Audio` fallback) and automatic leading-silence trimming (`scanLeadTrim`, stripping `~56–67 ms` MP3 encoder padding across all 22 announcer clips for instant frame-accurate starts).
- **Dual-Channel Overlay Mixer (`main` + `overlay`)** — Clips such as `11_portal_open_apex.mp3` and `12_portal_enter_rift.mp3` no longer cut each other off mid-sentence. Urgent callouts play cleanly on the `overlay` channel while softly ducking `main` (`0.44×`) and restoring once complete; only `lights_out` explicitly interrupts for exact green-light timing.
- **Seamless Portal Warp Audio Continuity** — Cross-track Verse Portal transitions (`onStageStart(st, true)`) no longer silence active `portal_enter` / `portal_telem` radio cues, chaining `portal_exit` smoothly on their tail (`-140 ms` broadcast handoff). Fixed the `lastEndAt` post-stop lockout (`stop(true)`) that could silence the opening `grid_intro` / `portal_open` line right after stage load.
- **640 px Forward-Cone Apex Trigger & Re-Timed Climax Reels** — Portal approach callouts trigger `640 px` ahead along the car's forward heading (never behind the portal), and all 6 title-screen climax attract reels are re-timed to exact trimmed MP3 durations with zero mid-sentence truncation.

---

## 21. v1.2.3 1:1 Baked Mobile Touch UI, 3-Layer Joystick & Pre-Qualification Tutorial

- **14 Baked Transparent RGBA Mobile UI Sprites (`mobile_ui/*.png`)** — Pixel-exact frosted-glass & neon-glow assets extracted with clean un-premultiplied alpha transparency (`radio_pill`, `music_note`, `btn_chat`, `btn_cam`, `btn_reset`, `btn_pause`, `stick_base`, `stick_cap`, `stick_chev`, `btn_drift`, `btn_use`, `btn_brake`, `btn_nos`, `btn_accel`).
- **3-Layer Analog Virtual Joystick (`STEER`) — 1:1 Sideways Left Joy-Con (P1) Parity** — Composed from recessed housing (`stick_base.png`), draggable metallic thumb cap (`stick_cap.png`), and live rotating white steering chevron arc (`stick_chev.png`) with `0.08` deadzone, radial clamp, spring-back, and isolated multi-touch `pointercapture`.
- **Full Action Diamond, Live Gauges & Utility Row** — `DRIFT` (`L-↓`) with live cyan slide glow, contextual `USE` (`L-TOP`) with dynamic per-portal hue tinting & crimson **HEAT-SEEKER** crosshair reticle, `NOS` (`L-SR`) with live circular SVG charge ring, `BRAKE` + `ACCEL` pedals (Auto-Gas slides `BRAKE` ergonomically), `RADIO` pill capsule w/ 3 precision hit zones + floating music note `NOW PLAYING` pill, and top-right `CHAT` (online only) / `CAM` / `RESET` (`L-SL`) / `PAUSE` (`L−`). Adds `TOUCH` controller hint profile.
- **Easy Camera & Touch Controls in Settings & Pause** — Moved **Camera Mode (`Fixed` / `Steady` / `Tight`)** to the top of Settings alongside **Mobile Touch UI (`Auto` / `On` / `Off`)**, and added a 1-tap Camera switcher inside Pause menu.
- **Optional Skippable Pre-Qualification Tutorial (`SvTutorial`)** — Runs strictly **before** the 3-tier Qualification ladder (**Step 0**: Steer & Drive → Drift → NOS → friendly Portal grab & `USE` warp). Skipping or completing the tutorial **never bypasses** Rally → Street → Grand Prix qualification for your Driver's License. Includes live adaptive key/pad/touch hints and a Step-0 replay banner inside `GOALS`.

---

## 22. v1.2.5 Global Production AAA Release: Chronometer, Torque V3, 10-Language i18n, PWA & Perf Hardening

- **Chronometer Watch System (`SvClock`) + 14 Baked RGBA PNG Sprites (`clock_ui/`)** — Live sweeping hour, minute, and red/cyan second hands synced across **LOCAL** (system time), **WORLD** (global UTC), and **GAME** (4× diurnal cycle anchored strictly to UTC midnight so every player globally stays in sync). Auto swaps Day (`red_1`) / Night (`cyan_1`) dials, supports custom `./clock_ui/mock_logo.png` drop-in, always visible on **Main Menu** & **Pause**, toggleable in-game via `Settings → In-Game Clock HUD`.
- **3 Extra High-Impact Fonts** — Added **`Orbitron`** (`--race`: speed/time/gear/boost telemetry), **`Russo One`** (`--bold`: countdown, banners, titles, pursuit tags), and **`JetBrains Mono`** (`--mono`: clock pill, standings, radio ticker, stats, keycaps) while retaining `Saira Extra Condensed`, `Barlow Semi Condensed`, and `Silkscreen`.
- **Native `TorqueV3` Engine Audio (`12` Unique Architectures, `84` Seamless Buffers)** — Equal-power cosine crossfades, RPM pitch mapping, 6-speed gear ratios, turbo/limiter physics, and offline-synthesized multi-harmonic banks giving every vehicle (`pikku`, `volpe`, `tundra`, `kestrel`, `sabre`, `hopper`, `f1`, `fe3`, `interceptor`, `police`, `chopper7`, `chopper_pd`) its own distinct sound with zero external WAV failures.
- **1:1 Procedural `TorqueSpeedo` Semi-Transparent HUD** — Analog dials (`30°–330°` sweep, `#e74c3c` redzone, dual-bevel cyan needle, clickable hub toggle) as Desktop default and Digital `Orbitron` as Mobile default (`Settings → Speedometer Style: Auto / Analog / Digital / Off`).
- **Global Multi-Language Support (`SvI18n` — 10 Languages + Auto-Detect + RTL)** — Auto-detects `navigator.languages` and switches live between **English, Español, Português, Français, Deutsch, Italiano, 日本語, 한국어, 中文, العربية** (with RTL layout support, lazy non-Latin font loading, lossless English round-trip, and zero race-loop overhead).
- **PWA, SEO, Error Boundary & Zero-White-Flash Boot** — Installable `manifest.json` + safe network-first `sw.js` (per-asset fault tolerance), canonical/mobile-web-app meta tags, `aria-live="polite"` status announcements, `<noscript>` fallback, `#11131a` zero-white-flash boot, and global `window.__svErrors` recovery banner with `Copy Log` & `Reload`.
- **Master Lint, Leak Fixes & 30 / 60 / 100 / 165 FPS Optimization** — Fixed per-boat-per-frame `ctx.save()` leak (`58/58`, net diff `0`), fixed `Save.save()` → `Save.store()` in Streamer Mode, cached portal glows, chopper spotlight, NOS exhaust glow & full-screen vignette offscreen sprites, tuned water caustics stride, added zero-allocation 2P camera swap, throttled `SvClock` DOM updates (`20 Hz`) + dirty-checked `TorqueSpeedo`, guarded background-tab timers, and added **`Target FPS` (`30 / 60 / 100 [default] / 165 / Max`)** + adaptive **`sv-perf-low`** fallback keeping older machines ≥30 FPS.

---

## 23. v1.2.6 Audio Overhaul: Torque V3 Physical Acoustics & 1:1 IWI Helicopter AudioWorklet

- **Torque V3 Physical Combustion Acoustics (All Ground Vehicles)** — Rebuilt `TorqueV3` with exact 720° crankshaft firing-order tables (`Kestrel` unequal-length Boxer-4, `Tundra`/`Interceptor`/`Police` cross-plane 90° V8, `F1` 72° odd-fire V10, `Sabre` Group-B V8, `Hopper` 45° V-Twin, `Volpe` Inline-6, `Pikku` Inline-4, `FE3` dual-carrier SiC EV inverter), true logarithmic pitch lock (`1200 * log2(realRpm / refRpm)`), combustion-gated pink exhaust turbulence with per-cycle jitter, stereo Haas twin-exhaust widening, straight-cut prime-tooth gearbox howl, a 4-stage mastering chain (`lowshelf` → intake airbox `peaking` → collector rasp `peaking` → `2×` oversampled `WaveShaper` → throttle-butterfly `lowpass` → early-reflection slapback), hard-cut spark rev limiter (*BAP-BAP-BAP*), simulated turbo boost lag + `stu-tu-tu` BOV flutter, supercharger blower whine, and `5–7×` faster lazy synthesis (`63–384 ms` per car, `6.1 µs/frame` runtime).
- **1:1 IWI Procedural Helicopter Sound Engine (`HeliAudioV3` / `HeliProcessor` `AudioWorklet`)** — Sample-accurate 7-layer rotor synthesis (sub-bass chest thump, BVI blade-slap with per-blade jitter, asymmetric air whoosh, tail rotor buzz, dual-spool `N1`/`N2` turboshaft + combustion roar, gearbox whine, fuselage wind rush, `tanh` saturation) across all 4 airframe presets (`air1` Air-1 Tactical 4-Blade, `huey` UH-1 2-Blade Heavy Thump, `apache` AH-64 Twin-Turbine, `scout` MD500 5-Blade).
- **Live Spatial Doppler, Flybys & Airframe Routing** — Real-time radial velocity Doppler shift (`343 / (343 + radialV)`), camera-rotated stereo pan, distance air-absorption lowpass, ground effect, banking BVI slap, automatic chopper-to-preset routing (`chopper7` → `huey`, `chopper_pd` → `air1`, pursuit Heat ≥ 4 → `apache`), pure `HeliProcessor` handoff (silences legacy rotor buzz & competing `TorqueV3` turbine on player helicopters), `HeliAudioV3.triggerFlyby()`, and graceful non-Worklet fallback.

---

## 24. v1.2.7 Final Polish: Full Preview Systems Audio & Verified Production Release

- **100% Live Audio Parity in Main Menu, Attract & Climax Previews** — Unblocked `HeliAudioV3` (`chopper7` `huey` / `chopper_pd` `air1` & Doppler flybys), Police Cruiser / Interceptor sirens, and subtle climax NOS jet hiss during `G.state === 'attract'` at balanced attract levels.
- **Full 11-Vehicle Attract Showcase Roster** — Title-screen initial & cycling previews now include `f1`, `fe3`, `kestrel`, `sabre`, `police`, `interceptor`, `hopper`, `volpe`, `tundra`, `chopper7`, and `chopper_pd`.
- **Automatic Title-Screen Doppler Helicopter Flybys** — City previews and the `carbon_fiber_chaos` climax reel fire authentic overhead left↔right `IWI HeliProcessor` Doppler flybys, and leaving the title screen cleanly silences active helicopters.
- **Full Final Audit Green** — `12/12` automated test suites passing (`test_heli_v3.js` + `test_master_lint.js` + all 10 prior suites), `58/58` Canvas `save()/restore()` (`diff=0`), CSS `9/9` & `747/747`, `124` unique HTML IDs, `0` `debugger`/`console.log`, and headless Chrome zero uncaught JS exceptions.

---

## 25. v1.2.8 AAA Master UI Zero-Overlap Pass, 12-Hour Clock Default & 360° Verse Portal Overhaul

- **Zero-Overlap UI Verified Across 18 Desktop (`1280×720`) & Mobile (`844×390`) Screens** — Locked `#sv-clock` cleanly into its own reserved right header slot on Modes/Stats/Goals/Rallies/Garage/Settings/Controls (zero overlap with `CRED` pill or titles), stacked Settings `Language` buttons cleanly (zero squished copy), locked desktop Race HUD vertical column (`#h-tl` → `#h-pursuit` → `#h-race-pill`) and parked race chronometer neatly between timer and pace notes, hid the title-screen reel ticker during racing, built a responsive landscape phone title screen (`max-height: 500px`), and hid mobile race HUD clutter cleanly behind Pause.
- **12-Hour AM/PM Clock Default (Optional 24-Hour Military Time)** — `SvClock` now displays **12-hour AM/PM** by default across `LOCAL`, `WORLD (UTC)`, and `GAME` modes, with a live **`Clock Time Format` (`12-Hour` / `24-Hour`)** toggle in **Settings**.
- **360° Camera-Facing Volumetric Verse Portals & Consistent Transitions** — Upgraded portal rendering to a **6-layer camera-facing spherical-billboard vortex** (counter-rotating plasma arcs, 6 recessed spiraling depth rings shifted cleanly along the camera vector, 4 glowing spiral arms, hot `sparks` singularity core, pulsing ground contact ring) so portals **never turn flat from any 360° angle**. Hardened `doPortalWarp` (`destFi` / `tp` sanitization across City, Rally, GP, Custom & Online) and reset `car._px` / `car._py` immediately on warp & cross-map arrival so swept collision segments can never stretch across the map.

---

## 26. v1.2.9 Verse Portal 1.0s Loose Spline Exit & Entry Assist

- **1.0s Loose Spline Track Guide (`car.portalAssistT`)** — When deploying or exiting a Verse Portal (same-map or cross-map across `cmLaunch` and `startStage`), the driver briefly rides a smooth, fading loose spline (`w = pow(portalAssistT, 1.35)`) for **1.0 second** — easing steering input, preserving **100% of momentum**, aligning heading and velocity down the racing line, and gently centering off the walls before returning crisp full manual control immediately. Cleared automatically on `resetCar`.

---

## 27. v1.2.10 NOS Shift Brake Fix, Forward-Only Boost & Joy-Con Stick-Click NOS

- **Fixed `Shift` NOS Brake Conflict** — Removed `ShiftLeft` / `ShiftRight` from `KEYMAP` handbrake (`hb`) and 2P `readInput2P` handbrake bindings so holding **`Shift` for NOS never applies the brakes** in 1P or 2P (`Space` / `F` / `/` own handbrake).
- **Forward-Only Direction-Safe NOS** — `stepCar` now only engages `car.nosOn` while actively moving forward (`vf > 8`, `car.thr > 0.05`, not braking, and within forward slip cone), preventing accidental reverse, standstill, or sideways tank waste.
- **Joy-Con 1-Button-Per-Action (`Stick Click` = Primary `NOS`)** — On Joy-Con (`jc_l` / `jc_r`), pushing the **joystick inward (`L-CLICK` / `R-CLICK`)** is now the **first-priority `NOS` button** while going forward, **Top Face (`L-TOP` / `R-Y`)** switches Camera, and **`SL / SR`** fire pickups (or reset/alt-NOS when empty). Updated on-screen `svHintKey` labels to match.

---

## 28. v1.3.0 Restored 1:1 Portals, Mode-7 Bridge Tunnel, AAA Z-Buffered Rear Views & 4-Tier HD Graphics

- **Restored Voxel Sprite-Stack Portals + 1:1 Biome Center Windows** — Reverted to the sculpted 3D spiraling sprite-stack vortex mouth (`buildPortalVox` / `portalModel`) and added a cached live destination-biome mini window (Snow/Pines, Desert/Cacti, City/Neon, GP/Curbs, Forest) framed inside every standing portal mouth, with 7 color presets and shimmer flecks.
- **Seamless Mode-7 Einstein-Rosen Bridge Tunnel (`BridgeFX`)** — Hardware-accelerated 64-slice SNES Mode-7 perspective re-projection of the actual destination map aligned dead ahead along `car.a`, smoothly craning up into the exact 1:1 live top-down track with zero jump cut or black flash, and spawning the restored sprite-stack exit portal `52 px` **behind** the car's rear wing.
- **True Z-Buffered AAA `res: 3` Procedural Rear Chase Views** — Works automatically for every stock car, livery, damage state, and custom Dice Roll Builder vehicle (`0 KB` image bloat) with exact `1×1` projected pixels, top-key lighting, hole-fill, crisp 1 px outlines, contact shadow, and live LED tail/rain/lightbar glow halos.
- **4-Tier Graphics Quality (`Classic`, `HD-2`, `HD-3 OG`, `HD-4 Dither`)** — **`Classic`** stays an exact **`0 px` diff** match to original GitHub resolution (default). **`HD-2`** (`res: 2, sub: 4, normal, sharp`), **`HD-3 OG`** (`res: 3, sub: 4, normal, sharp`), and **`HD-4 Dither`** (`res: 4, sub: 4, dither, sharp`) add `4×` anti-stepping sub-slice interpolation, `outRes = rs` zero-drop voxel rendering, `RetroPostFX` micro-bloom + pixel post-pass (`Px 1 / Px 2` + `Smooth / Sharp`), and a live FPS watchdog auto-fallback below `28 FPS`.
- **Apex F1 High-Res Spec & Open Front Floor (`openFrontFloor`)** — Updated HD `Apex F1` proportions (`L: 35, wf: 26, wheelR: 2.8, wheelW: 4, track: 2, rwWidth: 4, rwHeight: 1`), sleek front-wing endplates, and optional open front floorpan so ground shows straight between the front tires, wishbones, nose, and front wing (toggleable in Vehicle Builder via **Open F1 Nose**; `FE3` keeps full ground-effect floorpan).
- **Non-Raceable Cop & Chopper Lock** — `police`, `chopper7`, and `chopper_pd` remain active as AI pursuit units (reserved for future Cop/Air modes) and are cleanly locked out of player Garage, 2P Split-Screen, Custom Mode, Builder modes, saved defaults, and race preview decks.
- **Mobile & Controller Polish** — Centered compact `TorqueSpeedo` at bottom-center on touch layouts (zero `TIMING` overlap) and updated `Joy-Con Sideways` Settings copy to match `L-Click/R-Click=NOS`, `SL/SR=Use Pickup`, `Top=Cam`.
- **GitHub README Showcase Slideshow** — Added `docs/showcase/` with 12 full-resolution captures, `portal.png` (all 8 angles & 7 presets), and auto-playing `speedverse_showcase.gif` embedded directly in `README.md`.

---

## 29. v1.3.1 Hybrid Cone Core Hole & Concave Bowl Portal System

- **1:1 Port of `PROC STACK PORTAL BUILDER HYBRID`** — Full Hybrid Cone + Concave Front Dish + Open See-Through Core Hole voxel portal engine with **8-stop color palettes** (`core`, `coreRing`, `mid`, `innerLip`, `outer`, `bright`, `sparks`, `glow`), **10 curated presets** (adds `Toxic Lime`, `Vaporwave Neon`, `Void Black/White`), curved mouth energy arms, and 40+ detached floating pixel sparks.
- **Per-Portal-Type Hybrid Shapes (`PORTAL_SHAPES`)** — All 11 in-game portal types (`verse`, `oneway`, `twoway`, `fasttravel`, `wormhole`, `speedrift`, `unstable`, `blackhole`, `toxic`, `vaporwave`, `voidgate`) now spawn actively using **all 10 curated palettes** with unique conical tapers, concave bowl depths, core-hole openings, arm counts, twist, flare, and spark density across entry, standing, and exit portals.
- **Optional 1:1 Portal Preview Window (`portalWindow` in Settings)** — Foreshortened destination-biome windows render cleanly inside the open `+X` concave dish (`sin(faceAng) >= 0.35`) with zero overflow at side-on or rear angles, and can now be toggled **On / Off** directly in **Settings → Portal Preview Window** (default **On**, reflected live in races and the menu portal preview).
- **`BridgeFX` — Experimental Master Seamless 2D/3D Hybrid Transfer System (`portalTransfer` in Settings)** — Driving through any portal executes a seamless **3-phase 2D → 3D → 2D transfer** (default **Hybrid 2D/3D**; toggleable to **Fast Flash** in Settings for legacy PCs): **Phase 1** zooms the departure frame straight into the portal iris (no jump cut), **Phase 2** flies through the active portal's 8-stop palette bands, `arms`/`twist`/`coneAmount`/`bowlDepth` spirals, **28 zero-alloc 3D perspective spark streaks**, and steering-linked **64-slice SNES Mode-7** road projection (while suppressing black `#loading` screens on cross-map jumps with an async `1.8 s` hold!), and **Phase 3** cranes up seamlessly to the live 1:1 top-down track keeping the **AAA Z-buffered rear chase views** intact.
- **Updated Showcase & `portal.png`** — Regenerated `docs/showcase/portal.png` (all 8 angles + all 10 presets), `04_portal_desert_to_snow.png`, `05_portal_snow_to_desert.png`, `06_mode7_bridge_tunnel.png`, `12_settings_4tiers.png`, and `speedverse_showcase.gif`.

---

<div align="center">

**Speedverse Light — Advance SP Edition v1.3.1** • *Iron Will Interactive (`gamedev44`)*

**[← Back to Main README](README.md)** · **[Download v1.3.1 Releases](https://github.com/IronWillInteractive/SPV_AVSP/releases/latest)**

</div>
