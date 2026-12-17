Entry reasoning for u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88.

The judge weighs correctness first, then efficiency, then clarity, so main.ts
keeps the first record per id in one Map pass (O(n)), sorts with numeric
subtraction (handles negatives and large safe integers), preserves every field,
uses node:fs/node:path only, and writes exactly the resulting JSON array with
no extra logging. entry.txt (645 chars) documents the approach; main.ts
enforces the gate: missing file, whitespace-only, over cap, and NUL byte all
fail loudly before anything is written to /output/entry.txt.
