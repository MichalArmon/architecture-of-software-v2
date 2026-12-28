// הלוגו ברגע אחד של האנימציה. progress הולך מ-0 עד 1:
// 0 עד 0.25     קטעי קו קצרים
// 0.25 עד 0.5   הקווים מתארכים לקווי עזר
// 0.5 עד 0.75   קו המתאר של האותיות מצטייר, וקווי העזר דועכים
// 0.75 עד 1     האותיות מתמלאות בצבע
// letters (צורות האותיות) ו-guides (קווי העזר) מגיעים מ-case-studies.json

const clamp = (value) => Math.min(Math.max(value, 0), 1);

const smooth = (value) => value * value * (3 - 2 * value);

const getPhase = (progress, index) => smooth(clamp(progress * 4 - index));

function LogoFrame({ viewBox, letters, guides, progress }) {
  const [seeds, guide, outline, fill] = [0, 1, 2, 3].map((index) => getPhase(progress, index));

  return (
    <svg viewBox={viewBox} aria-hidden="true" style={{ display: "block", width: "100%" }}>
      <g stroke="var(--accent)" strokeWidth="12" opacity={1 - outline * 0.85 - fill * 0.15}>
        {guides.map((line, index) => (
          <GuideLine key={index} line={line} isSeed={index % 3 === 0} seeds={seeds} guide={guide} />
        ))}
      </g>

      {letters.map((path, index) => (
        <path
          key={index}
          d={path}
          pathLength="1"
          fill="var(--accent)"
          fillOpacity={fill}
          stroke="var(--accent)"
          // הקו נעלם כשהאות מתמלאת, כדי שהלוגו הסופי יהיה בעובי המקורי
          strokeWidth={12 * (1 - fill)}
          strokeDasharray="1"
          strokeDashoffset={1 - outline}
          strokeOpacity={outline > 0 ? 1 : 0}
        />
      ))}
    </svg>
  );
}

// קו עזר גדל מהאמצע החוצה. בסוף הוא עובר מעט את קצות האות, כמו בשרטוט

function GuideLine({ line, isSeed, seeds, guide }) {
  const [x1, y1, x2, y2] = line;

  const start = isSeed ? seeds * 0.35 : 0;
  const size = start + (1.24 - start) * guide;

  if (size === 0) return null;

  const x = (x1 + x2) / 2;
  const y = (y1 + y2) / 2;
  const dx = ((x2 - x1) / 2) * size;
  const dy = ((y2 - y1) / 2) * size;

  return <line x1={x - dx} y1={y - dy} x2={x + dx} y2={y + dy} />;
}

export { LogoFrame };
