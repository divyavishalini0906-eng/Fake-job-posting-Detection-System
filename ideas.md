# Fake Job Posting Detection System — Design Direction

## Approach 1
- **Theme Name:** Signal Glass
- **Very Brief Intro:** A dark, high-contrast security operations aesthetic where translucent panels, electric cyan signals, and red threat markers make AI verification feel immediate and controlled. The tone is precise, vigilant, and built for trust.
- **Probability:** 0.06

## Approach 2
- **Theme Name:** Trust Ledger
- **Very Brief Intro:** A light editorial SaaS direction pairing warm paper tones with indigo ink, audit-trail lines, and restrained green/red status colors. The experience feels transparent, calm, and evidence-led rather than alarmist.
- **Probability:** 0.08

## Approach 3
- **Theme Name:** Blue Hour Protocol
- **Very Brief Intro:** A deep midnight-blue product world with violet atmosphere, soft cyan glows, and dimensional glass interfaces that echo modern cybersecurity consoles. It frames job verification as a quiet, intelligent layer of protection.
- **Probability:** 0.03

## Chosen Direction: Signal Glass

### Design Movement
Neo-futurist information design with glassmorphism and cybersecurity command-center cues. The visual language uses a dark field as a stage for evidence, signal, and verification rather than decoration.

### Core Principles
1. **Evidence before spectacle:** every glow, badge, chart, and visual accent should clarify a verification action or signal a confidence state.
2. **Layered depth:** use translucent surfaces, thin borders, optical blur, and realistic shadows to create a tactile dashboard that feels spatial without becoming cluttered.
3. **Asymmetric command layout:** break the page into a left-led narrative spine and offset dashboard modules, avoiding a generic centered SaaS hero.
4. **Red is a warning, green is earned:** threat markers and verified states should be scarce, highly legible, and semantically consistent.

### Color Philosophy
The base is an ink-blue black that lets the interface feel like a quiet monitoring room. Ultraviolet and electric blue are used as directional light rather than a blanket gradient; mint-green is reserved for verified states; coral-red is reserved for fraud warnings. Soft periwinkle text and low-alpha white borders keep the interface readable while preserving the glass effect.

### Layout Paradigm
A split-screen, editorial-command composition. The hero starts with a narrow eyebrow and oversized headline on the left, while a large elevated analysis console occupies the right and slightly drifts beyond the container edge. Lower sections alternate between wide data bands, offset content blocks, and horizontally scrolling listing rows to create a guided scan rather than a repeated card grid.

### Signature Elements
- **Signal rail:** a recurring thin cyan rule with a glowing node marks the path from upload to decision.
- **Threat/Trust chips:** compact status pills use icon + label + confidence score, echoing a verification ledger.
- **Orbiting job cards:** small floating cards rotate and drift around the hero dashboard, suggesting a continuous stream of incoming postings.

### Interaction Philosophy
Interactions feel like verification, not gamification. Uploading a job posting changes the console from idle to scanning, then resolves into a clear risk score and highlighted evidence. Hover states expose provenance lines and confidence labels; buttons respond with a crisp press scale and a short signal sweep. Placeholder actions use a toast rather than pretending a backend exists.

### Animation
Use short 180–260ms ease-out transitions for controls and cards. The hero console can have a slow, low-amplitude float and a moving scan line, while chart strokes reveal with a staggered 40ms cadence. Keep all motion on transform and opacity where possible, and disable non-essential drift and scan animations under `prefers-reduced-motion`. Avoid bouncing or perpetual high-energy motion.

### Typography System
Use **Space Grotesk** for display and interface labels, with **DM Sans** for readable body copy. Headlines use tight tracking, a heavy weight, and occasional line breaks that feel authored. Labels use uppercase microtype with generous letter spacing. Body copy stays at 15–18px with relaxed line height and a cool slate tint.

### Brand Essence
**The verification layer for people who cannot afford to trust a job posting blindly.** Personality: vigilant, lucid, protective.

### Brand Voice
Headlines are direct and evidence-led; CTAs are verbs that reduce uncertainty; microcopy sounds like a calm analyst, never a panic alert.

Example lines:
- “Trust the signal, not the salary.”
- “Run the posting through a second set of eyes.”

### Wordmark & Logo
A compact shield mark made from two offset brackets that form a check at the center, suggesting both a protected perimeter and a verified decision. The logotype pairs a bold word “signal” with a lighter “/guard” suffix in spaced uppercase; the symbol should stand alone in navigation and favicon contexts.

### Signature Brand Color
**Signal Cyan — #6DE7F2.** It is bright enough to read as an active system signal against ink-blue, but softer and more human than a pure neon cyan. It owns the transition between cybersecurity precision and job-seeker empathy.

### Implementation Notes
- Default to a dark theme and use high-contrast semantic text tokens.
- Keep the hero visually prominent with a generated transparent shield/logo asset and a generated abstract security field, then use CSS-built dashboard surfaces for crisp and editable UI.
- Use realistic sample analytics and listing states only as interface examples; do not imply real customer reviews, ratings, or endorsements.
- Preserve a responsive narrative: on smaller screens, the dashboard follows the headline and floating cards become a horizontal signal strip.


## Revised Direction: Concrete 3D / Signal Guard 2.0

The previous Signal Glass treatment is superseded for this revision. The new visual target is **realistic 3D product visualization** rather than an abstract neon/glass interface.

### Design Movement
Contemporary industrial product visualization blended with editorial cybersecurity UX. Think a premium physical security appliance rendered in a studio: dimensional, tactile, grounded, and believable.

### Color Philosophy
Move away from cyan/purple as the dominant identity. The stage becomes warm off-white and graphite, with cobalt blue as the system accent, safety orange for fraud warnings, and a restrained mint for verified states. Dark graphite is used for the console and text; light surfaces make the 3D objects feel like physical objects on a desk instead of floating holograms.

### Composition
The hero should show a large photorealistic 3D shield / verification device and floating job documents with believable cast shadows, perspective, and material separation. The interface overlays should read like product annotations attached to a physical object, not like a translucent sci-fi HUD.

### Interaction
Keep scan states and evidence panels, but use tactile affordances: heavier shadows, solid surfaces, small press feedback, and clean status chips. The page should feel like operating a well-designed instrument.

### Signature Elements
A faceted cobalt shield, orange anomaly markers, physical paper/document cards, and a thin calibration line that passes through the page as a measurement motif.

### Brand Voice
Direct and practical: “Check the signal before you check the salary.” “A real company leaves a real trail.”


## Aesthetic Palette Revision: Rosewood / Sage / Parchment

The palette is shifting from bright cobalt dominance to a softer editorial system that complements the 3D renders: parchment backgrounds, deep aubergine typography, muted rosewood buttons, sage verification states, and terracotta warnings. Cobalt remains only as a restrained system signal inside the 3D product and select data accents, so the interface feels curated and aesthetic without losing its cybersecurity function.


## Human-Centered 3D Revision: The Handoff

The hero becomes a quiet editorial scene rather than a dashboard showcase: a confident professional woman in a tailored cobalt-and-ivory outfit extends a physical resume toward the viewer across a warm studio desk. The detection system is present as a small physical review card and annotation on the document, not as a wall of floating HUD panels. The emotional idea is simple: before a person hands over their time and trust, Signal Guard helps them inspect what is real.

The composition uses generous negative space for editable HTML headline text, a low camera angle, human gesture, realistic material shadows, and a restrained rosewood / sage / parchment palette. The hero console is reduced to a compact side annotation so the woman and resume remain the focal point.
