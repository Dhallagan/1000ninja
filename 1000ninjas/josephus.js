// Josephus problem (k=2) — closed form + brute-force verification.
// Run: node josephus.js

function josephusFormula(n) {
  // Largest power of 2 ≤ n
  let m = 1;
  while (m * 2 <= n) m *= 2;
  const L = n - m;
  return 2 * L + 1;
}

function josephusSimulate(n) {
  // Linked-list simulation. 1-indexed for output.
  const next = new Array(n + 1);
  for (let i = 1; i <= n; i++) next[i] = i === n ? 1 : i + 1;
  let killer = 1;
  let alive = n;
  while (alive > 1) {
    const victim = next[killer];
    next[killer] = next[victim];
    killer = next[killer];
    alive--;
  }
  return killer;
}

const N = 1000;
console.log(`n = ${N}`);
console.log(`  formula:  ninja #${josephusFormula(N)}`);
console.log(`  simulate: ninja #${josephusSimulate(N)}`);

// Sanity: the two methods should agree for many n
for (let n = 1; n <= 1024; n++) {
  if (josephusFormula(n) !== josephusSimulate(n)) {
    console.error(`MISMATCH at n=${n}`);
    process.exit(1);
  }
}
console.log('formula verified for n = 1..1024');
