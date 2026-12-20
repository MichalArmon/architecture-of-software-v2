import { useMemo, useEffect } from "react";
import { createGlowTexture } from "../../geometry/createGlowTexture.js";
import { createInitialGalaxyData } from "../../geometry/createInitialGalaxyData.js";
import { settings } from "../../animation/portfolioTimeline.js";
import { SolidRibLayer } from "../architecture/SolidRibLayer.jsx";
import { LineLayer } from "./LineLayer.jsx";
import { ParticleLayer } from "./ParticleLayer.jsx";

function PavilionGalaxyInitial({
  ribs,
  introRef,
  fadeRef,
  clipPlane,
  galaxyOnly,
}) {
  const texture = useMemo(createGlowTexture, []);
  useEffect(() => () => texture.dispose(), [texture]);
  const data = useMemo(() => createInitialGalaxyData(ribs), [ribs]);
  const style = settings.initial.lines,
    particles = settings.initial.particles;
  // שכבות הקווים המקוריות. ה-LineLayer משנה את הצבע שלהן מלבן לצבע הסופי.
  const lines = [
    [data.accentLines, style.halo, true],
    [data.primaryLines, style.primary, false],
    [data.accentLines, style.accent, false],
    [data.blueLines, style.blue, false],
    [data.transverseLines, style.blue, true],
    [data.diagonalLines, style.diagonal, true],
  ];
  // שכבות החלקיקים מופיעות בהדרגה אחרי ההמרה לקווים.
  const dust = [
    [data.geometryParticles, particles.geometry],
    [data.highlightParticles, particles.highlight],
    [data.goldDust, particles.goldDust],
    [data.blueDust, particles.blueDust],
    [data.endDust, particles.endDust],
  ];
  // הגבולות האופקיים של הפסל

  const waveBounds = useMemo(() => {
    let min = Infinity;
    let max = -Infinity;

    ribs.forEach((rib) => {
      rib.points.forEach((point) => {
        min = Math.min(min, point.x);
        max = Math.max(max, point.x);
      });
    });

    return { min, max };
  }, [ribs]);
  return (
    <group>
      {!galaxyOnly && (
        <SolidRibLayer ribs={ribs} introRef={introRef} clipPlane={clipPlane} />
      )}
      {lines.map(([layer, style, decorative], i) => (
        <LineLayer
          key={i}
          layer={layer}
          {...style}
          introRef={introRef}
          fadeRef={fadeRef}
          decorative={decorative}
          waveBounds={waveBounds}
        />
      ))}
      {dust.map(([positions, style], i) => (
        <ParticleLayer
          key={i}
          positions={positions}
          {...style}
          texture={texture}
          introRef={introRef}
          fadeRef={fadeRef}
        />
      ))}
    </group>
  );
}

export { PavilionGalaxyInitial };
