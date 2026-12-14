// Material-branch product photo prompt formula: matte/glossy/transparent branch included.
import { mkdirSync, writeFileSync } from "node:fs";

const formula = "FORMULA: [product], [material: matte/glossy/transparent], centred on [surface], [angle], [lens]mm, f/[aperture], [key light] at 45°, [fill], seamless [background], [style: clean/luxury/playful], true colour, sharp label, one soft shadow, no hands/props/text. If glossy/transparent: black cards both sides, rim light behind, no frontal flash. EXAMPLE: amber glass serum dropper on wet slate, 45°, 100mm, f/8, softbox left, white bounce right, seamless warm-grey, clean style, droplet highlights, label crisp.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", formula + "\n");
console.log(formula);
