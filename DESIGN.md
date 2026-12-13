---
name: "Kusa Labor"
description: "Minimal, edgy, and sophisticated labor-ledger design system inspired by the earnest daily-quest world of Chiikawa."
---

## Overview

**Kusa Labor** pairs bright, toned-up pink-apricot surfaces (`#FFF8F6` / `#FFFFFF`) with cheerful, refreshing game accents—rose-coral (`#C93654`), soft peach-blush (`#FFE8E2`), fresh sprout-mint (`#0B8043`), and honey-apricot gold (`#FFD86B`)—all framed by clean hand-drawn cocoa-ink borders (`#3B2B23`).

- **Brand Personality:** Bright, toned-up, sweet, and crisp.
- **Target Audience:** Fans and makers who want an uplifting, soft pink-apricot daily quest manager with charming hand-drawn character energy.
- **Design Style:** Toned-up pink-apricot hand-inked — luminous peach-milk surfaces, pure white cards, crisp cocoa-ink marker borders, and lively coral-apricot accents.

## Colors

Luminous pink-apricot (`#FFF8F6`) and pure white (`#FFFFFF`) surfaces create a bright, toned-up peach-blossom canvas. Lively rose-coral (`primary`) drives primary actions, honey-apricot gold (`secondary-container`) highlights coins, fresh sprout-mint (`weeding`) marks daily weeding tasks, and soft peach-blush (`surface-variant`) fills character speech bubbles.

```yaml
colors:
  coin-gold: "#FFD86B"
  wood-tan: "#F2D5CC"
  weeding: "#0B8043"
  weeding-container: "#D8F8E5"
  on-weeding-container: "#07542C"
  subjugation: "#C93654"
  subjugation-container: "#FFE4E8"
  on-subjugation-container: "#7A0D25"
  success: "#0B8043"
  on-success: "#FFFFFF"
  light:
    primary: "#C93654"
    on-primary: "#FFFFFF"
    primary-container: "#FF8593"
    on-primary-container: "#3B0912"
    secondary: "#9E5118"
    on-secondary: "#FFFFFF"
    secondary-container: "#FFD86B"
    on-secondary-container: "#3B2B23"
    tertiary: "#007A58"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#B8F5DD"
    on-tertiary-container: "#003827"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#FFF8F6"
    on-background: "#3B2B23"
    surface: "#FFF8F6"
    surface-dim: "#FAD1C9"
    surface-bright: "#FFFFFF"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#FFF0EE"
    surface-container: "#FFE9E5"
    surface-container-high: "#FFE2DD"
    surface-container-highest: "#FFDAD4"
    on-surface: "#3B2B23"
    surface-variant: "#FFE8E2"
    on-surface-variant: "#5C433E"
    outline: "#8A6D68"
    outline-variant: "#F2CBC4"
    inverse-surface: "#FFFFFF"
    inverse-on-surface: "#3B2B23"
    inverse-primary: "#C93654"
  dark:
    primary: "#FFB3B3"
    on-primary: "#650717"
    primary-container: "#FF7E82"
    on-primary-container: "#741520"
    secondary: "#FFB68A"
    on-secondary: "#522300"
    secondary-container: "#71370B"
    on-secondary-container: "#F4A26E"
    tertiary: "#54DE9F"
    on-tertiary: "#003823"
    tertiary-container: "#25BC80"
    on-tertiary-container: "#00452B"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#220D0A"
    on-background: "#FFDAD4"
    surface: "#220D0A"
    surface-dim: "#220D0A"
    surface-bright: "#4D322E"
    surface-container-lowest: "#1C0806"
    surface-container-low: "#2C1512"
    surface-container: "#301915"
    surface-container-high: "#3C241F"
    surface-container-highest: "#482E2A"
    on-surface: "#FFDAD4"
    surface-variant: "#564241"
    on-surface-variant: "#DDC0BF"
    outline: "#A58A8A"
    outline-variant: "#564241"
    inverse-surface: "#FFDAD4"
    inverse-on-surface: "#442A25"
    inverse-primary: "#A43940"
```

## Typography

A three-family technical-editorial pairing: **Archivo** provides geometric, slightly condensed authority for display titles and rank headers; **IBM Plex Sans KR** delivers crisp, balanced Korean and Latin legibility for task copy and UI labels; and **Source Code Pro** anchors coin counters, rank codes, and timestamps with tabular precision.

```yaml
typography:
  display-lg:
    fontFamily: "Archivo"
    fontSize: 40px
    fontWeight: 700
    lineHeight: 44px
    letterSpacing: -0.8px
  display-lg-mobile:
    fontFamily: "Archivo"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.5px
  headline-lg:
    fontFamily: "IBM Plex Sans KR"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 32px
    letterSpacing: -0.4px
  headline-md:
    fontFamily: "IBM Plex Sans KR"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: -0.2px
  title-md:
    fontFamily: "IBM Plex Sans KR"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: -0.1px
  body-md:
    fontFamily: "IBM Plex Sans KR"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  label-lg:
    fontFamily: "IBM Plex Sans KR"
    fontSize: 13px
    fontWeight: 600
    lineHeight: 18px
    letterSpacing: 0.1px
  label-sm:
    fontFamily: "IBM Plex Sans KR"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.2px
  mono-md:
    fontFamily: "Source Code Pro"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: -0.2px
  mono-sm:
    fontFamily: "Source Code Pro"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.4px
```

## Layout & Spacing

The desktop workspace uses a **Fixed-Max-Width Grid** (`1200px` max width) with a slim top studio header and a 12-column asymmetric split below (4 columns for the Partner & Rank Stage, 8 columns for the Quick Add bar and Quest Ledger). On mobile (`< 768px`), the grid collapses to a single vertical column with the Partner Stage compactly pinned above the task input and list, and navigation moving to a clean bottom bar or compact top tab strip. An 8px base rhythm (with 4px micro-steps) governs all padding and gaps.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 48px
  page-margin: 24px
```

## Elevation & Depth

Hierarchy is established through **tonal surface layering** and **crisp hairline borders** (`1.5px solid` using `outline-variant` or `primary` for active/edgy emphasis) rather than soft drop shadows. Interactive primary cards and buttons may use a sharp, zero-blur offset border-shadow (`2px 2px 0px`) to give a subtle tactile badge feel without sacrificing minimal clarity. Glassmorphism and heavy blurs are strictly avoided.

## Shapes

The **Tactile Badge** shape language pairs structured `16px` outer stage containers with `8px` inner quest cards and `9999px` pill filters. Corners are crisp and deliberate, never overly bubbly.

```yaml
rounded:
  sm: 4px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  xl: 20px
  full: 9999px
```

## Motion & Micro-interaction

Motion is crisp, tactile, and understated. Checkbox completions and filter toggles respond within 120ms so daily labor feels snappy. Speech bubbles and coin balance increments decelerate smoothly without bouncy exaggeration.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of Voice:** Earnest, concise, and quietly encouraging—never patronizing or overly cutesy. Speech bubbles sound like a hardworking tiny partner ("오늘도 제초부터 차근차근!", "토벌 완료! 코인이 모였어요.").
- **Terminology:** Consistently use **제초 (Weeding)** for light daily habits, **토벌 (Subjugation)** for deep work/urgent tasks, **검정 등급 (Rank)** for progression (5급 → 1급), **보수 (Reward)** for coins, and **보수 상점 (Reward Shop)**.
- **Numbers:** Coin values (`+15 C`, `+80 C`), rank badges (`GRADE 04`), and progress counts always use tabular monospace numerals.

## Components

Component implementations live as individual HTML sticker sheet files in
`stitch_chiikawa_gamified_to_do_app/components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@stitch_chiikawa_gamified_to_do_app/components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@stitch_chiikawa_gamified_to_do_app/components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@stitch_chiikawa_gamified_to_do_app/components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Input Field** → `@stitch_chiikawa_gamified_to_do_app/components/input-field.html` — `input-field-text`, `input-field-icon`
