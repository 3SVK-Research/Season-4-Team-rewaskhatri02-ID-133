# Season-4-Team-rewaskhatri02-ID-133
Official isolated research repository for Team rewaskhatri02 (Rewas Khatri — Headroom) — National Research &amp; Cloud Innovation Challenge Season 4 by 3SVK
# 🚀 3SVK Season 4 Workspace — Team rewaskhatri02 (Headroom)

Welcome to the official project repository for Team rewaskhatri02 (Project: Headroom) in the 3SVK National Research & Cloud Innovation Challenge Season 4.

- **Team Roster & Details**
  - **Team Name / ID:** rewaskhatri02 (ID: 133)
  - **Team Leader:** Rewas Khatri (Solo Entry — Headroom) — [GitHub Profile](https://github.com/Rewaskc02-lang)

## 📦 Repository Structure & Submission Requirements

All project components must be committed inside this repository:

- `paper.md` — Technical Write-up / Research Paper submission
- `/src/` — Source Code, Jupyter Notebooks, and Implementation Scripts
- `/assets/` — Diagrams, Documentation, and Media Assets
# Headroom

When does forecasting justify extra cloud capacity? Headroom replays the same traffic against three worker allocation policies. A campus registration system ramping up to an enrollment deadline behaves differently from one hit by a sudden burst.

Open **src/index.html** in a browser. No install, external account, API key or network connection is needed. The chart compares capacity and demand, with rejected requests shaded orange. Inspect a minute with the slider. Switch policies by selecting their names in the table. Try Flash with a four-minute lag, then change the lag to one minute. Export replay saves the inputs, full allocations and losses in JSON.

## Reproduce

Run `node src/test.js > reproduced.csv` with Node 18 or newer and compare with assets/results.csv using `diff assets/results.csv reproduced.csv`. No packages are needed. Tests cover causality under changes to future traffic, a known lag sequence, cost, integer worker counts, request conservation, malformed input and zero demand. See paper.md for results and limits.

Paste 10–1,440 nonnegative integers up to 100,000, one per minute. Example:

    0,0,0,0,230,250,300,240,0,0

Data stays in memory. A downloaded JSON file includes the original counts. Use only traces you are permitted to share.

## Implementation

model.js contains the deterministic simulator and synthetic workloads. app.js draws the visualization and computes the comparison locally. index.html supplies the layout, controls and accessibility labels. test.js runs the assertions and parameter sweep. The simulator does not provision infrastructure or use paid services.

Codex generated the prototype, synthetic experiments, tests and documentation with AI assistance. No live provider experiment or Adaption training is claimed.
