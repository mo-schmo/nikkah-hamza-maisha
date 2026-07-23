const PALETTE = {
  peony: ['#efc4cd', '#dd9fb0', '#c67f93'],
  rose: ['#d9a4af', '#c2808f', '#a76476'],
  daisyPetal: '#fdfbf5',
  daisyEdge: '#e7dcc8',
  daisyCenter: '#d7a94e',
  daisySeed: '#a97f2f',
  sunPetal: '#e8be5b',
  sunPetalDeep: '#cf9c39',
  sunCenter: '#6f5230',
  sunSeed: '#4f3a20',
  leaf: '#9aab86',
  leafDeep: '#7d8f68',
  gold: '#c7a65a',
}

const DEG = 180 / Math.PI

function ring(n, radius, render, rot = 0) {
  const out = []
  for (let i = 0; i < n; i += 1) {
    const a = rot + (i / n) * Math.PI * 2
    out.push(render(a, i, Math.cos(a) * radius, Math.sin(a) * radius))
  }
  return out
}

function Peony({ cx = 50, cy = 50, s = 1, r = 0, colors = PALETTE.peony }) {
  const [c1, c2, c3] = colors
  return (
    <g transform={`translate(${cx} ${cy}) scale(${s}) rotate(${r})`}>
      {ring(9, 20, (a, i, px, py) => (
        <ellipse
          key={`o${i}`}
          cx={px}
          cy={py}
          rx={11.5}
          ry={17}
          fill={c1}
          transform={`rotate(${a * DEG + 90} ${px} ${py})`}
        />
      ))}
      {ring(
        7,
        12,
        (a, i, px, py) => (
          <ellipse
            key={`m${i}`}
            cx={px}
            cy={py}
            rx={9}
            ry={12.5}
            fill={c2}
            transform={`rotate(${a * DEG + 90} ${px} ${py})`}
          />
        ),
        0.42,
      )}
      {ring(6, 5, (a, i, px, py) => (
        <circle key={`i${i}`} cx={px} cy={py} r={6} fill={c3} />
      ))}
      <circle r={5} fill={PALETTE.gold} />
    </g>
  )
}

function Rose({ cx = 50, cy = 50, s = 1, r = 0, colors = PALETTE.rose }) {
  const [c1, c2, c3] = colors
  return (
    <g transform={`translate(${cx} ${cy}) scale(${s}) rotate(${r})`}>
      {ring(6, 15, (a, i, px, py) => (
        <ellipse
          key={`o${i}`}
          cx={px}
          cy={py}
          rx={11}
          ry={15}
          fill={c1}
          transform={`rotate(${a * DEG + 90} ${px} ${py})`}
        />
      ))}
      {ring(
        5,
        8,
        (a, i, px, py) => (
          <ellipse
            key={`m${i}`}
            cx={px}
            cy={py}
            rx={8}
            ry={11}
            fill={c2}
            transform={`rotate(${a * DEG + 90} ${px} ${py})`}
          />
        ),
        0.5,
      )}
      <circle r={8} fill={c3} />
      <path
        d="M0 -6 A 6 6 0 0 1 5 4 A 5 5 0 0 1 -4 5 A 4 4 0 0 1 -2 -2"
        fill="none"
        stroke={c1}
        strokeWidth={1.5}
        strokeLinecap="round"
        opacity={0.75}
      />
    </g>
  )
}

function Daisy({ cx = 50, cy = 50, s = 1, r = 0 }) {
  return (
    <g transform={`translate(${cx} ${cy}) scale(${s}) rotate(${r})`}>
      {ring(13, 14, (a, i, px, py) => (
        <ellipse
          key={`p${i}`}
          cx={px}
          cy={py}
          rx={4.4}
          ry={13}
          fill={PALETTE.daisyPetal}
          stroke={PALETTE.daisyEdge}
          strokeWidth={0.6}
          transform={`rotate(${a * DEG + 90} ${px} ${py})`}
        />
      ))}
      <circle r={9} fill={PALETTE.daisyCenter} />
      {ring(8, 5, (a, i, px, py) => (
        <circle key={`s${i}`} cx={px} cy={py} r={1.5} fill={PALETTE.daisySeed} />
      ))}
    </g>
  )
}

function Sunflower({ cx = 50, cy = 50, s = 1, r = 0 }) {
  const petal = (a, i, px, py, fill) => (
    <path
      key={`${fill}${i}`}
      d="M0 -14 C 5 -22 5 -30 0 -36 C -5 -30 -5 -22 0 -14 Z"
      fill={fill}
      transform={`translate(${px} ${py}) rotate(${a * DEG + 90})`}
    />
  )
  return (
    <g transform={`translate(${cx} ${cy}) scale(${s}) rotate(${r})`}>
      {ring(14, 0, (a, i, px, py) => petal(a, i, px, py, PALETTE.sunPetalDeep), 0.22)}
      {ring(14, 0, (a, i, px, py) => petal(a, i, px, py, PALETTE.sunPetal))}
      <circle r={13} fill={PALETTE.sunCenter} />
      {ring(10, 8, (a, i, px, py) => (
        <circle key={`sd${i}`} cx={px} cy={py} r={1.7} fill={PALETTE.sunSeed} />
      ))}
      <circle r={3} fill={PALETTE.sunSeed} />
    </g>
  )
}

function Leaf({ cx = 50, cy = 50, s = 1, r = 0, fill = PALETTE.leaf }) {
  return (
    <g transform={`translate(${cx} ${cy}) scale(${s}) rotate(${r})`}>
      <path
        d="M0 0 C 8 -14 8 -28 0 -40 C -8 -28 -8 -14 0 0 Z"
        fill={fill}
      />
      <line
        x1={0}
        y1={-3}
        x2={0}
        y2={-36}
        stroke={PALETTE.leafDeep}
        strokeWidth={1.3}
        opacity={0.55}
      />
    </g>
  )
}

/**
 * Full assorted bouquet (peony, rose, sunflower, daisies) for feature spots.
 */
export function FloralBouquet({ className = '' }) {
  return (
    <svg
      viewBox="0 0 220 220"
      className={`decor-bouquet ${className}`.trim()}
      aria-hidden="true"
    >
      <g fill="none" stroke={PALETTE.leafDeep} strokeWidth={2.4} opacity={0.65}>
        <path d="M112 214 C 100 164 88 132 96 98" />
        <path d="M112 214 C 124 168 144 142 140 108" />
        <path d="M112 214 C 112 172 110 150 112 122" />
      </g>
      <Leaf cx={84} cy={150} s={1} r={-24} />
      <Leaf cx={142} cy={150} s={1.1} r={26} />
      <Leaf cx={112} cy={170} s={0.9} r={2} />
      <Sunflower cx={150} cy={86} s={0.82} r={6} />
      <Peony cx={78} cy={90} s={0.98} r={-8} />
      <Rose cx={122} cy={62} s={0.82} r={10} />
      <Daisy cx={98} cy={120} s={0.8} r={0} />
      <Daisy cx={142} cy={122} s={0.62} r={18} />
    </svg>
  )
}

/**
 * Corner spray anchored at the top-left origin, flowing toward the center.
 * Flip via CSS transforms to populate the other three corners.
 */
export function FloralCorner({ className = '' }) {
  return (
    <svg
      viewBox="0 0 200 200"
      className={`decor-corner ${className}`.trim()}
      aria-hidden="true"
    >
      <g fill="none" stroke={PALETTE.leafDeep} strokeWidth={1.8} opacity={0.55}>
        <path d="M6 6 C 60 20 100 60 118 118" />
        <path d="M6 30 C 46 40 78 72 88 112" />
      </g>
      <Leaf cx={52} cy={66} s={0.72} r={38} />
      <Leaf cx={92} cy={106} s={0.72} r={64} />
      <Peony cx={38} cy={40} s={0.66} r={-6} />
      <Rose cx={80} cy={70} s={0.56} r={12} />
      <Sunflower cx={108} cy={108} s={0.5} r={0} />
      <Daisy cx={64} cy={100} s={0.46} r={0} />
      <Daisy cx={26} cy={78} s={0.4} r={10} />
    </svg>
  )
}

export { Peony, Rose, Daisy, Sunflower, Leaf }
