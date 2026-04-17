# Design System Strategy: The Luminescent Void

## 1. Overview & Creative North Star
The Creative North Star for this design system is **"Hyper-Spatial Synthesis."** 

In an era of generic Web3 templates, this system rejects the "flat card" aesthetic in favor of a deep, multi-dimensional workspace that feels like a high-end command deck. We are moving away from the rigid, boxed-in layouts of the past and toward a high-end editorial experience that feels both cinematic and functional. 

The system achieves a premium feel through **Intentional Asymmetry**—where elements are not always perfectly centered but instead balanced through visual weight and light—and **Overlapping Composition**, where 3D-inspired elements break the container's bounds to create a sense of infinite depth.

## 2. Colors & The Photonic Philosophy
The color palette is built on a foundation of "Deep Space" neutrals pierced by "Photonic" accents. We use high-energy neon tokens to guide the user's eye through the dark interface.

*   **Primary (#99f7ff):** Our "Neon Blue" pulse. Used for critical actions and brand-defining moments.
*   **Secondary (#2ff801):** Our "Neon Green" signal. Used for success states, growth metrics, and secondary interactive layers.
*   **The "No-Line" Rule:** To maintain a premium, seamless aesthetic, designers are **prohibited from using 1px solid borders** for sectioning. Structural boundaries must be defined through:
    *   **Tonal Shifts:** Transitioning from `surface` to `surface-container-low`.
    *   **Negative Space:** Using the spacing scale to create "islands" of content.
*   **Surface Hierarchy & Nesting:** Treat the UI as physical layers of smoked glass. 
    *   Use `surface-container-lowest` for the deepest background.
    *   Nest `surface-container-high` elements within to create a "lifted" interactive area.
*   **The Glass & Gradient Rule:** For floating elements, use a semi-transparent `surface-variant` with a `backdrop-filter: blur(20px)`. Main CTAs should utilize a subtle linear gradient from `primary` to `primary-container` (at 45 degrees) to provide a "soul" that flat hex codes cannot achieve.

## 3. Typography: Geometric Precision
The typography system pairs the technical rigidity of Space Grotesk with the humanistic clarity of Manrope.

*   **Display & Headlines (Space Grotesk):** These are our "Statement" tokens. Use `display-lg` and `headline-lg` with tight letter-spacing (-2%) to create an authoritative, tech-forward editorial look.
*   **Body & Titles (Manrope):** We use Manrope for all functional reading. Its geometric yet open counters ensure legibility against high-contrast dark backgrounds.
*   **Hierarchy as Identity:** Use a dramatic scale contrast. A `display-lg` headline should often sit adjacent to a `label-md` metadata point, skipping the middle sizes to create a sophisticated, high-fashion layout.

## 4. Elevation & Depth: Tonal Layering
Depth is not a shadow; it is a relationship between light and dark.

*   **The Layering Principle:** Avoid the "drop shadow" tool. Instead, "stack" surface tiers. Place a `surface-container-highest` card atop a `surface-container-lowest` background. The contrast in value provides all the separation required for a clean, futuristic look.
*   **Ambient Shadows:** If an element must float (like a 3D asset or a modal), use an "Ambient Glow" rather than a shadow. Use a diffused blur (40px+) with the shadow color set to `surface-tint` at 6% opacity.
*   **The Ghost Border:** If accessibility requires a container edge, use the "Ghost Border" technique: a 1px stroke using `outline-variant` at 15% opacity. This defines the shape without interrupting the visual flow.
*   **Glassmorphism:** Apply a 1px inner highlight (top-left) using `on-surface` at 10% opacity to "catch the light" on the edge of glass containers.

## 5. Components

### Buttons
*   **Primary:** Solid `primary` background with `on-primary` text. Apply a subtle outer glow using `primary_dim` on hover.
*   **Secondary:** Ghost style. No background, `outline-variant` (Ghost Border), with `primary` text.
*   **Tertiary:** Text only in `secondary` color, paired with a custom "bracket" icon to emphasize the tech aesthetic.

### Cards & Lists
*   **Rule:** Zero dividers. 
*   **Cards:** Use `surface-container-low`. On hover, transition to `surface-container-high` and apply a `primary` top-border of 2px to signal interactivity.
*   **Lists:** Separate list items with 16px of vertical padding (`md` spacing) and a background shift rather than a line.

### Input Fields
*   **State-driven:** Use `surface-container-highest` as the base. Upon focus, the bottom edge should illuminate with a 2px `primary` line, accompanied by a soft `primary_dim` glow.
*   **Labels:** Always use `label-md` in `on-surface-variant` for a muted, professional feel.

### Chips & Badges
*   **Visuals:** Use `surface-variant` with high rounding (`full`). For "active" Web3 states, use a pulsing dot of `secondary` (Neon Green) next to the text.

### Tooltips
*   **Style:** High-contrast `inverse-surface` with `inverse-on-surface` text. Apply a sharp `sm` corner radius to maintain the geometric feel.

## 6. Do's and Don'ts

### Do:
*   **Embrace Asymmetry:** Place hero text on the left and a floating 3D element overlapping the right-third of the container.
*   **Use Motion as Feedback:** Elements should "drift" slightly on scroll (parallax) to emphasize the 3D nature of the system.
*   **Prioritize Breathing Room:** Use large margins to allow the "Luminescent Void" to feel premium.

### Don't:
*   **Don't use pure white (#FFFFFF):** Always use `on-background` or `on-surface` to avoid harsh eye strain in dark mode.
*   **Don't use 100% Opaque Borders:** This destroys the "Glassmorphism" effect and makes the UI feel like a standard template.
*   **Don't Over-Glow:** Neon accents are powerful. If everything glows, nothing is important. Use `primary` and `secondary` sparks sparingly.