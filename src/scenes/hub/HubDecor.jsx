const SLATE = 'var(--color-slate-blue)'
const CREAM = 'var(--color-cream)'
/* Beige to match the landing-page envelope (keeps the two envelopes consistent). */
const ENV_BEIGE = '#dccfb4'

/**
 * Flat illustration of a Muslim couple (groom in white thobe + kufi, bride in
 * white hijab + veil) holding hands with a pink rose bouquet between them.
 * Gentle CSS animations (breathe / veil flutter / bouquet sway) live in hub.css.
 */
export function NikahCouple({ className = '' }) {
  const WHITE = '#fdfcf9'
  const SHADE = '#e2ddd0'
  const LINE = '#b39aa0'
  const SKIN = '#e7c19c'
  const SKIN2 = '#d6a97e'
  const DARK = '#3b332e'
  const ROSE = '#df6f8e'
  const ROSE_D = '#c14f72'
  const ROSE_L = '#f4aac0'
  const LEAF = '#7ea06b'
  const LEAF_D = '#5f8050'

  const rose = (cx, cy, s, key) => (
    <g key={key} transform={`translate(${cx} ${cy}) scale(${s})`}>
      <circle r="9" fill={ROSE} />
      <path
        d="M0 -6 A6 6 0 0 1 5 4 A5 5 0 0 1 -4 5 A4 4 0 0 1 -2 -2"
        fill="none"
        stroke={ROSE_D}
        strokeWidth="1.3"
      />
      <circle r="3" fill={ROSE_L} />
    </g>
  )

  return (
    <svg
      viewBox="0 0 300 272"
      className={`decor-couple ${className}`.trim()}
      aria-hidden="true"
    >
      <g className="couple__scene">
        <ellipse cx="150" cy="262" rx="98" ry="9" fill={SLATE} opacity="0.12" />

        {/* Groom */}
        <g className="couple__groom">
          <path
            d="M52 262 L60 122 Q62 101 86 97 Q110 101 112 122 L120 262 Z"
            fill={WHITE}
            stroke={LINE}
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path
            d="M112 122 L120 262 L104 262 L108 130 Z"
            fill={SHADE}
            opacity="0.55"
          />
          <path d="M87 101 L89 258" fill="none" stroke={SHADE} strokeWidth="2" />
          <rect x="82" y="86" width="16" height="20" rx="6" fill={SKIN2} />
          <circle cx="90" cy="70" r="26" fill={SKIN} />
          <circle cx="65" cy="73" r="5" fill={SKIN2} />
          <path
            d="M67 66 Q70 101 90 105 Q110 101 113 66 Q105 92 90 92 Q75 92 67 66 Z"
            fill={DARK}
          />
          <path
            d="M64 67 Q66 40 90 38 Q114 40 116 67 Q90 57 64 67 Z"
            fill={WHITE}
            stroke={LINE}
            strokeWidth="1.2"
          />
          <path
            d="M74 61 L74 46 M85 56 L85 43 M96 56 L96 43 M107 61 L107 46"
            stroke={SHADE}
            strokeWidth="1.4"
          />
          <path
            d="M106 130 Q142 150 150 198 Q150 209 139 210 Q127 202 121 178 Q112 150 99 147 Z"
            fill={WHITE}
            stroke={LINE}
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path
            d="M136 200 Q152 195 159 206 Q157 217 143 216 Q132 212 136 200 Z"
            fill={SKIN}
          />
        </g>

        {/* Bride */}
        <g className="couple__bride">
          <g className="couple__veil">
            <path
              d="M214 44 Q276 72 264 206 Q252 252 238 258 L232 120 Q230 72 210 62 Z"
              fill={WHITE}
              stroke={LINE}
              strokeWidth="1.1"
              opacity="0.9"
            />
            <path
              d="M246 122 Q258 172 248 236"
              fill="none"
              stroke={SHADE}
              strokeWidth="1.6"
              opacity="0.7"
            />
          </g>
          <path
            d="M180 262 L188 130 Q192 105 214 101 Q240 107 244 134 L252 262 Z"
            fill={WHITE}
            stroke={LINE}
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path d="M214 105 L214 258" fill="none" stroke={SHADE} strokeWidth="1.6" opacity="0.6" />
          <rect x="206" y="86" width="16" height="20" rx="6" fill={SKIN2} />
          <circle cx="214" cy="72" r="24" fill={SKIN} />
          <path
            d="M187 80 Q185 40 214 38 Q244 40 242 84 Q244 106 225 110 L225 92 Q227 61 214 61 Q201 61 201 92 L201 110 Q186 104 187 80 Z"
            fill={WHITE}
            stroke={LINE}
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
          <path
            d="M197 106 Q214 120 231 106 Q236 126 214 130 Q192 126 197 106 Z"
            fill={WHITE}
            stroke={LINE}
            strokeWidth="1.2"
          />
          <path
            d="M198 132 Q166 150 158 198 Q158 209 169 210 Q181 202 187 178 Q196 150 209 147 Z"
            fill={WHITE}
            stroke={LINE}
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path
            d="M164 202 Q150 197 145 208 Q147 219 161 216 Q172 212 164 202 Z"
            fill={SKIN}
          />
        </g>

        {/* Bouquet */}
        <g className="couple__bouquet">
          <g stroke={LEAF_D} strokeWidth="2.4" fill="none" opacity="0.9">
            <path d="M152 206 L150 164" />
            <path d="M152 205 Q140 188 137 166" />
            <path d="M152 205 Q164 188 167 166" />
          </g>
          <g fill={LEAF}>
            <ellipse cx="132" cy="150" rx="8" ry="4" transform="rotate(-35 132 150)" />
            <ellipse cx="170" cy="150" rx="8" ry="4" transform="rotate(35 170 150)" />
            <ellipse cx="151" cy="132" rx="7" ry="4" />
          </g>
          {[
            [151, 150, 1],
            [137, 156, 0.9],
            [165, 156, 0.9],
            [143, 140, 0.85],
            [159, 140, 0.85],
            [151, 128, 0.8],
          ].map(([x, y, s], i) => rose(x, y, s, i))}
        </g>
      </g>
    </svg>
  )
}

export function EnvelopeMotif({ className = '' }) {
  return (
    <svg
      viewBox="0 0 900 620"
      className={`decor-envelope ${className}`.trim()}
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
    >
      <rect
        x="40"
        y="150"
        width="820"
        height="430"
        rx="18"
        fill={ENV_BEIGE}
        opacity="0.55"
      />
      <path
        d="M40 168 L 450 470 L 860 168"
        fill="none"
        stroke={CREAM}
        strokeWidth="3"
        opacity="0.8"
      />
      <path
        d="M40 168 L 450 30 L 860 168 L 450 300 Z"
        fill={ENV_BEIGE}
        opacity="0.5"
        stroke={CREAM}
        strokeWidth="2"
      />
      <path
        d="M40 580 L 340 360 M860 580 L 560 360"
        stroke={CREAM}
        strokeWidth="2"
        opacity="0.55"
      />
    </svg>
  )
}

