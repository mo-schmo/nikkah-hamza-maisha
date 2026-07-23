export default function Registry() {
  return (
    <div className="registry">
      <svg
        className="registry__frame"
        viewBox="0 0 400 240"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <rect
          x="6"
          y="6"
          width="388"
          height="228"
          rx="16"
          fill="none"
          stroke="var(--color-gold)"
          strokeWidth="1.5"
        />
        <rect
          x="14"
          y="14"
          width="372"
          height="212"
          rx="10"
          fill="none"
          stroke="var(--color-gold)"
          strokeWidth="0.75"
          opacity="0.6"
        />
        <path
          d="M14 40 C 34 40, 34 14, 54 14"
          fill="none"
          stroke="var(--color-gold)"
          strokeWidth="0.75"
          opacity="0.7"
        />
        <path
          d="M386 40 C 366 40, 366 14, 346 14"
          fill="none"
          stroke="var(--color-gold)"
          strokeWidth="0.75"
          opacity="0.7"
        />
        <path
          d="M14 200 C 34 200, 34 226, 54 226"
          fill="none"
          stroke="var(--color-gold)"
          strokeWidth="0.75"
          opacity="0.7"
        />
        <path
          d="M386 200 C 366 200, 366 226, 346 226"
          fill="none"
          stroke="var(--color-gold)"
          strokeWidth="0.75"
          opacity="0.7"
        />
      </svg>

      <div className="registry__content">
        <p className="registry__lead">
          Your presence is the greatest gift of all.
        </p>
        <p className="registry__body">
          If you would like to contribute to our next chapter, please Zelle
        </p>
        <p className="registry__numbers">
          <a href="tel:+19734778222">973.477.8222</a>
          <span className="registry__or">or</span>
          <a href="tel:+15863447906">586.344.7906</a>
        </p>
      </div>
    </div>
  )
}
