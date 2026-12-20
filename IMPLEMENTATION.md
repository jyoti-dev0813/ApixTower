# APEX MOTORS implementation checklist

Fictional brand site for the SHIVONIX portfolio. The vehicle is a procedural studio model, not a production scan. Specifications and prices are illustrative.

## Phase 1 — Setup, branding, design system

- [x] Next.js App Router, TypeScript, Tailwind CSS
- [x] Syne and Outfit, matte black, graphite, silver, electric blue
- [x] Shared shell, navigation, footer credit: Designed & Developed by SHIVONIX
- [x] Typed catalogue and option modules kept separate for a future Supabase client

## Phase 2 — Cinematic 3D hero

- [x] Procedural hypercar with clearcoat paint, wheels, canopy, wing and light blade
- [x] Studio lighting, environment reflections, contact-style floor, shadows
- [x] Mouse drag orbit, scroll-driven camera and vehicle yaw
- [x] Hero copy: POWER HAS A NEW DIMENSION.
- [x] Explore APEX and Configure Your Car
- [x] Labelled as procedural geometry

## Phase 3 — Configurator

- [x] Full-screen studio with drag rotate, wheel zoom and zoom buttons
- [x] Paint, wheel design, wheel finish, interior, headlights, environment, camera
- [x] Materials and wheel geometry update on the model
- [x] Summary with illustrative price
- [x] Reset, save on this device, shareable query string

## Phase 4 — Shaders, postprocessing, motion

- [x] GLSL floor distortion and energy ring
- [x] Bloom, vignette, and depth of field on the high-quality hero
- [x] Particles, mouse light, 3D APEX wordmark, hotspots
- [x] GSAP ScrollTrigger chapters with Lenis
- [x] Magnetic controls, custom cursor, scroll progress, page fade, tilt cards, spec counters
- [x] Gallery displacement shader

## Phase 5 — Catalogue and vehicle pages

- [x] Search, category filters, sort
- [x] Six fictional vehicles
- [x] Detail pages with studio preview and illustrative specifications

## Phase 6 — Performance, technology, gallery, contact

- [x] Performance study with animated counters and a comparison table
- [x] Technology tabs and schematic
- [x] Studio-frame gallery with fullscreen viewing
- [x] Enquiry form with validation
- [x] Honest unsent state when no backend is connected

## Phase 7 — Responsive pass and verification

- [x] Desktop configurator panel and touch layout with the controls kept on screen
- [x] Reduced quality path for narrow screens and reduced motion
- [x] WebGL fallback silhouette
- [x] Dynamic import of scenes, paused frames when the hero is off screen
- [x] Typecheck clean
- [x] Browser pass: hero, configurator URL updates, reset, catalogue filter, form, gallery, technology, performance, vehicle page

Verified in the browser on the dev server. The studio model remains an intentional prototype: reflective paint, a light blade, a wing and wheels, not a photoreal scan.
