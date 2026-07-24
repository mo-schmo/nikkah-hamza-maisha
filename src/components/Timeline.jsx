const ICON_PROPS = {
  width: 26,
  height: 26,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.4,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
}

function PlateIcon() {
  return (
    <svg {...ICON_PROPS} aria-hidden="true">
      <circle cx="12" cy="12" r="8.5" />
      <circle cx="12" cy="12" r="4.5" />
    </svg>
  )
}

function RingsIcon() {
  return (
    <svg {...ICON_PROPS} aria-hidden="true">
      <circle cx="9" cy="14" r="5.5" />
      <circle cx="15" cy="14" r="5.5" />
      <path d="M13 4.5 15 2l2 2.5-2 1.5z" />
    </svg>
  )
}

function UtensilsIcon() {
  return (
    <svg {...ICON_PROPS} aria-hidden="true">
      <path d="M6 3v7a2 2 0 0 0 4 0V3" />
      <path d="M8 10v11" />
      <path d="M17 3c-1.7 0-3 2.2-3 5s1.3 4 3 4" />
      <path d="M17 3v18" />
    </svg>
  )
}

function CameraIcon() {
  return (
    <svg {...ICON_PROPS} aria-hidden="true">
      <path d="M3 8.5A1.5 1.5 0 0 1 4.5 7H8l1.3-2h5.4L16 7h3.5A1.5 1.5 0 0 1 21 8.5V18a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18z" />
      <circle cx="12" cy="13" r="3.4" />
    </svg>
  )
}

function CakeIcon() {
  return (
    <svg {...ICON_PROPS} aria-hidden="true">
      <path d="M4 20h16" />
      <path d="M5 20v-7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v7" />
      <path d="M4.5 14.5c1.2 1 2 1 3.2 0s2-1 3.2 0 2 1 3.2 0 2-1 3.2 0" />
      <path d="M12 8V5" />
      <circle cx="12" cy="4" r="0.6" />
    </svg>
  )
}

function HeartIcon() {
  return (
    <svg {...ICON_PROPS} aria-hidden="true">
      <path d="M12 20s-7-4.5-9-9.2C1.5 6.9 3.6 4 6.7 4 9 4 12 6.5 12 6.5S15 4 17.3 4c3.1 0 5.2 2.9 3.7 6.8C19 15.5 12 20 12 20z" />
    </svg>
  )
}

const EVENTS = [
  {
    time: '12:00 PM',
    title: 'Appetizers will be served',
    Icon: PlateIcon,
  },
  {
    time: '1:00 PM',
    title: 'Nikkah ceremony & ring exchange',
    Icon: RingsIcon,
  },
  {
    time: '2:00 – 2:45 PM',
    title: 'Lunch will be served',
    Icon: UtensilsIcon,
  },
  {
    time: 'After lunch',
    title: 'Get your photos with the bride and groom',
    detail: "Bride's side, then Groom's side",
    Icon: CameraIcon,
  },
  {
    time: '3:00 – 3:15 PM',
    title: 'Cake cutting',
    Icon: CakeIcon,
  },
  {
    time: '3:15 – 3:45 PM',
    title: 'Closing',
    Icon: HeartIcon,
  },
]

export default function Timeline() {
  return (
    <ol className="timeline">
      {EVENTS.map((event) => (
        <li key={event.title} className="timeline__item">
          <span className="timeline__marker">
            <event.Icon />
          </span>
          <div className="timeline__body">
            <p className="label-caps label-caps--gold label-caps--sm timeline__time">
              {event.time}
            </p>
            <p className="timeline__title">{event.title}</p>
            {event.detail && (
              <p className="timeline__detail">{event.detail}</p>
            )}
          </div>
        </li>
      ))}
    </ol>
  )
}
