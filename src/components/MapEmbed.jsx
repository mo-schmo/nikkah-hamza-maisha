const DEFAULT_QUERY =
  'Royal Albert Palace, 1050 King Georges Post Rd, Fords, NJ 08863'

export default function MapEmbed({
  query = DEFAULT_QUERY,
  title = 'Map to Royal Albert Palace',
  height = 320,
}) {
  const src = `https://www.google.com/maps?q=${encodeURIComponent(
    query,
  )}&output=embed`

  return (
    <div className="map-embed">
      <iframe
        title={title}
        src={src}
        height={height}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
    </div>
  )
}
