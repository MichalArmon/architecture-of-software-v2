// לוח אחד בזווית, כאילו הוא מונח על שולחן.
// מציירים עליו רגיל, במלבן של 240 על 150, וה-matrix מטה את הכול יחד

const tilt = "matrix(0.942 -0.2875 0.667 0.487 36 74)";

// העובי: אותו לוח שוב, כמה פיקסלים למטה

const thickness = [6, 4, 2];

function LayerPanel({ fill, edge, glow, children }) {
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      {thickness.map((y) => (
        <g key={y} transform={`translate(0 ${y})`}>
          <rect
            transform={tilt}
            width="240"
            height="150"
            rx="10"
            fill="#4A3B28"
            stroke={edge}
            opacity="0.6"
          />
        </g>
      ))}

      <g transform={tilt} style={{ filter: glow && "drop-shadow(0 0 8px rgba(255, 200, 117, 0.35))" }}>
        <rect width="240" height="150" rx="10" fill={fill} stroke={edge} strokeWidth="1.4" />
        {children}
      </g>
    </g>
  );
}

export { LayerPanel };
