# UI/Motion Standard — hiilal (user master prompt, Nov 29 2026)

Source: WhatsApp wamid ...A5AD3788157C1A49E158A2F1C080F545A. Applies to hiilal ONLY (user correction). Free resources only; keep concept/functions/URLs; NO publishing until the user says all work is done.

## Adaptation for this static RTL site
- Stack is static HTML/CSS/JS (no React): shadcn/ui, Aceternity, Magic UI, Motion, React Spring are N/A here; equivalent effects are implemented in css/motion.css + js/motion.js (vanilla, zero dependencies).
- Animation engines: vanilla CSS/IO first; add GSAP+ScrollTrigger or Anime.js via CDN only if a future batch genuinely needs choreography. Lenis skipped (scroll-jacking hurts mobile RTL UX).
- Lottie/Rive/Three.js: only if an asset adds real value; no hotlinked paid assets.
- Rules honored: transform/opacity-only animations, reduced-motion respected, hover effects pointer-only, no fake data, no broken controls, no changes to business logic/routes/SW semantics (version bump only).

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
