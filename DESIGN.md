---
name: "لسه في الشدة"
description: "A private seven-segment night clock in a dark room."
colors:
  lit: "#ff3a2a"
  focus: "#ffb1a6"
  edge: "#6a302a"
  room: "#120608"
  pool: "#2a1214"
  housing: "#1c0c0e"
  bone: "#f6ebe6"
  bone-dim: "#e4c4bc"
  ink: "#1a0706"
typography:
  headline:
    fontFamily: "Noto Sans Arabic, sans-serif"
    fontSize: "clamp(1.45rem, 3.2vw, 2.15rem)"
    fontWeight: 700
    lineHeight: 1.55
  body:
    fontFamily: "Noto Sans Arabic, sans-serif"
    fontSize: "clamp(1rem, 1.8vw, 1.2rem)"
    fontWeight: 400
    lineHeight: 1.45
  title:
    fontFamily: "Noto Sans Arabic, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
  label:
    fontFamily: "Noto Sans Arabic, sans-serif"
    fontSize: "0.95rem"
    fontWeight: 600
  unit:
    fontFamily: "Noto Sans Arabic, sans-serif"
    fontSize: "0.95rem"
    fontWeight: 700
  caption:
    fontFamily: "Noto Sans Arabic, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 400
rounded:
  housing: "1.35rem"
  pill: "999px"
  dot: "50%"
spacing:
  tight: "0.35rem"
  slot: "0.28rem"
  control: "0.4rem"
  inset: "1rem"
  stack: "1.15rem"
components:
  button-choice:
    backgroundColor: "transparent"
    textColor: "{colors.bone-dim}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0.38rem 0.75rem"
  button-choice-hover:
    backgroundColor: "transparent"
    textColor: "{colors.bone}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0.38rem 0.75rem"
  button-choice-pressed:
    backgroundColor: "{colors.lit}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0.38rem 0.75rem"
  clock-housing:
    backgroundColor: "{colors.housing}"
    rounded: "{rounded.housing}"
    padding: "1.35rem 1rem 1.15rem"
    width: "min(100%, 46rem)"
  digit-days:
    width: "min(16vw, 5.4rem)"
  digit-hms:
    width: "min(9vw, 2.7rem)"
  colon-dot:
    backgroundColor: "{colors.lit}"
    rounded: "{rounded.dot}"
    size: "0.42rem"
---

# Design System: لسه في الشدة

## Overview

**Creative North Star: "The Seven-Segment Night Clock"**

A matte near-black room with one housing in it. The clock is the light: LED red segments for the time still left, the same red held faint on every unlit segment, and bone text warmed by that red. Arabic is the voice. English sits beside it, smaller and dimmer, in the same face.

The page is a single private surface. One housing carries three large day digits, then hours, minutes, and seconds, with a colon that blinks once a second. A segment that turns on ignites for 180ms. Under the housing sit the chosen sentence, its English line, the date, and four pill choices. The chosen sentence is bone. The LED stays on the digits, the colon, a pressed choice, and the text selection.

Reduced motion holds the colon steady and skips the ignition flare and the error flicker.

**Key Characteristics:**

- Matte room ground with a single red pool of light behind one housing
- One LED red for lit segments, the colon, a pressed choice, and text selection
- Unlit segments keep that red at opacity 0.14
- Bone and dim bone, both tinted from the red
- Noto Sans Arabic, Arabic first, English beside it
- Seven-segment masks for the countdown; type for the sentence, the date, and the choices
- Colon blinks once a second; a new segment ignites for 180ms unless motion is reduced

## Colors

The palette is a dark red room and one LED. Bone is that red drained toward paper.

### Primary

- **LED Red** (#ff3a2a): Lit segments, colon dots, the pressed choice, text selection, and the border of a hovered choice.
- **Ember Focus** (#ffb1a6): The focus-visible outline, 2px with a 3px offset.
- **Resting Edge** (#6a302a): The 1px border of an unpressed choice.

### Neutral

- **Matte Room** (#120608): The page ground and the viewport theme color.
- **Red Pool** (#2a1214): The radial ellipse of light on the room, centered at 50% 42%, falling into the room color by 58%.
- **Housing** (#1c0c0e): The clock face slab.
- **Bone** (#f6ebe6): The Arabic sentence, the Arabic unit under each group, and the default body color.
- **Dim Bone** (#e4c4bc): The English sentence, the English unit, the date, and an unpressed choice.
- **LED Ink** (#1a0706): Text on a pressed choice and on a text selection.

### Named Rules

**The One Red Rule.** Lit segments, the colon, a pressed choice, text selection, and a hovered choice edge all use LED Red. The room keeps a single accent.

**The Faint Segment Rule.** An unlit segment is LED Red at opacity 0.14. It stays drawn, in that same pigment.

## Typography

**Countdown:** seven-segment SVG masks.
**Text Font:** Noto Sans Arabic (with sans-serif), loaded at 400, 600, and 700, Arabic and Latin subsets.

**Character:** One family for both languages. Arabic carries the weight and the bone color. English uses the same face, smaller, in dim bone.

### Hierarchy

- **Headline** (700, clamp(1.45rem, 3.2vw, 2.15rem), line-height 1.55): The Arabic sentence, centered, measure 38rem, in bone.
- **Body** (400, clamp(1rem, 1.8vw, 1.2rem), line-height 1.45): The English line under the sentence, same measure, in dim bone.
- **Title** (600, 1rem): The date. The size is the inherited root size; the rule sets the weight and dim bone.
- **Label** (600, 0.95rem): Choice pills.
- **Unit** (700, 0.95rem): The Arabic unit under a digit group, in bone.
- **Caption** (400, 0.75rem): The English unit under the Arabic unit, in dim bone.

### Named Rules

**The Arabic First Rule.** The document is Arabic and RTL. The Arabic line is bone and heavier. The English line follows in dim bone, LTR, in the same family.

**The Drawn Digit Rule.** Days, hours, minutes, and seconds are seven-segment SVG masks.

## Layout

The night column is a centered flex stack, min-height 100svh, padding 1.6rem 1rem 2rem, gap 0.35rem. Centering is `safe center`, so a short screen can scroll to the content. The page sets `color-scheme: dark`. The housing is min(100%, 46rem), with internal gap 1.15rem, padding 1.35rem 1rem 1.15rem, and margin-bottom 1.15rem. The sentence and its English line share a 38rem measure. The English line adds 0.2rem of top margin. The date adds 0.85rem. The choices wrap in a row capped at 40rem, gap 0.4rem, with 1.1rem of top margin.

The page is `lang="ar"` and `dir="rtl"`. The digit face is `dir="ltr"`, so days, hours, minutes, and seconds run left to right. The Arabic sentence is RTL. The English sentence and the English half of the date are LTR. The date isolates each half and separates them with a middle dot.

Ordinary digit slots gap 0.28rem. Day slots gap 0.4rem. A group stacks its digits, Arabic unit, and English unit at 0.35rem. The hour row gaps 0.35rem. The colon column is nudged down 0.15rem so the dots sit on the digit band, and its height is 1.75 times the small digit.

At 720px and below, the hour-row gap becomes 0.2rem, the colon column narrows to 0.45rem, its dot gap becomes 0.4rem, and each dot shrinks from 0.42rem to 0.32rem. Day digits are min(16vw, 5.4rem). Hour, minute, and second digits are min(9vw, 2.7rem).

### Named Rules

**The One Housing Rule.** The countdown lives in one slab: large days, then hours, minutes, and seconds.

**The Face Reads Left to Right Rule.** The page is Arabic, RTL. The digit face is LTR, so days, hours, minutes, and seconds run left to right.

## Elevation & Depth

The room is lit by a radial pool, and the housing is the only lifted slab. The ground is `radial-gradient(ellipse at 50% 42%, #2a1214 0%, var(--room) 58%)`. The housing carries a soft black drop and a hairline inset of the red. Lit segments and colon dots glow.

### Shadow Vocabulary

- **Housing drop** (`0 22px 48px rgba(0, 0, 0, 0.48)`): The slab in the dark room.
- **Housing inset** (`inset 0 1px 0 rgba(255, 90, 70, 0.12)`): A faint red lip along the top edge of the housing.
- **Segment glow** (`drop-shadow(0 0 3px rgba(255, 50, 36, 0.72))`): A lit segment at rest.
- **Colon glow** (`0 0 6px rgba(255, 50, 36, 0.8)`): Each colon dot.
- **Ignition** (`brightness(2.4) drop-shadow(0 0 8px rgba(255, 70, 50, 0.95))`, 180ms ease-out): The opening flare when a segment turns on. The segment then holds the resting segment glow.

### Named Rules

**The Room Light Rule.** Depth comes from the dark ground, the red pool, and the LED glow. The housing shadow is a soft black drop with a faint red inset lip.

## Shapes

The housing is a continuous curve (1.35rem). Choices are pills (999px). Colon dots are circles. Digits are seven polygonal segments in a 48×84 viewBox: top, upper right, lower right, bottom, lower left, upper left, middle. The bars are chamfered polygons, not rounded rectangles.

### Named Rules

**The Mask Rule.** A digit is an SVG of seven polygons in a 48×84 viewBox. Lit and unlit are fill states of those polygons, sharing LED Red.

## Components

### Choices

Quiet pills for the four sentences. The visible label is the short Arabic phrase.

- **Shape:** Pill (999px), padding 0.38rem 0.75rem, 0.95rem at weight 600.
- **Rest:** Transparent fill, dim bone text, 1px solid Resting Edge.
- **Hover:** Bone text, border becomes LED Red.
- **Pressed:** Fill and border LED Red, text LED Ink, via `aria-pressed="true"`.
- **Focus:** 2px Ember Focus outline, 3px offset. The outline is global on `:focus-visible`.

The choice row is hidden when the countdown has finished or the clock cannot be read.

### Clock housing

The face. Housing fill, 1.35rem radius, padding 1.35rem 1rem 1.15rem, width min(100%, 46rem), with the housing drop and inset. Inside, the day group, then the hour row with a colon between each pair.

When the clock cannot be read, the housing flickers: opacity 0.45 at the halfway mark of a 1s step animation. Reduced motion leaves the housing steady. A finished countdown adds no extra chrome. The choices leave, and the sentence changes.

### Seven-segment digit

An SVG, `viewBox="0 0 48 84"`, hidden from assistive tech. A lit polygon is LED Red with the segment glow, and it runs the 180ms ignition. An unlit polygon is LED Red at opacity 0.14, with no glow. While the clock is loading or unreadable, every segment stays unlit and the Arabic unit is an ellipsis.

Day digits use min(16vw, 5.4rem). Hour, minute, and second digits use min(9vw, 2.7rem).

### Colon

Two circular dots in a column. Each dot is LED Red, 0.42rem, with the colon glow. The column is 0.7rem wide, gap 0.55rem, height 1.75 times the small digit, margin-top 0.15rem. While the clock is running, the pair blinks once a second, stepping to opacity 0.18 for half the second. Reduced motion cancels the blink and leaves the dots lit.

### Sentence

The Arabic line is the headline, bone, RTL. The English line is the body, dim bone, LTR, with 0.2rem of extra top margin. Pressing a choice replaces the words. The colors stay bone and dim bone.

### Date

Dim bone, weight 600, centered, gap 0.45rem, with 0.85rem of top margin. Arabic date, a middle dot, English date. Each half is bidi-isolated.

### Named Rules

**The Ignition Rule.** A segment that turns on flares for 180ms ease-out, then holds the resting glow. The colon blinks once a second, stepping to opacity 0.18. Reduced motion removes the flare, the blink, and the error flicker, and the colon stays lit.

## Do's and Don'ts

### Do:

- **Do** light segments, the colon, a pressed choice, selection, and a hovered choice edge with LED Red (#ff3a2a).
- **Do** keep unlit segments drawn in that same red at opacity 0.14.
- **Do** set every line in Noto Sans Arabic, Arabic first in bone (#f6ebe6), English beside it in dim bone (#e4c4bc).
- **Do** draw the countdown as seven-segment masks: days at min(16vw, 5.4rem), hours, minutes, and seconds at min(9vw, 2.7rem).
- **Do** blink the colon once a second and ignite a newly lit segment for 180ms ease-out.
- **Do** leave the colon steady and skip the flare and the error flicker when reduced motion is requested.
- **Do** mark focus with a 2px #ffb1a6 outline, offset 3px.
- **Do** fill a pressed choice and text selection with LED Red and set that text to LED Ink (#1a0706).
- **Do** keep the ground the matte room (#120608), with the red pool (#2a1214) behind the housing.

### Don't:

- **Don't** add a second accent or a gallery of skins.
- **Don't** paint unlit segments in another hue. Faintness is opacity on LED Red.
- **Don't** set the countdown in a display typeface. The digits are seven-segment masks.
- **Don't** break the time out of its one housing into a row of equal panels.
- **Don't** put military insignia, flags, ranks, or unit marks on the surface.
- **Don't** put a personal name on the surface.
- **Don't** fill the sentence with LED Red. The sentence stays bone.
