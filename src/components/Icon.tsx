import type { ReactNode } from 'react'

export type IconName =
  | 'github'
  | 'linkedin'
  | 'imdb'
  | 'email'
  | 'resume'
  | 'menu'
  | 'close'
  | 'sun'
  | 'moon'
  | 'table'
  | 'code'
  | 'pipeline'
  | 'zap'

// SVG paths. GitHub and LinkedIn are the official marks (filled);
// email and resume are outline icons.
const paths: Record<IconName, ReactNode> = {
  github: (
    <path
      fill="currentColor"
      d="M12 .3a12 12 0 0 0-3.8 23.38c.6.12.83-.26.83-.57L9 21.07c-3.34.72-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.08-.74.09-.73.09-.73 1.2.09 1.83 1.24 1.83 1.24 1.07 1.83 2.81 1.3 3.5 1 .1-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.28-1.55 3.29-1.23 3.29-1.23.64 1.66.24 2.88.12 3.18a4.65 4.65 0 0 1 1.23 3.22c0 4.61-2.8 5.63-5.48 5.92.42.36.81 1.1.81 2.22l-.01 3.29c0 .31.2.69.82.57A12 12 0 0 0 12 .3"
    />
  ),
  linkedin: (
    <path
      fill="currentColor"
      d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.23 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0h.01Z"
    />
  ),
  // The IMDb wordmark in a rounded box, with the letters cut out.
  imdb: (
    <>
      <rect width="24" height="14" y="5" rx="2.5" fill="currentColor" />
      <text
        x="12"
        y="15.3"
        textAnchor="middle"
        fontFamily="Arial, Helvetica, sans-serif"
        fontSize="8.6"
        fontWeight="800"
        letterSpacing="-0.3"
        fill="var(--color-paper)"
      >
        IMDb
      </text>
    </>
  ),
  email: (
    <g fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </g>
  ),
  // Three lines: opens the mobile menu.
  menu: (
    <path fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
  ),
  // An X: closes the mobile menu.
  close: (
    <path fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" d="M6 6l12 12M18 6 6 18" />
  ),
  // Switches to the light theme.
  sun: (
    <g fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
    </g>
  ),
  // Switches to the dark theme.
  moon: (
    <path
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"
    />
  ),
  // Service icons (outline style, like email and resume).
  // A grid: spreadsheets turned into an app.
  table: (
    <g fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <path d="M3 9h18M3 15h18M9 3v18" />
    </g>
  ),
  // Angle brackets: code.
  code: (
    <path
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      d="m16 18 6-6-6-6M8 6l-6 6 6 6"
    />
  ),
  // Two connected nodes: a build and deploy pipeline.
  pipeline: (
    <g fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <circle cx="6" cy="6" r="3" />
      <circle cx="18" cy="18" r="3" />
      <path d="M6 9v3a6 6 0 0 0 6 6h3" />
    </g>
  ),
  // A lightning bolt: automation.
  zap: (
    <path
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M13 2 3 14h9l-1 8 10-12h-9l1-8Z"
    />
  ),
  // A document with a download arrow.
  resume: (
    <g fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
      <path d="M14 2v4a2 2 0 0 0 2 2h4" />
      <path d="M12 18v-6" />
      <path d="m9 15 3 3 3-3" />
    </g>
  ),
}

type IconProps = {
  name: IconName
  className?: string
}

/** Decorative icon. The link or button around it must carry the accessible name. */
export function Icon({ name, className = 'size-6' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" className={className}>
      {paths[name]}
    </svg>
  )
}
