export function Logo() {
  return (
    <a className="brand" href="#home" aria-label="AkmalDev - на главную">
      <svg viewBox="0 0 44 42" fill="none" aria-hidden="true">
        <path
          d="M19.2 2H28L43 39H31.2L23.1 17.8L14.1 39H2L19.2 2Z"
          fill="#0C082C"
        />
        <path
          d="M19.3 24.3L32.2 18.2L36.6 29L23.7 35.2L19.3 24.3Z"
          fill="#8328FF"
        />
        <path
          d="M32.1 29.4L36.6 29L40.8 39H29.4L26.5 32.1L32.1 29.4Z"
          fill="#6C10FF"
        />
        <path d="M9.2 28.2L21 22.7L18 29.8L5.9 35.4L9.2 28.2Z" fill="#F2EEFA" />
      </svg>
      <span>AkmalDev</span>
    </a>
  );
}

export function TechnologyMarks() {
  return (
    <div
      className="technology-marks"
      aria-label="Технологии: HTML5, CSS3, JavaScript, React, Next.js"
    >
      <svg viewBox="0 0 32 36" role="img" aria-label="HTML5">
        <title>HTML5</title>
        <path fill="#E9502B" d="M2 1h28l-2.6 29L16 34 4.7 30Z" />
        <path fill="#F47744" d="M16 3v28l9.3-2.7L27.6 3Z" />
        <path
          fill="#FFF"
          d="M7.4 7h17l-.5 4H12l.4 4h11.1l-1.1 11L16 28l-6.5-2-.4-5h4l.2 2 2.7.8 2.7-.8.4-4H8.5Z"
        />
      </svg>
      <svg viewBox="0 0 32 36" role="img" aria-label="CSS3">
        <title>CSS3</title>
        <path fill="#3155D9" d="M2 1h28l-2.6 29L16 34 4.7 30Z" />
        <path fill="#4979EF" d="M16 3v28l9.3-2.7L27.6 3Z" />
        <path
          fill="#FFF"
          d="M7.7 7h17l-.5 4-9.7 4h9.3l-1.3 11L16 28l-6.5-2-.4-5h4l.2 2 2.7-.8 2.7-.8.5-4H8.6l-.4-4 9.5-4H8.1Z"
        />
      </svg>
      <svg viewBox="0 0 34 36" role="img" aria-label="JavaScript">
        <title>JavaScript</title>
        <path fill="#F7CF3A" d="M2 3h30v30H2Z" />
        <text
          x="10"
          y="27"
          fill="#17151E"
          fontSize="17"
          fontWeight="800"
          fontFamily="Arial, sans-serif"
        >
          JS
        </text>
      </svg>
      <svg viewBox="0 0 38 38" role="img" aria-label="React">
        <title>React</title>
        <g fill="none" stroke="#376578" strokeWidth="1.5">
          <ellipse cx="19" cy="19" rx="17" ry="6.4" />
          <ellipse
            cx="19"
            cy="19"
            rx="17"
            ry="6.4"
            transform="rotate(60 19 19)"
          />
          <ellipse
            cx="19"
            cy="19"
            rx="17"
            ry="6.4"
            transform="rotate(120 19 19)"
          />
        </g>
        <circle cx="19" cy="19" r="3" fill="#376578" />
      </svg>
      <svg viewBox="0 0 36 36" role="img" aria-label="Next.js">
        <title>Next.js</title>
        <circle cx="18" cy="18" r="17" fill="#111014" />
        <path
          d="M11 25V11h2l14 19M23 11v12"
          stroke="#FFF"
          strokeWidth="1.4"
          fill="none"
        />
      </svg>
    </div>
  );
}
