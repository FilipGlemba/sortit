// SVG ikony – farbu preberajú z textu (currentColor), veľkosť cez className

function Icon({ className = 'size-5', children }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  )
}

export const BinIcon = (props) => (
  <Icon {...props}>
    <path d="M4 7h16M9 7V4.5h6V7M6 7l1 13h10l1-13M10 11v5M14 11v5" />
  </Icon>
)

export const ReturnIcon = (props) => (
  <Icon {...props}>
    <path d="M4 10h11a5 5 0 0 1 0 10H9M8 6l-4 4 4 4" />
  </Icon>
)

export const PauseIcon = (props) => (
  <Icon {...props}>
    <path d="M9 5v14M15 5v14" />
  </Icon>
)

export const CloseIcon = (props) => (
  <Icon {...props}>
    <path d="M6 6l12 12M18 6 6 18" />
  </Icon>
)

export const ArrowLeftIcon = (props) => (
  <Icon {...props}>
    <path d="M19 12H5M11 6l-6 6 6 6" />
  </Icon>
)

export const ArrowRightIcon = (props) => (
  <Icon {...props}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </Icon>
)

export const CheckIcon = (props) => (
  <Icon {...props}>
    <path d="m5 12 5 5 9-10" />
  </Icon>
)

export const CrossIcon = (props) => (
  <Icon {...props}>
    <path d="M7 7l10 10M17 7 7 17" />
  </Icon>
)

export const BookIcon = (props) => (
  <Icon {...props}>
    <path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 21V5M8 7h7" />
  </Icon>
)

export const HelpIcon = (props) => (
  <Icon {...props}>
    <circle cx="12" cy="12" r="9" />
    <path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14M12 17.5v.01" />
  </Icon>
)

export const TimerIcon = (props) => (
  <Icon {...props}>
    <circle cx="12" cy="13" r="8" />
    <path d="M12 9v4l2.5 2M10 2h4" />
  </Icon>
)

export const SproutIcon = (props) => (
  <Icon {...props}>
    <path d="M12 21v-9M12 12c0-4 3-7 8-7 0 4-3 7-8 7ZM12 14c0-3-2.5-5.5-7-5.5 0 3 2.5 5.5 7 5.5Z" />
  </Icon>
)

export const GlobeIcon = (props) => (
  <Icon {...props}>
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
  </Icon>
)
