

// ===== createGalaxyBuffers =====
function createGalaxyBuffers(random) {
  const nodePositions = [];
  const nodeTargets = [];
  const nodeColors = [];
  const nodeSizes = [];
  const nodePhases = [];

  const linePositions = [];
  const lineTargets = [];
  const lineColors = [];
  const lineOthers = [];
  const lineOtherTargets = [];
  const lineCorners = [];
  const lineFades = [];
  const lineWidths = [];
  function addNode(source, target, color, size) {
    nodePositions.push(source.x, source.y, source.z);

    nodeTargets.push(target.x, target.y, target.z);

    nodeColors.push(...color);
    nodeSizes.push(size);
    nodePhases.push(random() * Math.PI * 2);
  }

  function addLine(
    a,
    b,
    targetA,
    targetB,
    color,
    fadeA = 1,
    fadeB = 1,
    width = 2.3,
  ) {
    function vertex(atEnd, side) {
      const p = atEnd ? b : a;
      const target = atEnd ? targetB : targetA;
      const other = atEnd ? a : b;
      const otherTarget = atEnd ? targetA : targetB;

      linePositions.push(p.x, p.y, p.z);
      lineTargets.push(target.x, target.y, target.z);
      lineOthers.push(other.x, other.y, other.z);
      lineOtherTargets.push(otherTarget.x, otherTarget.y, otherTarget.z);
      lineColors.push(...color);
      lineCorners.push(side, atEnd ? -1 : 1);
      lineFades.push(atEnd ? fadeB : fadeA);
      lineWidths.push(width);
    }

    // Two triangles form one ribbon segment.
    vertex(false, -1);
    vertex(false, 1);
    vertex(true, -1);
    vertex(true, -1);
    vertex(false, 1);
    vertex(true, 1);
  }
  function finish() {
    return {
      nodePositions: new Float32Array(nodePositions),
      nodeTargets: new Float32Array(nodeTargets),
      nodeColors: new Float32Array(nodeColors),
      nodeSizes: new Float32Array(nodeSizes),
      nodePhases: new Float32Array(nodePhases),

      linePositions: new Float32Array(linePositions),
      lineTargets: new Float32Array(lineTargets),
      lineColors: new Float32Array(lineColors),
      lineOthers: new Float32Array(lineOthers),
      lineOtherTargets: new Float32Array(lineOtherTargets),
      lineCorners: new Float32Array(lineCorners),
      lineFades: new Float32Array(lineFades),
      lineWidths: new Float32Array(lineWidths),
    };
  }
  return { addNode, addLine, finish };
}

export { createGalaxyBuffers };
