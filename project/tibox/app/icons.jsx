// Tibox — line icons (thin stroke). Exports to window.

const I = ({ size = 22, stroke = 1.6, children, style }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
       stroke="currentColor" strokeWidth={stroke}
       strokeLinecap="round" strokeLinejoin="round" style={style}>
    {children}
  </svg>
);

const IconHome = (p) => <I {...p}><path d="M3 11.5 12 4l9 7.5"/><path d="M5 10.5V20h14v-9.5"/><path d="M10 20v-5h4v5"/></I>;
const IconPlus = (p) => <I {...p}><path d="M12 5v14M5 12h14"/></I>;
const IconCalendar = (p) => <I {...p}><rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3.5v3M16 3.5v3"/></I>;
const IconUser = (p) => <I {...p}><circle cx="12" cy="8.5" r="3.7"/><path d="M5 20c1.4-3.6 4-5 7-5s5.6 1.4 7 5"/></I>;
const IconGift = (p) => <I {...p}><path d="M3.5 8h17v4h-17z"/><path d="M5 12v8.5h14V12"/><path d="M12 8v12.5"/><path d="M12 8s-3.5 0-4.5-1.5S7.5 3 9 3.5 12 8 12 8s2-3.5 3.5-4.5S18 4.5 17 6 12.5 8 12 8Z"/></I>;
const IconBack = (p) => <I {...p}><path d="M15 5l-7 7 7 7"/></I>;
const IconClose = (p) => <I {...p}><path d="M6 6l12 12M18 6 6 18"/></I>;
const IconCheck = (p) => <I {...p}><path d="M4.5 12.5 10 18l10-12"/></I>;
const IconChevron = (p) => <I {...p}><path d="M9 6l6 6-6 6"/></I>;
const IconChevronDown = (p) => <I {...p}><path d="M6 9l6 6 6-6"/></I>;
const IconCamera = (p) => <I {...p}><path d="M3.5 7.5h3.5l1.5-2.5h7L17 7.5h3.5v11h-17z"/><circle cx="12" cy="13" r="3.6"/></I>;
const IconImage = (p) => <I {...p}><rect x="3.5" y="4.5" width="17" height="15" rx="2.5"/><circle cx="9" cy="10" r="1.8"/><path d="m3.5 16 5-5 5 5 3-3 4 4"/></I>;
const IconSparkle = (p) => <I {...p}><path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6 8.4 8.4M15.6 15.6l2.8 2.8M5.6 18.4 8.4 15.6M15.6 8.4l2.8-2.8"/></I>;
const IconWhats = (p) => <I {...p}><path d="M4 20l1.3-4.5A8 8 0 1 1 8.6 19l-4.6 1Z"/><path d="M9 10c.3 1.3 1.2 2.7 2.5 3.7 1 .8 2.2 1.2 3.2 1.3.4 0 .8-.2 1-.5l.6-.8c.2-.3.2-.6 0-.8l-1.6-1.2c-.2-.2-.5-.1-.7.1l-.5.6c-.7-.3-1.4-.7-2-1.3-.6-.6-1-1.3-1.3-2l.6-.5c.2-.2.3-.5.1-.7L9.7 7c-.2-.3-.5-.4-.8-.2l-.8.6c-.3.2-.5.5-.5.9 0 .4.1.9.4 1.7Z" strokeWidth="1.4"/></I>;
const IconLink = (p) => <I {...p}><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/></I>;
const IconQR = (p) => <I {...p}><rect x="3.5" y="3.5" width="7" height="7"/><rect x="13.5" y="3.5" width="7" height="7"/><rect x="3.5" y="13.5" width="7" height="7"/><path d="M13.5 13.5h2v2M20.5 13.5v3M13.5 17h3M16.5 18.5v2M20.5 18.5v2"/></I>;
const IconShare = (p) => <I {...p}><path d="M12 4v12M7 9l5-5 5 5"/><path d="M5 14v5h14v-5"/></I>;
const IconLock = (p) => <I {...p}><rect x="5" y="11" width="14" height="9.5" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></I>;
const IconPin = (p) => <I {...p}><path d="M12 21s-7-6.5-7-12a7 7 0 0 1 14 0c0 5.5-7 12-7 12Z"/><circle cx="12" cy="9.5" r="2.5"/></I>;
const IconFlower = (p) => <I {...p}><circle cx="12" cy="12" r="2"/><path d="M12 10c0-3 1-5 3-5s3 2 1 4M12 14c0 3 1 5 3 5s3-2 1-4M12 10c0-3-1-5-3-5s-3 2-1 4M12 14c0 3-1 5-3 5s-3-2-1-4M10 12c-3 0-5 1-5 3s2 3 4 1M14 12c3 0 5-1 5 3M14 12c3 0 5 1 5-1s-2-3-4-1M10 12c-3 0-5-1-5 1"/></I>;
const IconCake = (p) => <I {...p}><path d="M4 20h16M5 13h14v7H5z"/><path d="M5 13c0-1.5 1-2.5 2-2.5s2 1 2 2.5 1 2.5 2 2.5 2-1 2-2.5 1-2.5 2-2.5 2 1 2 2.5"/><path d="M8 7v3M12 5.5v4.5M16 7v3"/></I>;
const IconWine = (p) => <I {...p}><path d="M7 3h10l-1.5 7a4 4 0 0 1-8 0z"/><path d="M12 14v6M9 20h6"/></I>;
const IconBag = (p) => <I {...p}><path d="M5 8h14l-1 12.5H6Z"/><path d="M8.5 8V6a3.5 3.5 0 0 1 7 0v2"/></I>;
const IconFilm = (p) => <I {...p}><rect x="3.5" y="4.5" width="17" height="15" rx="2"/><path d="M3.5 9h17M3.5 15h17M8 4.5v15M16 4.5v15"/></I>;
const IconPlay = (p) => <I {...p}><path d="M7 4.5v15l13-7.5z" fill="currentColor"/></I>;
const IconHeart = (p) => <I {...p}><path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.7A4 4 0 0 1 19 10c0 5.5-7 10-7 10Z"/></I>;
const IconMusic = (p) => <I {...p}><path d="M9 18V6l11-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/></I>;
const IconStar = (p) => <I {...p}><path d="m12 3 2.6 6 6.4.6-4.8 4.3 1.4 6.4L12 17l-5.6 3.3 1.4-6.4L3 9.6l6.4-.6Z"/></I>;
const IconMenu = (p) => <I {...p}><path d="M4 6h16M4 12h16M4 18h16"/></I>;
const IconLayers = (p) => <I {...p}><path d="m12 3 9 5-9 5-9-5Z"/><path d="m3 13 9 5 9-5M3 18l9 5 9-5"/></I>;

Object.assign(window, {
  IconHome, IconPlus, IconCalendar, IconUser, IconGift, IconBack, IconClose,
  IconCheck, IconChevron, IconChevronDown, IconCamera, IconImage, IconSparkle,
  IconWhats, IconLink, IconQR, IconShare, IconLock, IconPin, IconFlower,
  IconCake, IconWine, IconBag, IconFilm, IconPlay, IconHeart, IconMusic,
  IconStar, IconMenu, IconLayers,
});
