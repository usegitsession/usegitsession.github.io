// The Git Session mark: an S-shaped branch line running from the session's
// start (amber ring) to the current commit (mint dot).
export default function Mark({ size = 40, title }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
    >
      {title && <title>{title}</title>}
      <path
        d="M44 16C26 16 20 21 20 26.5S26 32 32 32 44 32 44 37.5 38 48 20 48"
        fill="none"
        stroke="var(--gs-signal)"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <circle cx="44" cy="16" r="5.5" fill="var(--gs-ink)" stroke="var(--gs-commit)" strokeWidth="4" />
      <circle cx="20" cy="48" r="7" fill="var(--gs-signal)" />
    </svg>
  )
}
