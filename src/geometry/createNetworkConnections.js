import { settings } from "../animation/portfolioTimeline.js";

// ===== createNetworkConnections =====
function createNetworkConnections(selectedNodes, random) {
  const linePositions = [];
  const lineTargets = [];
  const lineStrengths = [];

  const particlePositions = [];
  const particleTargets = [];
  const particlePhases = [];
  const connections = new Set();
  const degree = new Map();
  const maxDegree = settings.network.maxDegree;

  function getDegree(id) {
    return degree.get(id) ?? 0;
  }

  // CREATE CONNECTION

  function connect(a, b, strength = 1, enforceDegree = true) {
    if (!a || !b || a.id === b.id) return false;

    const key = [a.id, b.id].sort((x, y) => x - y).join("-");

    if (connections.has(key)) return false;

    if (
      enforceDegree &&
      (getDegree(a.id) >= maxDegree || getDegree(b.id) >= maxDegree)
    ) {
      return false;
    }

    connections.add(key);
    degree.set(a.id, getDegree(a.id) + 1);
    degree.set(b.id, getDegree(b.id) + 1);

    linePositions.push(...a.source.toArray(), ...b.source.toArray());

    lineTargets.push(...a.target.toArray(), ...b.target.toArray());

    lineStrengths.push(strength, strength);

    particlePositions.push(...a.target.toArray());

    particleTargets.push(...b.target.toArray());

    particlePhases.push(random());

    return true;
  }

  // MINIMUM SPANNING TREE (keeps graph connected without enforcing maxDegree)

  if (selectedNodes.length > 0) {
    const connected = [selectedNodes[0]];
    const remaining = selectedNodes.slice(1);

    while (remaining.length > 0) {
      let closestA = null;
      let closestB = null;
      let shortestDistance = Infinity;
      let closestIndex = -1;

      connected.forEach((a) => {
        remaining.forEach((b, index) => {
          const distance = a.target.distanceTo(b.target);

          if (distance < shortestDistance) {
            shortestDistance = distance;
            closestA = a;
            closestB = b;
            closestIndex = index;
          }
        });
      });

      connect(closestA, closestB, 1, false);

      connected.push(closestB);
      remaining.splice(closestIndex, 1);
    }
  }

  // SHORT, MEDIUM AND LONG CONNECTIONS (balanced degrees)

  selectedNodes.forEach((a, i) => {
    const neighbors = selectedNodes
      .filter((b) => b.id !== a.id)
      .map((b) => ({
        node: b,
        distance: a.target.distanceTo(b.target),
      }))
      .sort((x, y) => x.distance - y.distance);

    // Short connections
    let addedShort = 0;
    for (const { node } of neighbors) {
      if (addedShort >= 2) break;
      if (connect(a, node, 0.9, true)) addedShort++;
    }

    // Medium connections
    if (i % 2 === 0) {
      const mediumNeighbors = neighbors.slice(3, 10);
      if (mediumNeighbors.length > 0) {
        const medium =
          mediumNeighbors[Math.floor(random() * mediumNeighbors.length)];
        connect(a, medium.node, 0.8, true);
      }
    }

    // Long connections across sparser regions
    if (i % 4 === 0) {
      const longNeighbors = neighbors
        .slice(10, 28)
        .filter((neighbor) => neighbor.distance < 14);
      if (longNeighbors.length > 0) {
        const long = longNeighbors[Math.floor(random() * longNeighbors.length)];
        connect(a, long.node, 0.55, true);
      }
    }
  });
  return { linePositions, lineTargets, lineStrengths, particlePositions, particleTargets, particlePhases };
}

export { createNetworkConnections };
