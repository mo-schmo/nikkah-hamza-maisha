const PINKS = [
  { name: 'Blush', hex: '#F7D9DE' },
  { name: 'Petal', hex: '#F4B8C4' },
  { name: 'Rose', hex: '#E89AA8' },
  { name: 'Dusty Rose', hex: '#D98C9A' },
  { name: 'Mauve', hex: '#C4707F' },
  { name: 'Berry', hex: '#A9546A' },
]

const NEUTRALS = [
  { name: 'White', hex: '#FFFFFF' },
  { name: 'Ivory', hex: '#F2ECDC' },
  { name: 'Beige', hex: '#E9DFC8' },
  { name: 'Taupe', hex: '#D8C7B0' },
]

function isLight(hex) {
  const value = hex.replace('#', '')
  const r = parseInt(value.slice(0, 2), 16)
  const g = parseInt(value.slice(2, 4), 16)
  const b = parseInt(value.slice(4, 6), 16)
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255
  return luminance > 0.7
}

function SwatchRow({ label, swatches }) {
  return (
    <div className="palette-row">
      <p className="label-caps label-caps--sm palette-row__label">{label}</p>
      <ul className="palette-swatches">
        {swatches.map((swatch) => (
          <li key={`${label}-${swatch.name}`} className="palette-swatch">
            <span
              className="palette-swatch__chip"
              style={{
                backgroundColor: swatch.hex,
                borderColor: isLight(swatch.hex)
                  ? 'rgba(44, 58, 79, 0.18)'
                  : 'transparent',
              }}
              title={`${swatch.name} ${swatch.hex}`}
            />
            <span className="palette-swatch__name">{swatch.name}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function ColorPalette() {
  return (
    <div className="palette">
      <SwatchRow label="Blush & rose" swatches={PINKS} />
      <SwatchRow label="Warm neutrals" swatches={NEUTRALS} />
    </div>
  )
}
