import * as THREE from "three";
import preset from "../presets/pavilion-view.json" with { type: "json" };
import { createNetworkTargets } from "./createNetworkTargets.js";
import { settings } from "../animation/portfolioTimeline.js";
import { createNetworkConnections } from "./createNetworkConnections.js";
import { createNetworkTrails } from "./createNetworkTrails.js";

// ===== createNetworkData =====
function createNetworkData(nodeTargets, nodeSizes, trailCount) {
  const spherePositions = [];
  const sphereTargets = [];
  const sphereSizes = [];

  const bokehPositions = [];
  const bokehSizes = [];
  const bokehPhases = [];
  let seed = 42;

  function random() {
    seed = (seed * 1664525 + 1013904223) >>> 0;

    return seed / 4294967296;
  }

  function gaussian() {
    const u = Math.max(random(), 0.000001);
    const v = random();

    return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
  }

  const center = new THREE.Vector3().fromArray(preset.camera.target);

  const orientation = new THREE.Quaternion().fromArray(
    preset.camera.quaternion,
  );

  function toWorld(x, y, z) {
    return new THREE.Vector3(x, y, z).applyQuaternion(orientation).add(center);
  }
  const { targets, nodes } = createNetworkTargets(nodeTargets, nodeSizes, random, gaussian, toWorld);
  // Select connected nodes

  const selectedNodes = nodes.filter((_, i) => i % 2 === 0).slice(0, settings.network.maxNodes);
  const { edges, particlePositions, particleTargets, particlePhases } = createNetworkConnections(selectedNodes, random);
  // מסלול של נודים לכל צלע, כדי שהצלעות יהפכו לחיבורי הרשת

  const targetById = new Map(selectedNodes.map((n) => [n.id, n.target]));

  const trails = createNetworkTrails(edges, trailCount).map((trail) =>
    trail.map((id) => targetById.get(id)),
  );

  // GOLDEN SPHERES

  selectedNodes.forEach((node, i) => {
    if (i % 2 === 0) {
      spherePositions.push(...node.source.toArray());
      sphereTargets.push(...node.target.toArray());
      sphereSizes.push(0.08 + random() * 0.14);
    }
  });

  // BOKEH PARTICLES

  for (let i = 0; i < settings.network.bokehParticles; i++) {
    const foreground = random() > 0.6;

    const position = toWorld(
      gaussian() * 15,
      gaussian() * 8,
      foreground ? 3 + random() * 6 : -3 - random() * 8,
    );

    bokehPositions.push(...position.toArray());
    bokehSizes.push(foreground ? 8 + random() * 24 : 2 + random() * 8);
    bokehPhases.push(random() * Math.PI * 2);
  }

  return {
    targets: new Float32Array(targets),

    trails,

    particlePositions: new Float32Array(particlePositions),
    particleTargets: new Float32Array(particleTargets),
    particlePhases: new Float32Array(particlePhases),

    spherePositions: new Float32Array(spherePositions),
    sphereTargets: new Float32Array(sphereTargets),
    sphereSizes: new Float32Array(sphereSizes),

    bokehPositions: new Float32Array(bokehPositions),
    bokehSizes: new Float32Array(bokehSizes),
    bokehPhases: new Float32Array(bokehPhases),
  };
}

export { createNetworkData };
