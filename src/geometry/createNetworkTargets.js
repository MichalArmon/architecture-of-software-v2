import * as THREE from "three";
import { settings } from "../animation/portfolioTimeline.js";

// ===== createNetworkTargets =====
function createNetworkTargets(nodeTargets, nodeSizes, random, gaussian, toWorld) {
  const targets = [], nodes = [];
  // NETWORK PARAMETERS

  const networkWidth = settings.network.width;
  const networkHeight = settings.network.height;
  const networkDepth = settings.network.depth;

  const backgroundWidth = 12;
  const backgroundHeight = 7;
  const backgroundDepth = 5;

  // Minimum spacing to avoid dense clusters & empty gaps
  const minNodeSpacing = settings.network.minNodeSpacing;
  const placedMainTargets = [];

  function sampleSpreadTarget() {
    let bestCandidate = null;
    let bestMinDist = -1;

    for (let attempt = 0; attempt < 24; attempt++) {
      const angle = random() * Math.PI * 2;
      const radius = Math.sqrt(random());

      const candidate = toWorld(
        Math.cos(angle) * radius * networkWidth,
        Math.sin(angle) * radius * networkHeight,
        (random() - 0.5) * networkDepth,
      );

      let minDist = Infinity;
      for (let j = 0; j < placedMainTargets.length; j++) {
        const d = candidate.distanceTo(placedMainTargets[j]);
        if (d < minDist) minDist = d;
      }

      if (minDist >= minNodeSpacing) {
        return candidate;
      }

      if (minDist > bestMinDist) {
        bestMinDist = minDist;
        bestCandidate = candidate;
      }
    }

    return (
      bestCandidate ??
      toWorld(
        (random() - 0.5) * networkWidth * 1.6,
        (random() - 0.5) * networkHeight * 1.6,
        (random() - 0.5) * networkDepth,
      )
    );
  }

  // Network nodes and background particles

  for (let i = 0; i < nodeSizes.length; i++) {
    const isMainNode = nodeSizes[i] >= 10;

    let target;

    if (isMainNode) {
      target = sampleSpreadTarget();
      placedMainTargets.push(target);
    } else {
      const spread = random() > 0.75 ? 1.5 : 0.65;

      target = toWorld(
        gaussian() * backgroundWidth * spread,
        gaussian() * backgroundHeight * spread,
        (random() - 0.5) * backgroundDepth,
      );
    }

    targets.push(target.x, target.y, target.z);

    if (isMainNode) {
      nodes.push({
        id: i,
        source: new THREE.Vector3(
          nodeTargets[i * 3],
          nodeTargets[i * 3 + 1],
          nodeTargets[i * 3 + 2],
        ),
        target,
      });
    }
  }
  return { targets, nodes };
}

export { createNetworkTargets };
