// מסד נתונים: גליל משלוש טבעות, עם פס אור זהוב ביניהן

const rings = [278, 252, 226];

function Database() {
  return (
    <g>
      <defs>
        <linearGradient id="database-side" x1="0" x2="1">
          <stop offset="0" stopColor="#6B6259" />
          <stop offset="0.3" stopColor="#CFC3B4" />
          <stop offset="1" stopColor="#4F4841" />
        </linearGradient>
      </defs>

      <path d="M258 306V312A54 14 0 0 0 366 312V306Z" fill="url(#database-side)" />
      <ellipse cx="312" cy="306" rx="54" ry="14" fill="#8F857A" />

      {rings.map((y, index) => (
        <g key={y} transform={`translate(312 ${y})`}>
          <path d="M-46 0V25A46 12 0 0 0 46 25V0Z" fill="url(#database-side)" />
          <ellipse rx="46" ry="12" fill={index === 2 ? "#C9BDAE" : "#7A7067"} />
          {index < 2 && <path d="M-46 0A46 12 0 0 0 46 0" fill="none" stroke="#FFC875" strokeWidth="2.4" />}
        </g>
      ))}

      <ellipse cx="312" cy="226" rx="46" ry="12" fill="none" stroke="#E9DFD0" strokeWidth="0.8" />
    </g>
  );
}

export { Database };
