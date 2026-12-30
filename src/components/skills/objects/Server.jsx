// שרת: שלוש קופסאות אחת על השנייה. בכל אחת חזית, צד, פתחי אוורור ושלוש נורות

const boxes = [282, 250, 218];

const vents = [0, 1, 2].flatMap((row) => [0, 1, 2, 3, 4, 5, 6].map((column) => ({ row, column })));

function Server() {
  return (
    <g>
      <defs>
        <linearGradient id="server-front" x1="0" x2="1">
          <stop offset="0" stopColor="#8F857A" />
          <stop offset="1" stopColor="#5E564E" />
        </linearGradient>
        <linearGradient id="server-top" x1="0" x2="1">
          <stop offset="0" stopColor="#D8CCBC" />
          <stop offset="1" stopColor="#A5998B" />
        </linearGradient>
      </defs>

      {boxes.map((y) => (
        <g key={y} transform={`translate(0 ${y})`} strokeLinejoin="round">
          <path d="M20 0 48 14V44L20 30Z" fill="#B9AD9E" stroke="#B9AD9E" />
          <path d="M48 14 158 0V30L48 44Z" fill="url(#server-front)" stroke="#8F857A" />
          <path d="M20 0 130-13 158 0 48 14Z" fill="url(#server-top)" stroke="#E9DFD0" strokeWidth="0.8" />

          {/* הטיה קלה, כדי שהפרטים ישבו על החזית */}

          <g transform="matrix(1 -0.127 0 1 48 14)">
            {vents.map(({ row, column }) => (
              <circle
                key={`${row}-${column}`}
                cx={14 + column * 5}
                cy={10 + row * 5}
                r="1.3"
                fill="#2A2622"
              />
            ))}
            <g fill="#FFD48F">
              <circle cx="80" cy="15" r="2" />
              <circle cx="87" cy="15" r="2" />
              <circle cx="94" cy="15" r="2" />
            </g>
          </g>
        </g>
      ))}
    </g>
  );
}

export { Server };
