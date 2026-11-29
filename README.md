# Mars Life Lab

An experimental, browser-based artificial-life simulation set around a fictional enclosed Martian lake. Open `index.html` in a modern browser to run it. No dependencies or build step are required.

Creatures start as simple articulated bodies. Inherited neural weights and body structures mutate as they reproduce. Food, energy, predation and terrain affect survival. Select a creature to inspect its controller and body plan.

## What the model does and does not do

- Terrain is a procedurally generated heightfield with stylised erosion.
- The lake uses a simplified surface-wave grid, not a three-dimensional fluid solver.
- Creatures are drawn with polygonal segments. Terrain and rock contacts use mesh vertices; this is not a complete collision solver.
- Physical units and biology are not calibrated to Mars. The enclosed, warm-water habitat is fictional.
- Evolutionary change is possible, but an observed change or long survival does not by itself prove adaptation.

The simulation runs in the browser and a reset starts a new random population. The controls allow pausing, changing simulation speed and altering food and movement costs.

## Quick check

Run `node tests/smoke.cjs` to check that the simulation advances, population accounting balances and the numerical state stays finite. The test uses a mocked display; it does not replace visual browser testing.
