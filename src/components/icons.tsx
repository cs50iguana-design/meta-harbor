/* Lightweight inline icon set (no external icon dependency). */
type P = { className?: string };

const S = ({ children, className }: P & { children: React.ReactNode }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.7"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    {children}
  </svg>
);

export const IconCheck = ({ className }: P) => (
  <S className={className}><path d="M4.5 12.5l5 5 10-11" /></S>
);
export const IconArrowRight = ({ className }: P) => (
  <S className={className}><path d="M4 12h16M14 6l6 6-6 6" /></S>
);
export const IconArrowDown = ({ className }: P) => (
  <S className={className}><path d="M12 4v16M6 14l6 6 6-6" /></S>
);
export const IconChevronLeft = ({ className }: P) => (
  <S className={className}><path d="M15 5l-7 7 7 7" /></S>
);
export const IconChevronRight = ({ className }: P) => (
  <S className={className}><path d="M9 5l7 7-7 7" /></S>
);
export const IconPlay = ({ className }: P) => (
  <S className={className}><path d="M7 5.5v13l11-6.5-11-6.5Z" fill="currentColor" stroke="none" /></S>
);
export const IconPause = ({ className }: P) => (
  <S className={className}><path d="M8 5.5v13M16 5.5v13" strokeWidth="2.4" /></S>
);
export const IconVolume = ({ className }: P) => (
  <S className={className}><path d="M4 9.5v5h3.5L12 19V5L7.5 9.5H4Z" /><path d="M15.5 9a4.2 4.2 0 0 1 0 6" /><path d="M18 6.5a8 8 0 0 1 0 11" /></S>
);
export const IconVolumeOff = ({ className }: P) => (
  <S className={className}><path d="M4 9.5v5h3.5L12 19V5L7.5 9.5H4Z" /><path d="M16 9.5l5 5M21 9.5l-5 5" /></S>
);
export const IconMenu = ({ className }: P) => (
  <S className={className}><path d="M4 7h16M4 12h16M4 17h10" /></S>
);
export const IconX = ({ className }: P) => (
  <S className={className}><path d="M6 6l12 12M18 6L6 18" /></S>
);
export const IconTarget = ({ className }: P) => (
  <S className={className}><circle cx="12" cy="12" r="8.5" /><circle cx="12" cy="12" r="4.5" /><circle cx="12" cy="12" r="1" fill="currentColor" /></S>
);
export const IconSearch = ({ className }: P) => (
  <S className={className}><circle cx="10.5" cy="10.5" r="6.5" /><path d="M15.5 15.5L21 21" /></S>
);
export const IconChart = ({ className }: P) => (
  <S className={className}><path d="M4 20h16" /><path d="M6.5 20v-6M11 20V8M15.5 20v-9M20 20V4.5" /></S>
);
export const IconMegaphone = ({ className }: P) => (
  <S className={className}><path d="M3.5 10.5v3l4 .5 9.5 5.5V4.5L7.5 10l-4 .5Z" /><path d="M20 9.5a3.5 3.5 0 0 1 0 5" /><path d="M7.5 14v4.5a1.8 1.8 0 0 0 3.6 0V14.8" /></S>
);
export const IconVideo = ({ className }: P) => (
  <S className={className}><rect x="3" y="6.5" width="13" height="11" rx="2.5" /><path d="M16 10.5l5-2.5v8l-5-2.5" /></S>
);
export const IconYoutube = ({ className }: P) => (
  <S className={className}><rect x="2.5" y="5.5" width="19" height="13" rx="3.5" /><path d="M10 9.3l5 2.7-5 2.7V9.3Z" fill="currentColor" stroke="none" /></S>
);
export const IconSparkles = ({ className }: P) => (
  <S className={className}><path d="M12 4l1.7 4.3L18 10l-4.3 1.7L12 16l-1.7-4.3L6 10l4.3-1.7L12 4Z" /><path d="M19 15.5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8.8-2Z" /></S>
);
export const IconBrain = ({ className }: P) => (
  <S className={className}><path d="M9.5 4.5A3 3 0 0 0 6.6 7a2.7 2.7 0 0 0-1.8 4.6A2.9 2.9 0 0 0 6.3 16a3 3 0 0 0 3.2 3.5V4.5Z" /><path d="M14.5 4.5A3 3 0 0 1 17.4 7a2.7 2.7 0 0 1 1.8 4.6A2.9 2.9 0 0 1 17.7 16a3 3 0 0 1-3.2 3.5V4.5Z" /><path d="M12 4.5v15" /></S>
);
export const IconEye = ({ className }: P) => (
  <S className={className}><path d="M2.5 12S6 5.8 12 5.8 21.5 12 21.5 12 18 18.2 12 18.2 2.5 12 2.5 12Z" /><circle cx="12" cy="12" r="2.8" /></S>
);
export const IconMail = ({ className }: P) => (
  <S className={className}><rect x="3" y="5.5" width="18" height="13" rx="2.5" /><path d="M4 7.5l8 6 8-6" /></S>
);
export const IconWhatsapp = ({ className }: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.7-1.2A9 9 0 1 0 12 3Zm0 1.8a7.2 7.2 0 0 1 0 14.4c-1.4 0-2.7-.4-3.8-1.1l-.3-.2-2.7.7.7-2.6-.2-.3A7.2 7.2 0 0 1 12 4.8Zm-2.9 3.4c-.2 0-.5.1-.7.3-.3.3-.8.9-.8 1.9s.7 2 1 2.4c.3.4 1.4 2.3 3.6 3.1 1.8.7 2.4.6 2.8.6.5-.1 1.4-.6 1.6-1.2.2-.6.2-1.1.2-1.2-.1-.1-.2-.2-.5-.3l-1.7-.8c-.2-.1-.4-.1-.6.1l-.7.9c-.1.2-.3.2-.5.1-.4-.2-1.3-.5-2.2-1.4-.7-.7-1-1.3-1.1-1.6-.1-.2 0-.4.1-.5l.5-.6c.1-.2.1-.3 0-.5l-.7-1.7c-.1-.3-.3-.4-.5-.4h-.2Z" />
  </svg>
);
export const IconMapPin = ({ className }: P) => (
  <S className={className}><path d="M12 21s-6.5-5.4-6.5-10.2a6.5 6.5 0 0 1 13 0C18.5 15.6 12 21 12 21Z" /><circle cx="12" cy="10.5" r="2.3" /></S>
);
export const IconCopy = ({ className }: P) => (
  <S className={className}><rect x="9" y="9" width="11" height="11" rx="2.2" /><path d="M5 15H4.2A1.7 1.7 0 0 1 2.5 13.3V4.2A1.7 1.7 0 0 1 4.2 2.5h9.1A1.7 1.7 0 0 1 15 4.2V5" /></S>
);
export const IconSend = ({ className }: P) => (
  <S className={className}><path d="M21 3L10.5 13.5" /><path d="M21 3l-6.8 18-3.7-7.5L3 9.8 21 3Z" /></S>
);
export const IconCalendar = ({ className }: P) => (
  <S className={className}><rect x="3.5" y="5" width="17" height="15.5" rx="2.5" /><path d="M3.5 9.5h17M8 2.8V6.5M16 2.8V6.5" /></S>
);
export const IconUsers = ({ className }: P) => (
  <S className={className}><circle cx="9" cy="8.5" r="3.3" /><path d="M3.5 20c.6-3.2 2.8-5 5.5-5s4.9 1.8 5.5 5" /><path d="M15.5 5.6a3.3 3.3 0 0 1 0 5.9M17.5 15.4c1.7.7 2.7 2.2 3 4.6" /></S>
);
export const IconGlobe = ({ className }: P) => (
  <S className={className}><circle cx="12" cy="12" r="8.5" /><path d="M3.5 12h17M12 3.5c2.4 2.6 3.6 5.4 3.6 8.5s-1.2 5.9-3.6 8.5c-2.4-2.6-3.6-5.4-3.6-8.5S9.6 6.1 12 3.5Z" /></S>
);
export const IconZap = ({ className }: P) => (
  <S className={className}><path d="M13 2.5L4.5 13.5H11L10 21.5l8.5-11H12l1-8Z" /></S>
);
export const IconFileText = ({ className }: P) => (
  <S className={className}><path d="M6 2.5h8l4 4v15H6v-19Z" /><path d="M14 2.5v4h4M9 12h6M9 15.5h6M9 8.5h2" /></S>
);
export const IconLayers = ({ className }: P) => (
  <S className={className}><path d="M12 3.5l8.5 4.2L12 12 3.5 7.7 12 3.5Z" /><path d="M4 12l8 4 8-4M4 16l8 4 8-4" /></S>
);
export const IconLightbulb = ({ className }: P) => (
  <S className={className}><path d="M9 17.5c-.2-1.6-.9-2.4-1.8-3.4a6 6 0 1 1 9.6 0c-.9 1-1.6 1.8-1.8 3.4H9Z" /><path d="M9.5 20.5h5" /></S>
);
export const IconShield = ({ className }: P) => (
  <S className={className}><path d="M12 3l7.5 3v5.5c0 4.6-3.1 8.1-7.5 9.5-4.4-1.4-7.5-4.9-7.5-9.5V6L12 3Z" /><path d="M9 11.8l2.2 2.2 3.8-4" /></S>
);
export const IconTrendUp = ({ className }: P) => (
  <S className={className}><path d="M3.5 17l6-6 3.5 3.5 7-7" /><path d="M14 7.5h6v6" /></S>
);
export const IconTrendDown = ({ className }: P) => (
  <S className={className}><path d="M3.5 7l6 6 3.5-3.5 7 7" /><path d="M14 16.5h6v-6" /></S>
);
export const IconSettings = ({ className }: P) => (
  <S className={className}><circle cx="12" cy="12" r="3" /><path d="M12 3.5v2.4M12 18.1v2.4M4.9 7.8l2.1 1.2M17 15l2.1 1.2M4.9 16.2l2.1-1.2M17 9l2.1-1.2" /></S>
);
export const IconRefresh = ({ className }: P) => (
  <S className={className}><path d="M20 12a8 8 0 1 1-2.3-5.6" /><path d="M20 3.5V8h-4.5" /></S>
);
export const IconCamera = ({ className }: P) => (
  <S className={className}><rect x="3" y="7" width="18" height="13" rx="2.5" /><path d="M8.5 7l1.5-3h4l1.5 3" /><circle cx="12" cy="13.5" r="3.2" /></S>
);
