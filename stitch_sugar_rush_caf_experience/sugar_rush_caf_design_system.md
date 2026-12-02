---
name: "Sugar Rush Café Design System"
description: "Soft pastel editorial design system for Sugar Rush Café, pairing vanilla cream surfaces, strawberry pink highlights, chocolate brown typography, and Playfair Display + Poppins type."
---

## Overview

Sugar Rush Café ("Life is Sweeter Here!") is a modern, international dessert café brand offering artisanal cakes, cupcakes, waffles, pancakes, pastries, ice creams, donuts, milkshakes, and specialty coffees. The interface is warm, cheerful, welcoming, and editorial—never dark, harsh, or overcrowded. Generous vanilla cream negative space lets mouth-watering dessert photography shine, while soft rounded corners, subtle rose-tinted ambient shadows, and gentle micro-interactions make every click feel as sweet as the first bite.

## Colors

The palette is anchored by **Vanilla Cream (`#FFF8ED`)** as the primary canvas, **Pure White (`#FFFFFF`)** for elevated product cards, **Strawberry Pink (`#F7B7C8`)** for primary brand highlights and key buttons, **Raspberry Red (`#E96B83`)** for vibrant accents and badges, and **Chocolate Brown (`#6B493E`)** for warm, readable typography. **Soft Lavender (`#E9DDF8`)** and **Peach (`#FFDCCB`)** provide gentle pastel variety for category containers, promotional banners, and chef's special highlights.

```yaml
colors:
  strawberry-pink: "#F7B7C8"
  vanilla-cream: "#FFF8ED"
  raspberry-red: "#E96B83"
  soft-lavender: "#E9DDF8"
  peach: "#FFDCCB"
  chocolate-brown: "#6B493E"
  pure-white: "#FFFFFF"
  primary: "#F7B7C8"
  on-primary: "#340E1C"
  primary-container: "#FFECEF"
  on-primary-container: "#4D2331"
  secondary: "#FFF8ED"
  on-secondary: "#6B493E"
  secondary-container: "#F7F0E5"
  on-secondary-container: "#4A463F"
  accent: "#E96B83"
  on-accent: "#400013"
  accent-deep: "#A53750"
  on-accent-deep: "#FFFFFF"
  tertiary: "#E9DDF8"
  on-tertiary: "#342D41"
  peach-container: "#FFDCCB"
  on-peach-container: "#402C20"
  surface: "#FFF8ED"
  on-surface: "#6B493E"
  surface-container-lowest: "#FFFFFF"
  surface-container-low: "#FFECEF"
  surface-container: "#F7F0E5"
  surface-container-high: "#FFEDE5"
  on-surface-variant: "#7A564A"
  outline: "#956E62"
  outline-variant: "#EBBCAE"
  success: "#2E7D32"
  on-success: "#FFFFFF"
  success-container: "#E8F5E9"
  on-success-container: "#1B5E20"
  warning: "#B45309"
  on-warning: "#FFFFFF"
  warning-container: "#FEF3C7"
  on-warning-container: "#78350F"
  error: "#BA1A1A"
  on-error: "#FFFFFF"
  error-container: "#FFDAD6"
  on-error-container: "#410002"
```

## Typography

Headings use **Playfair Display** for an editorial, patisserie-inspired elegance, while body copy, navigation, prices, and buttons use **Poppins** for friendly legibility. **JetBrains Mono** is reserved for order IDs, coupon codes, and tabular timestamps. Prices in Indian Rupees (`₹`) and metrics always use `tabular-nums`.

```yaml
typography:
  display-lg:
    fontFamily: "Playfair Display"
    fontSize: 52px
    fontWeight: 700
    lineHeight: 60px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Playfair Display"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.25px
  display-md:
    fontFamily: "Playfair Display"
    fontSize: 40px
    fontWeight: 700
    lineHeight: 48px
    letterSpacing: -0.25px
  display-md-mobile:
    fontFamily: "Playfair Display"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: 0px
  headline-lg:
    fontFamily: "Playfair Display"
    fontSize: 34px
    fontWeight: 600
    lineHeight: 42px
    letterSpacing: 0px
  headline-lg-mobile:
    fontFamily: "Playfair Display"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 30px
    letterSpacing: 0px
  headline-md:
    fontFamily: "Playfair Display"
    fontSize: 26px
    fontWeight: 600
    lineHeight: 34px
    letterSpacing: 0px
  headline-sm:
    fontFamily: "Playfair Display"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Poppins"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: 0px
  title-md:
    fontFamily: "Poppins"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  title-sm:
    fontFamily: "Poppins"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  body-lg:
    fontFamily: "Poppins"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 26px
    letterSpacing: 0px
  body-md:
    fontFamily: "Poppins"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Poppins"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0.1px
  label-lg:
    fontFamily: "Poppins"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Poppins"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.2px
  label-sm:
    fontFamily: "Poppins"
    fontSize: 11px
    fontWeight: 500
    lineHeight: 14px
    letterSpacing: 0.3px
  mono-sm:
    fontFamily: "JetBrains Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0px
```

## Layout & Spacing

Desktop layouts use a centered **1280px max-width container** with a 12-column CSS Grid, `24px` gutters, and generous `64px`–`80px` vertical section rhythm. Tablet and mobile viewports reflow gracefully to 2-column and 1-column grids with `16px`–`20px` page margins. Sibling elements are spaced via parent `gap-*` utilities rather than child margins.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 64px
  page-margin: 24px
```

## Elevation & Depth

Hierarchy relies on **tonal surface layering** (`surface` `#FFF8ED` → `surface-container-lowest` `#FFFFFF` cards → `surface-container-low` `#FFECEF` highlights) paired with **soft, warm-tinted ambient shadows** (`shadow-sm` and `shadow-md` with subtle warm chocolate/rose opacity) and delicate `1px` `outline-variant` (`#EBBCAE`) hairline borders. Heavy black drop shadows and dark glassmorphism are avoided.

## Shapes

Corners are generously rounded to reinforce a soft, inviting patisserie feel. Cards use `rounded-xl` (`20px`) or `rounded-2xl` (`28px`), buttons and chips use `rounded-full` (`9999px`) pill shapes, and form inputs use `rounded-lg` (`14px`).

```yaml
rounded:
  sm: 8px
  DEFAULT: 12px
  md: 16px
  lg: 20px
  xl: 28px
  full: 9999px
```

## Motion & Micro-interaction

Transitions are gentle, smooth, and tactile. Hovering product cards lifts them subtly (`-translate-y-1`) while images zoom softly (`scale-105`) inside `overflow-hidden` frames. Never animate layout properties; use `transform`, `opacity`, and color transitions only, honoring `prefers-reduced-motion`.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 280ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 180ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Warm, cheerful, welcoming, and appetizing ("Freshly baked with love", "Life is Sweeter Here!"). Never overly corporate or robotic.
- **Capitalisation:** Title Case for navigation links, section headings, and product names; Sentence case for descriptions, form labels, and helper text.
- **Button labels:** Clear, inviting verb phrases ("Explore Our Menu", "Add to Cart", "Confirm Reservation", "Place Order").
- **Numbers & currency:** Always format prices in Indian Rupees (`₹499`, `₹1,240`) with `tabular-nums`.
- **Empty & success states:** Friendly, reassuring messages with a clear next action (e.g., "Your dessert box is empty—let's add something sweet!").

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Table** → `@components/table.html` — `table-standard`, `table-interactive`, `table-selectable`
