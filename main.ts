import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Original inspired-by blend from the public notes, not the commercial formula.
const sections = [
  "Baccarat Rouge 540-inspired home blend (original, not the commercial formula; oils from perfumery suppliers). Concentrate, 10 ml: saffron 5% 0.6 ml; jasmine absolute 10% 1.0; amberwood-type woody amber 2.4; ambergris-type ambroxan 10% 2.6; fir balsam 0.5; cedarwood 0.9; sugar-cane/caramel accord 0.8; oakmoss 5% 0.3; clean musk 0.9.",
  "Mix base first (ambroxan, amberwood, musk, cedar, oakmoss), then fir, caramel and jasmine, saffron last; roll gently. Macerate sealed and dark 21 days, rolling daily; the sweet-amber drydown needs the full rest.",
  "Dilute 2 ml concentrate into 8 ml perfumer's alcohol for ~20% extrait strength; rest 7 more days. Apply 1-2 sprays to pulse points, do not rub.",
  "Safety: patch-test 24h; alcohol flammable, keep from flame; ventilate, avoid eyes/broken skin, stop if irritated; store cool, dark, upright, away from children.",
];
const entry = sections.join(" ");
// Gate: 1-1000 chars, and every public note plus process step must appear.
const required = ["saffron", "jasmine", "amberwood", "ambergris", "fir balsam", "cedarwood", "sugar-cane", "ambroxan", "oakmoss", "21 days", "20%", "patch-test"];
for (const term of required) if (!entry.toLowerCase().includes(term.toLowerCase())) throw new Error(`missing required element: ${term}`);
if (entry.length < 1 || entry.length > 1000 || !entry.trim()) throw new Error(`gate: ${entry.length} chars outside 1-1000`);
const out = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, entry + "\n", { encoding: "utf8", mode: 0o644 });
console.log(`wrote ${entry.length} chars to ${out}`);
