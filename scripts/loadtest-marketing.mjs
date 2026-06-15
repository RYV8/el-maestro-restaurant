/**
 * Lightweight load test (~1000 req/min for 60 s) without Artillery.
 * Usage: node scripts/loadtest-marketing.mjs [baseUrl]
 * Exit 0 if p95 < 1500 ms and error rate < 1%.
 */

const TARGET = (process.argv[2] ?? process.env.LOAD_TARGET ?? "http://127.0.0.1:3000").replace(
  /\/$/,
  "",
);
const PATHS = ["/", "/carte", "/reserver"];
const DURATION_MS = 60_000;
const ARRIVALS_PER_SEC = 17;
const P95_LIMIT_MS = 1500;
const MAX_ERROR_RATE = 0.01;

const latencies = [];
let errors = 0;
let total = 0;
let pathIndex = 0;

async function hit(path) {
  const url = `${TARGET}${path}`;
  const start = performance.now();
  try {
    const res = await fetch(url, { redirect: "follow" });
    const ms = performance.now() - start;
    latencies.push(ms);
    if (!res.ok) errors += 1;
  } catch {
    errors += 1;
    latencies.push(performance.now() - start);
  }
  total += 1;
}

function percentile(sorted, p) {
  if (sorted.length === 0) return 0;
  const idx = Math.ceil((p / 100) * sorted.length) - 1;
  return sorted[Math.max(0, idx)];
}

const endAt = Date.now() + DURATION_MS;
const interval = setInterval(() => {
  for (let i = 0; i < ARRIVALS_PER_SEC; i += 1) {
    const path = PATHS[pathIndex % PATHS.length];
    pathIndex += 1;
    void hit(path);
  }
}, 1000);

await new Promise((resolve) => {
  const check = setInterval(() => {
    if (Date.now() >= endAt) {
      clearInterval(interval);
      clearInterval(check);
      resolve(undefined);
    }
  }, 200);
});

await new Promise((r) => setTimeout(r, 3000));

const sorted = [...latencies].sort((a, b) => a - b);
const p95 = percentile(sorted, 95);
const p50 = percentile(sorted, 50);
const errorRate = total > 0 ? errors / total : 1;

console.log(
  JSON.stringify(
    {
      target: TARGET,
      durationSec: DURATION_MS / 1000,
      arrivalsPerSec: ARRIVALS_PER_SEC,
      total,
      errors,
      errorRate: Number(errorRate.toFixed(4)),
      p50Ms: Math.round(p50),
      p95Ms: Math.round(p95),
      maxMs: Math.round(sorted[sorted.length - 1] ?? 0),
    },
    null,
    2,
  ),
);

const ok = errorRate <= MAX_ERROR_RATE && p95 <= P95_LIMIT_MS;
if (!ok) {
  console.error(
    `FAILED: errorRate ${(errorRate * 100).toFixed(2)}% (max ${MAX_ERROR_RATE * 100}%), p95 ${Math.round(p95)} ms (max ${P95_LIMIT_MS} ms)`,
  );
  process.exit(1);
}
console.log("PASSED: within acceptance thresholds.");
process.exit(0);
