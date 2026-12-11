---
name: Mente Serena
colors:
  surface: '#f8f9fa'
  surface-dim: '#d9dadb'
  surface-bright: '#f8f9fa'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f3f4f5'
  surface-container: '#edeeef'
  surface-container-high: '#e7e8e9'
  surface-container-highest: '#e1e3e4'
  on-surface: '#191c1d'
  on-surface-variant: '#464555'
  inverse-surface: '#2e3132'
  inverse-on-surface: '#f0f1f2'
  outline: '#777587'
  outline-variant: '#c7c4d8'
  surface-tint: '#4d44e3'
  primary: '#3525cd'
  on-primary: '#ffffff'
  primary-container: '#4f46e5'
  on-primary-container: '#dad7ff'
  inverse-primary: '#c3c0ff'
  secondary: '#b90538'
  on-secondary: '#ffffff'
  secondary-container: '#dc2c4f'
  on-secondary-container: '#fffbff'
  tertiary: '#684000'
  on-tertiary: '#ffffff'
  tertiary-container: '#885500'
  on-tertiary-container: '#ffd4a4'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e2dfff'
  primary-fixed-dim: '#c3c0ff'
  on-primary-fixed: '#0f0069'
  on-primary-fixed-variant: '#3323cc'
  secondary-fixed: '#ffdadb'
  secondary-fixed-dim: '#ffb2b7'
  on-secondary-fixed: '#40000d'
  on-secondary-fixed-variant: '#92002a'
  tertiary-fixed: '#ffddb8'
  tertiary-fixed-dim: '#ffb95f'
  on-tertiary-fixed: '#2a1700'
  on-tertiary-fixed-variant: '#653e00'
  background: '#f8f9fa'
  on-background: '#191c1d'
  surface-variant: '#e1e3e4'
typography:
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 26px
    fontWeight: '700'
    lineHeight: 32px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 22px
    fontWeight: '600'
    lineHeight: 28px
    letterSpacing: -0.015em
  headline-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 24px
    letterSpacing: -0.01em
  title-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 16px
    fontWeight: '600'
    lineHeight: 22px
  title-md:
    fontFamily: Inter
    fontSize: 15px
    fontWeight: '600'
    lineHeight: 20px
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  body-sm:
    fontFamily: Inter
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 18px
  label-lg:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 18px
  label-md:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.01em
  label-sm:
    fontFamily: Inter
    fontSize: 11px
    fontWeight: '600'
    lineHeight: 14px
    letterSpacing: 0.03em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  gutter: 1rem
  margin: 1.25rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2rem
---

## Brand & Style

This design system embodies **Calm Productivity**—a welcoming, low-noise aesthetic tailored for a Portuguese-language Brain Dump and AI-powered To-Do List mobile application. It blends **Minimalism** with **Modern** softness, stripping away visual clutter so users can offload scattered thoughts and transform them into structured, manageable actions without cognitive overwhelm.

The target audience includes Portuguese-speaking professionals, students, and creatives who experience decision fatigue and mental clutter. The interface should evoke **clarity, relief, and gentle momentum**—feeling like a quiet, well-lit desk rather than an urgent, demanding dashboard. Generous whitespace, soft off-white surfaces, and restrained color accents ensure that only what needs attention right now stands out.

## Colors

The palette is built on a calm, light-first foundation that prioritizes legibility and emotional ease:

- **Backgrounds & Surfaces:** The primary app canvas uses a soft off-white (`#F8F9FA`), paired with a slightly deeper neutral (`#F4F5F7`) for secondary containers, grouped sections, and recessed input areas. Active task cards and elevated sheets sit on crisp white (`#FFFFFF`) to create effortless separation.
- **Primary Action (`#4F46E5`):** Deep indigo anchors primary CTAs, active navigation states, and AI-powered actions (such as "Organizar com IA"). It conveys focus and intelligence without feeling harsh.
- **Priority Accents:** Warm coral (`#F43F5E`) signals high-priority or urgent tasks, while amber (`#F59E0B`) indicates medium-priority items. Both are used sparingly—primarily in small priority indicators, left-edge accents, or compact chips—to avoid visual noise.
- **Completed & Success (`#10B981`):** Emerald green is reserved for completed task checkboxes, positive feedback, and streak/progress indicators, rewarding user momentum.
- **Text & Borders:** Primary text uses deep slate (`#111827`) for high contrast, secondary metadata uses muted slate (`#6B7280`), and subtle card borders use `#E5E7EB` at low opacity.

## Typography

The typographic pairing combines **Plus Jakarta Sans** for headings and **Inter** for body copy and UI labels. Plus Jakarta Sans brings a soft, geometric warmth that makes greetings, section headers, and empty states feel approachable, while Inter provides crisp, neutral legibility for dense task lists, timestamps, and AI-generated summaries.

Both typefaces offer complete support for Portuguese diacritics (`ç`, `ã`, `õ`, `á`, `é`, `ê`, `ó`, `ú`), ensuring clean rendering without awkward kerning. Generous line heights (1.4x–1.5x for body text) prevent cramped reading during brain-dump sessions. On mobile viewports, `headline-lg-mobile` (26px) replaces `headline-lg` (32px) to preserve comfortable breathing room above the fold.

## Layout & Spacing

This design system uses a **mobile-first fluid grid** that prioritizes generous whitespace and effortless thumb reachability.

- **Mobile (< 640px):** A 4-column fluid grid with `1rem` (16px) gutters and `1.25rem` (20px) outer margins. Task cards and brain-dump inputs span all 4 columns, while quick-filter chips and summary metrics can sit in 2-column pairs.
- **Tablet (640px – 1024px):** Expands to an 8-column fluid grid with `1.5rem` (24px) outer margins, allowing side-by-side layouts such as a persistent Brain Dump panel next to the organized To-Do list.
- **Desktop (> 1024px):** A 12-column centered layout capped at a comfortable reading width (max 960px) to maintain the calm, focused atmosphere.

The spacing rhythm relies on `space-md` (16px) for internal card padding and `space-sm` (8px) to `space-md` (16px) between stacked task items, ensuring each thought has visual breathing room.

## Elevation & Depth

Visual hierarchy is achieved through a combination of **tonal layers**, **low-contrast outlines**, and **soft ambient shadows**:

- **Tonal Layers:** The base canvas (`#F8F9FA`) sits beneath crisp white (`#FFFFFF`) task cards, creating natural separation without heavy drop shadows. Recessed areas—such as the Brain Dump text input or completed task sections—use `#F4F5F7`.
- **Low-Contrast Outlines:** Cards and inputs carry a subtle `1px` border (`#E5E7EB`) to define edges cleanly on bright screens.
- **Ambient Shadows:** Elevated elements (floating action buttons, bottom sheets, and active drag-and-drop cards) use extra-diffused, low-opacity shadows tinted with cool slate (`0 4px 20px rgba(17, 24, 39, 0.05)`). Harsh, dark shadows are avoided to preserve the airy, low-noise aesthetic.

## Shapes

The shape language is **Rounded** (`roundedness: 2`), softening every interaction to reinforce the calm, welcoming tone:

- **Cards & Containers:** Use `1rem` (16px) corner radius (`rounded-lg`), giving task cards and AI summary blocks a friendly, tactile presence.
- **Buttons & Inputs:** Use `0.75rem` (12px) corner radius, balancing structure with softness.
- **Chips & Badges:** Use full pill rounding (`9999px`) for priority tags, category chips, and status indicators.
- **Checkboxes:** Use `0.375rem` (6px) rounded squares rather than sharp 90-degree corners.

## Components

All components follow the 12px/16px corner radius hierarchy, `#4F46E5` primary accent, and generous internal padding:

- **Buttons:** Primary buttons use `#4F46E5` fill with white text, `12px` radius, and `12px 20px` padding. Secondary/ghost buttons use transparent backgrounds with `#4F46E5` or `#374151` text and subtle `#F4F5F7` hover/press states.
- **Chips:** Pill-shaped (`9999px`) with `label-md` typography. Priority chips use 10% tinted backgrounds (`#F43F5E` tint for *Alta*, `#F59E0B` tint for *Média*) with matching full-saturation text.
- **Lists & Task Rows:** Single-line or two-line rows inside `#FFFFFF` cards (`16px` radius, `1px` `#E5E7EB` border). Include a leading checkbox, task title (`title-md`), optional due date/category (`body-sm`), and a subtle trailing priority dot.
- **Checkboxes & Radio Buttons:** `20px × 20px` with `6px` radius and a `1.5px` `#D1D5DB` border. When checked, they transition smoothly to `#10B981` (emerald) with a crisp white checkmark, and the associated task title dims with a subtle strikethrough.
- **Input Fields:** `#F4F5F7` background, `12px` radius, `1px` transparent border that shifts to `#4F46E5` on focus.
- **Brain Dump Input Bar:** A prominent, multi-line `#FFFFFF` card (`16px` radius) with placeholder text in Portuguese (*"Esvazie sua mente aqui..."*), paired with a microphone icon for voice-to-text and an indigo AI sparkle button (*"Organizar"*) to convert raw thoughts into structured tasks.
- **AI Task Suggestion Card:** A `#FFFFFF` card with a subtle `#4F46E5` tinted border (`rgba(79, 70, 229, 0.2)`), displaying AI-parsed subtasks and suggested priorities with one-tap *Aceitar* (Accept) or *Editar* (Edit) actions.