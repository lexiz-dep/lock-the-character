// One reusable AI-video formula that locks character identity and voice across scenes.
import { mkdirSync, writeFileSync } from "node:fs";

const formula = `LOCK THE CHARACTER, LOCK THE LOOK
1) SHEET FIRST: one sheet (front/side/back + 4 expressions), frozen. Identity anchors, never reworded: [name, age, face, hair, skin, outfit, palette, proportions, prop]. E.g. Nara, 10, round face, black bob + red ribbon, teal hoodie, mustard skirt, freckles, paper plane.
2) EVERY SHOT = anchors verbatim + [action] + [camera: size, lens, move] + [lighting] + [background plate] + style tag. Negative: different face, new outfit, extra fingers, text, watermark.
3) CONTINUITY: same seed + sheet as image reference (or LoRA); wardrobe, props, plates locked per location; end each shot on the pose the next starts from.
4) VOICE: one cloned profile (age, pitch, pace, accent); dialogue timed to shot; lip-sync speaker only, others mouths closed; same room tone, music -18dB.
5) QC: upscale last, 30fps, regenerate only flicker shots, export 1080x1920.
FIX: face drifts -> raise reference weight; outfit changes -> outfit anchor first; voice shifts -> same clone.`;

mkdirSync("output", { recursive: true });
writeFileSync("output/entry.txt", formula + "\n", "utf8");
console.log(formula);
console.log("chars:", formula.length);
