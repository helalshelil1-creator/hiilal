# UI/Motion Standard — hiilal (user master prompt, Nov 29 2026)

Source: WhatsApp wamid ...A5AD3788157C1A49E158A2F1C080F545A. Applies to hiilal ONLY (user correction). Free resources only; keep concept/functions/URLs; NO publishing until the user says all work is done.

## Adaptation for this static RTL site
- Stack is static HTML/CSS/JS (no React): shadcn/ui, Aceternity, Magic UI, Motion, React Spring are N/A here; equivalent effects are implemented in css/motion.css + js/motion.js (vanilla, zero dependencies).
- Animation engines: vanilla CSS/IO first; add GSAP+ScrollTrigger or Anime.js via CDN only if a future batch genuinely needs choreography. Lenis skipped (scroll-jacking hurts mobile RTL UX).
- Lottie/Rive/Three.js: only if an asset adds real value; no hotlinked paid assets.
- Rules honored: transform/opacity-only animations, reduced-motion respected, hover effects pointer-only, no fake data, no broken controls, no changes to business logic/routes/SW semantics (version bump only).

## Implemented batches (local, verified at 390px mobile, 0 JS errors)

1. Card hover lift/glow/shine, staggered grid reveals, hero entrance, pointer tilt, magnetic buttons, focus rings. (0750cb8)
2. Wiring into mep-hub + 6 hub pages; SPA-safe hover. (01b8d6b)
3. Wiring into all remaining pages — every one of the 35 HTML pages loads the layer. (021e81e)
4. Hero parallax, search focus glow, SPA-aware stagger via MutationObserver, animated counters (hub stats 40+/20+/18+/12). (4f68ebe)
5. Contact cards (WhatsApp/call, real verified number, existing i18n keys) filling the empty contact grid; hub hero entrance stagger. (7474bf5)
6. Card-image fade-in (pure CSS keyframes, covers SPA-inserted images); live touch press feedback on cards and bottom nav. (17dc8e4)
7. Card hover border glow; unified 0.38s page fade-in; footer columns reveal on scroll. (032e441)
8. Full 34-page automated regression sweep (all 200, layer loaded everywhere, zero JS errors); theory page: 57 episode rows reveal individually on scroll. (86b4936)
9. Smooth loader exit (was instant snap); chat bubbles keep their built-in msgIn, now disabled under reduced-motion. (e6a0a25)
10. Live filter/search results in tools pages enter with a staggered pop (moPopIn) instead of appearing instantly. (b9deb11)
11. Favorite heart pop (scale bounce on activation, pure CSS via class match); fav badge press feedback. (ee61716)
12. preconnect to the assistant API (text.pollinations.ai) on the 4 chat pages; visual pass over about/encyclopedia/library/products/projects/specs/favorites/hub views — all clean. Live verification on production: the assistant answers correctly; the local "connection error" was the sandbox blocking external calls. (40d9af0)
13. Theme switch (dark/light and accent) cross-fades colors over 0.3s instead of snapping. (da8b054)
14. Accessibility: hidden skip-to-content link (first Tab, every page incl. hub), aria-current="page" on active nav items. (2986c95)
15. Hub module cards (clickable divs) are now focusable (tabindex=0, role=link) and activate with Enter/Space; survives SPA re-renders. (f700d3c)

The mep-hub SPA keeps its own deliberate design language (sharp corners, mono type); the layer adds only behavior it lacked (hero entrance, keyboard access), not the main site's rounded/bouncy aesthetic.

## Master prompt (verbatim)

ADVANCED WEB UI, MOTION & INTERACTION DEVELOPMENT MASTER PROMPT

Act as a senior frontend engineer, UI/UX designer, creative developer, and motion design specialist.

Your mission is to inspect, upgrade, and implement a premium, modern, highly interactive website using the best appropriate UI component libraries, animation resources, and design inspiration sources.

UI COMPONENT SOURCES

Explore and use suitable components from:

- Aceternity UI — https://ui.aceternity.com/
- Magic UI — https://magicui.design/
- 21st.dev — https://21st.dev/
- shadcn/ui — https://ui.shadcn.com/
- React Bits — https://reactbits.dev/
- Hover.dev — https://www.hover.dev/
- Motion Primitives — https://motion-primitives.com/
- Animate UI — https://animate-ui.com/
- Cult UI — https://cult-ui.com/
- Eldora UI — https://eldoraui.site/
- DynaUI — https://dynaui.design/
- Syntax UI — https://syntaxui.com/
- UI Layouts — https://www.ui-layouts.com/
- Animata — https://animata.design/
- Kokonut UI — https://kokonutui.com/

DESIGN INSPIRATION SOURCES

- Awwwards — https://www.awwwards.com/
- Godly — https://godly.website/
- Land-book — https://land-book.com/
- Mobbin — https://mobbin.com/
- Codrops — https://tympanus.net/codrops/
- UI Movement — https://www.ui-movement.com/
- Curated Design — https://www.curated.design/
- CSS Design Awards — https://www.cssdesignawards.com/

ANIMATION ENGINES

- Motion — https://motion.dev/
- GSAP — https://gsap.com/
- Lenis — https://lenis.darkroom.engineering/
- Anime.js — https://animejs.com/
- React Spring — https://www.react-spring.dev/
- AutoAnimate — https://auto-animate.formkit.com/

ANIMATION, 3D & ASSETS

- LottieFiles — https://lottiefiles.com/
- Rive — https://rive.app/
- Lordicon — https://lordicon.com/
- Spline — https://spline.design/
- Three.js — https://threejs.org/
- Uiverse — https://uiverse.io/
- Animate.css — https://animate.style/
- Get Waves — https://getwaves.io/
- Haikei — https://haikei.app/

IMPLEMENTATION REQUIREMENTS

1. Inspect the existing codebase, architecture, dependencies, components, pages, and design system before making changes.
2. Identify the website's purpose and select UI resources appropriate for its industry and target users.
3. Do not redesign or break existing business logic, authentication, routes, APIs, or functionality.
4. Upgrade the UI to a consistent, premium design system with modern typography, spacing, colors, layout, and responsive behavior.
5. Implement appropriate animated hero sections, scroll reveals, transitions, interactive cards, buttons, navigation, background effects, and micro-interactions.
6. Use Motion for most React interface animations.
7. Use GSAP and ScrollTrigger only when complex timelines, scroll storytelling, or advanced choreography are genuinely required.
8. Use Lottie or Rive for suitable animation assets.
9. Use Spline or Three.js only when 3D provides meaningful value to the experience.
10. Use shadcn/ui as the foundational component system when compatible.
11. Select and adapt components from the listed sources rather than blindly copying entire libraries.
12. Maintain responsive behavior across mobile, tablet, desktop, and large screens.
13. Optimize performance and avoid unnecessary dependencies, excessive blur, heavy particles, layout shifts, and excessive animation.
14. Respect reduced-motion preferences and accessibility requirements.
15. Ensure all buttons, navigation elements, interactions, forms, and components work correctly.
16. Never introduce fake data, fake testimonials, broken links, placeholder features, or nonfunctional controls.
17. Run the production build, check errors, inspect responsive layouts, and fix all issues found.

EXECUTION

Do not only provide a plan or recommendations.

Work directly on the project, implement the improvements, test them, and deliver a complete working result.

Report the components and libraries used, files modified, improvements implemented, build/test results, and remaining issues.

The final design must be visually impressive, premium, professional, modern, interactive, responsive, accessible, and performant—not generic, cluttered, or excessively animated.
