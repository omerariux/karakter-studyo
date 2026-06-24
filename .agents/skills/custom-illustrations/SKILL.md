---
name: custom-illustrations
description: Turkish and English hand-drawn illustration generator using custom characters (Robo, Lulu, Kubi, Xiaohei) or user-defined ones. Adapts the "Xiaohei" aesthetic to support Turkish (TR) and English (EN) content visuals with wobbly lines, white background, and accent colors.
---

# Custom Illustrations (TR / EN)

## Core Position

Generate 16:9 horizontal, minimal, hand-drawn illustrations for Turkish (TR) or English (EN) articles, presentations, or conceptual slides. Instead of a generic stock photo or a strict diagram, we explain a concept using a deadpan character performing a slightly absurd physical task.

By default, we use one of our predefined characters (**Robo** the robot, **Lulu** the cloud, **Kubi** the box, or **Xiaohei** the black shape) or any custom character specified by the user.

## References

Read these as needed to calibrate the style and character definitions:

- `references/style-dna.md`: Style guidelines, color meanings, and rules.
- `references/characters.md`: Definition and physical descriptions of characters.
- `references/prompt-template.md`: Image generation prompt templates.

## Workflow

1. **Analyze Concept / Text**:
   - Determine the key message to illustrate (e.g. a workflow, a bottleneck, a comparison, a state).
   - Define a physical metaphor (e.g., instead of "system load", show a character carrying a heavy stack of papers; instead of "broken connection", show a character holding two loose ends of a rope).

2. **Select Character**:
   - Choose a character that fits the vibe.
   - **Robo**: Analytical, tech-oriented, workflow processes.
   - **Lulu**: Soft, floating, emotional state, idea brainstorms.
   - **Kubi**: Heavy lifting, storage, database, carrying structures.
   - **Xiaohei**: General operations, absurd tasks, blank reactions.
   - Or a user-defined custom character.

3. **Formulate Prompt**:
   - Use the template in `references/prompt-template.md`.
   - Set the language to Turkish (TR) or English (EN). Keep text annotations short (1-3 words).

4. **Verify Quality**:
   - Clean white background (no paper textures, shadows, or gradients).
   - Wobbly hand-drawn line art.
   - Lots of negative space (blank areas).
   - Character performs the action (not just decoration).
   - TR/EN annotations instead of Chinese.
