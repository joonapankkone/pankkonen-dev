# Hero model

**Date:** 2026-12-25
**Status:** Shipped in 1.2.0

## Context

The hero named AI and data as the direction, but nothing in it showed either. It was a name, a tagline and a portrait. The aim was an element that belongs to the field and holds up when someone looks closer. Code rain, a fake terminal and a particle network were ruled out from the start, because they only look technical.

## Decisions

### 1. A model that trains, not an animation of one

| Option | Verdict |
|--------|---------|
| **A model that trains in the browser** | Chosen. It does what it says, and the visitor can change the data |
| Rally telemetry behind the hero | Personal, but it pulls the attention from AI to rallying, and the data would be simulated |
| A status line and a view that reveals sizes, fonts and contrast | Explains the page, not the person |

The network has one input, ten tanh neurons and one output: 31 weights. It is trained with backpropagation and Adam on 26 generated points. The code is plain TypeScript, because a library would weigh far more than the network.

### 2. Training decides when it stops

The first version ran 720 epochs, plus 500 for every added point. Those numbers meant nothing. Training now stops when the loss has not improved by 1 % for 100 epochs. The first run takes 871 epochs, and an added point takes as many as the network needs.

### 3. Weights first, playback after

All epochs of a run are calculated at once and then played back, 0.8 seconds for an added point. The speed of the device therefore changes neither the numbers nor the length of the animation. Points added during playback extend the queue, so no epoch is skipped.

### 4. Photo and model share one frame

| Option | Verdict |
|--------|---------|
| Card over the corner of the photo | Covered part of the face at some window sizes |
| **One frame, photo above and model below** | Chosen. Nothing overlaps at any size |
| Graph across the full width | Took so much height that the photo shrank on laptops |

At 768 px and below the frame dissolves with `display: contents`. The photo comes first, then the name and links, then the model. The model starts when it scrolls into view.

### 5. Colours carry meaning

Grey is the original data, blue is the model and amber is what the visitor adds. The two actions that add a point are amber for the same reason.

### 6. The tagline shows what its words mean

"Data" settles out of digits, "Code" is typed and "AI" replaces "ML" and "LLM". The line runs on the same timing as the model's first training. It runs only while it is on screen: on phones it waits for the scroll, and it pauses when it leaves the view.

The championships come last. The number counts from 0 to 2 in gold, and the gold then runs through the text. The line stays hidden until then, because a count to a number that is already on screen has no point. Search engines and screen readers get the full text from the start.

## Limits

- The data is generated and stands for nothing. The graph has no axis labels, so that it cannot be read as a result.
- The loss is measured on the same points the network trains on. It shows how well the curve fits, not how well the model would predict.
- Every visit starts from the same data and the same weights, so the first run always looks the same.
