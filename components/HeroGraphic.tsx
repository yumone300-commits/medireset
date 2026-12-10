/** 메인 히어로 그래픽 — 원형 리셋 심볼 + RESET 타이포 + 검색·데이터·AI 연결 구조 */
export default function HeroGraphic() {
  const C = 300;
  const node = (deg: number, r: number) => {
    const t = (deg * Math.PI) / 180;
    return { x: +(C + r * Math.sin(t)).toFixed(1), y: +(C - r * Math.cos(t)).toFixed(1) };
  };
  const nodes = [
    { deg: 305, label: "SEARCH" },
    { deg: 215, label: "DATA" },
    { deg: 145, label: "AI" },
  ].map((n) => ({ ...n, p: node(n.deg, 190), l: node(n.deg, 284) }));

  return (
    <svg viewBox="0 0 640 600" className="h-auto w-full" role="img" aria-label="원형 리셋 화살표와 RESET 타이포그래피, 검색·데이터·AI가 하나로 연결되는 구조를 표현한 메디리셋 브랜드 그래픽">
      {/* 연결선 */}
      <g stroke="#BDBDBD" strokeWidth="1" strokeDasharray="3 6" className="fade-in">
        {nodes.map((n) => (
          <line key={n.label} x1={n.p.x} y1={n.p.y} x2={C} y2={C} />
        ))}
      </g>
      {/* 내부 가이드 원 */}
      <circle cx={C} cy={C} r="190" fill="none" stroke="#D9D9D9" strokeWidth="2" />
      {/* 리셋 화살표 원호 */}
      <path className="reset-arc" d="M 529.1 320.1 A 230 230 0 1 1 447.8 123.8" fill="none" stroke="#E51C32" strokeWidth="36" />
      <polygon points="486,156 471,94 424,150" fill="#E51C32" className="fade-in" />
      {/* 노드 */}
      <g className="fade-in">
        {nodes.map((n) => (
          <g key={n.label}>
            <circle cx={n.p.x} cy={n.p.y} r="7" fill="#fff" stroke="#252525" strokeWidth="2" />
            <text x={n.l.x} y={n.l.y + 4} textAnchor="middle" fontFamily="'Inter Variable', Inter, sans-serif" fontSize="13" fontWeight="700" letterSpacing="2" fill="#757575">{n.label}</text>
          </g>
        ))}
      </g>
      {/* RESET 타이포 */}
      <text x="318" y="356" textAnchor="middle" fontFamily="'Inter Variable', Inter, Arial, sans-serif" fontWeight="900" fontSize="148" letterSpacing="-7" fill="#252525">RESET</text>
      <circle cx="562" cy="342" r="16" fill="#E51C32" />
    </svg>
  );
}
