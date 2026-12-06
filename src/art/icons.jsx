import React from 'react'

/* Hand-drawn icon set: one stroke language, 24px grid, currentColor. */
const base = {
  width: 20,
  height: 20,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.7,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
}

const make = (paths) =>
  function Icon({ size = 20, className = '', ...rest }) {
    return (
      <svg {...base} width={size} height={size} className={className} {...rest}>
        {paths}
      </svg>
    )
  }

export const IconBook = make(<><path d="M4 5.5c3-1.4 5.5-1.2 8 0 2.5-1.2 5-1.4 8 0v13c-3-1.4-5.5-1.2-8 0-2.5-1.2-5-1.4-8 0z" /><path d="M12 5.6v12.9" /></>)
export const IconCode = make(<><path d="M9 7 4 12l5 5M15 7l5 5-5 5" /><path d="M13.5 4.5 10.5 19.5" /></>)
export const IconBrain = make(<><path d="M12 4.5a3 3 0 0 0-3 3 2.6 2.6 0 0 0-1.5 4.6A3 3 0 0 0 9 17.4a2.8 2.8 0 0 0 3 2.1V4.5z" /><path d="M12 4.5a3 3 0 0 1 3 3 2.6 2.6 0 0 1 1.5 4.6A3 3 0 0 1 15 17.4a2.8 2.8 0 0 1-3 2.1" /></>)
export const IconWave = make(<><path d="M3 12h2M7 8v8M11 5v14M15 9v6M19 11v2" /></>)
export const IconRocket = make(<><path d="M12 3c3.5 2.5 5 6 5 9 0 2-1 3.6-2.5 4.6L12 19l-2.5-2.4C8 15.6 7 14 7 12c0-3 1.5-6.5 5-9z" /><circle cx="12" cy="10" r="1.8" /><path d="M9 17c-1.5 1-2 2.6-2 4 1.6 0 3-.6 4-1.6M15 17c1.5 1 2 2.6 2 4-1.6 0-3-.6-4-1.6" /></>)
export const IconSearch = make(<><circle cx="11" cy="11" r="6" /><path d="M16 16l4.5 4.5" /></>)
export const IconNote = make(<><path d="M6 3.5h9l4 4V20a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4.5a1 1 0 0 1 1-1z" /><path d="M15 3.6V8h4" /><path d="M8.5 12h7M8.5 15.5h5" /></>)
export const IconHighlight = make(<><path d="M4 20h6l2-3" /><path d="M9.5 15.5 17 8a2.5 2.5 0 0 1 3.5 3.5l-7.4 7.4" /><path d="M13 6.5 17.5 11" /></>)
export const IconCheck = make(<><path d="M4.5 12.5 9.5 17.5 20 6.5" /></>)
export const IconChevron = make(<><path d="m7 10 5 5 5-5" /></>)
export const IconArrow = make(<><path d="M5 12h13M13 6.5 18.5 12 13 17.5" /></>)
export const IconPlay = make(<><path d="M8 5.5v13l11-6.5z" /></>)
export const IconSettings = make(<><circle cx="12" cy="12" r="3" /><path d="M12 3.5v2.2M12 18.3v2.2M4.9 7.8l1.9 1.1M17.2 15.1l1.9 1.1M4.9 16.2l1.9-1.1M17.2 8.9l1.9-1.1" /></>)
export const IconDownload = make(<><path d="M12 4v10M8 10.5l4 4 4-4" /><path d="M5 18.5h14" /></>)
export const IconUpload = make(<><path d="M12 20V10M8 13.5l4-4 4 4" /><path d="M5 5.5h14" /></>)
export const IconSun = make(<><circle cx="12" cy="12" r="4" /><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4" /></>)
export const IconMoon = make(<><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z" /></>)
export const IconTimeline = make(<><path d="M6 4v16" /><circle cx="6" cy="8" r="2" /><circle cx="6" cy="16" r="2" /><path d="M10 8h9M10 16h9" /></>)
export const IconSparkle = make(<><path d="M12 3.5 13.8 9l5.5 1.8-5.5 1.8L12 18l-1.8-5.4L4.7 10.8 10.2 9z" /><path d="M18.5 4.5v3M17 6h3" /></>)
export const IconQuiz = make(<><circle cx="12" cy="12" r="8" /><path d="M9.6 9.4a2.5 2.5 0 1 1 3.6 2.3c-.8.4-1.2 1-1.2 1.9" /><circle cx="12" cy="16.6" r=".9" fill="currentColor" stroke="none" /></>)
export const IconLock = make(<><rect x="5" y="10.5" width="14" height="9.5" rx="2.2" /><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5" /></>)
export const IconTarget = make(<><circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="3.4" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3" /></>)
export const IconLayers = make(<><path d="m12 4 8 4.2-8 4.2-8-4.2z" /><path d="m4 12.4 8 4.2 8-4.2M4 16.6l8 4.2 8-4.2" /></>)
export const IconMenu = make(<><path d="M4 7h16M4 12h16M4 17h16" /></>)
export const IconClose = make(<><path d="M6 6l12 12M18 6 6 18" /></>)
export const IconCopy = make(<><rect x="9" y="9" width="11" height="11" rx="2" /><path d="M15 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h3" /></>)
export const IconZoomIn = make(<><circle cx="11" cy="11" r="6" /><path d="M16 16l4.5 4.5M11 8.5v5M8.5 11h5" /></>)
export const IconZoomOut = make(<><circle cx="11" cy="11" r="6" /><path d="M16 16l4.5 4.5M8.5 11h5" /></>)
export const IconFolder = make(<><path d="M3.5 7.5a2 2 0 0 1 2-2h3l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z" /></>)
export const IconFire = make(<><path d="M12 21c3.6 0 6-2.4 6-5.6 0-4.4-4.5-5.9-4.5-10.4-2 1-3 2.6-3 4.4 0 1.6.8 2.4.8 3.4 0 1-.7 1.7-1.6 1.7-1 0-1.7-.9-1.7-2.2C6.6 13.6 6 14.8 6 16c0 3 2.4 5 6 5z" /></>)
export const IconStop = make(<><rect x="6.5" y="6.5" width="11" height="11" rx="2" /></>)
