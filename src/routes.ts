import { readFileSync } from "node:fs";

const spec = JSON.parse(readFileSync(0, "utf8") || "{}");
const counts: Record<string, number> = {};
for (const ops of Object.values(spec.paths ?? {}) as Record<string, unknown>[]) {
  for (const m of Object.keys(ops)) {
    const k = m.toUpperCase();
    counts[k] = (counts[k] ?? 0) + 1;
  }
}
for (const [m, n] of Object.entries(counts)) {
  process.stdout.write(`${m.padEnd(7)} ${"#".repeat(n)} (${n})\n`);
}