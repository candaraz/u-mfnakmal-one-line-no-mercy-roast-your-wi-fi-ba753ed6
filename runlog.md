# Run log — One Line, No Mercy: Roast Your Wi-Fi

## History

- Repo rooted with `makefun init` (beacon root commit holding only
  `.makefun/freshness.json`, drand round 34568951) + MIT LICENSE commit,
  then the entry files on top. Single-root history, no merges.

## Tournament selection

- 20 candidates brainstormed across 5 angles: the lie (full bars, no internet),
  drops at the worst moment, painfully slow, toxic-relationship betrayal,
  paying for nothing.
- Group winners: #1 (CV lie), #5 (dies while presenting), #9 (slower than the
  lift), #13 (ghosts me, reconnects at 3 a.m.), #17 (most expensive nothing).
- Winners round-robin: #1 beat all four — the full-bars-but-no-connection
  betrayal is the most recognisable Wi-Fi complaint, and the CV-lie comparison
  was the freshest turn of the twenty.
- Punch-up: #1 was already tight (one breath, no fat); kept as-is.
- Final 3-way (#1, #17, #5): #1 wins.

## Winner

> My Wi-Fi has full bars, no connection, and the confidence of a man who just lied on his CV.

- Character count: 91 (limit 180).
- Criterion 1: roasts my own Wi-Fi and its signature betrayal — full bars,
  no connection.
- Criterion 2: precise, recognisable complaint; the sting lands before the laugh.
- Criterion 3: fresh comparison (router as a man who lied on his CV).

## Verification (grader way)

- Ran `node main.ts` twice with `MAKEFUN_OUTPUT_DIR` pointed at two temp dirs.
- Both runs exited 0.
- Outputs byte-identical (92 bytes incl. trailing newline).
- `entry.txt` matches the chosen line exactly; 91 characters.
