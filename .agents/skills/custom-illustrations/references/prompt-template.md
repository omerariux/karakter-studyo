# Prompt Templates for Image Generation

Use this template to generate high-quality, style-conforming prompts. Ensure that all bracketed items are replaced before passing the prompt to the image generator.

## General Prompt Template

```text
Generate one standalone 16:9 horizontal conceptual illustration.

Style DNA:
Pure white flat background. Minimalist black hand-drawn line art. Slightly wobbly pen lines with a sketchy, draft-like human feel. Lots of empty negative white space. Sparse, clean handwritten labels in [LANGUAGE: Turkish or English]. Clean absurd product-sketch aesthetic. NO gradients, NO shadows, NO paper textures, NO canvas grain, NO complex background, NO colorful illustrations, NO 3D rendering.

Character:
[CHARACTER_PROMPT_DNA]
The character must be performing the main action of the metaphor, looking serious and slightly clumsy, and NOT acting as a decorative mascot.

Metaphor & Composition:
[METAPHOR_AND_COMPOSITION_DESCRIPTION]
Make sure the main subject only occupies 40%-60% of the canvas. The remaining 35%-40% of the canvas should be completely blank white space.

Handwritten Labels (in [LANGUAGE]):
[LABEL_1] / [LABEL_2] / [LABEL_3] / [LABEL_4]
Write these labels next to their respective components with a small wobbly line pointing to them. Use wobbly hand-written block letters.

Color Palette Constraints:
- Black: Main outlines, character body, main objects, and labels.
- Orange: Main action flow arrows or connecting cables.
- Red: Used ONLY for failures, warnings, stop states, or critical results.
- Blue: Used ONLY for thought bubbles, assistant suggestions, or secondary layers.
Do not use any other colors. Keep color use extremely sparse and minimal.
```

## Predefined Character Prompt DNAs

Insert these into the `[CHARACTER_PROMPT_DNA]` section above:

- **Robo**:
  `A small boxy hand-drawn robot character (Robo) with a single round lens camera eye, a thin wire antenna on its head, and tiny thin stick legs ending in small wheels. It is drawn with sketchy black outlines.`
- **Lulu**:
  `A small hand-drawn floating cloud creature (Lulu) with two simple dot eyes and tiny thin line legs. It has a sketchy, puffy outline and floats slightly.`
- **Kubi**:
  `A small hand-drawn cardboard box character (Kubi) with open flap ears at the top, simple dot eyes on the front, and thin line arms and legs. It is sketched with clean black ink outlines.`
- **Xiaohei**:
  `A small solid-black creature (Xiaohei) with a slightly uneven hand-drawn body shape, two white dot eyes, and very thin stick legs.`
- **Custom Character**:
  `A small hand-drawn [character description] with [key feature] and [limbs/base description]. It has sketchy black outlines and a deadpan expression.`
