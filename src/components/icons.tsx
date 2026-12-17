interface P { size?: number }
const base = (size = 20) => ({
  width: size, height: size, viewBox: '0 0 24 24', fill: 'none',
  stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const, 'aria-hidden': true,
});
export const IconWhats = ({ size }: P) => (
  <svg {...base(size)}><path d="M21 12a9 9 0 1 1-16.6 4.6L3 21l4.5-1.3A9 9 0 0 1 21 12Z"/><path d="M9 9.5c.5 2.5 3 5 5.5 5.5l1-1.5 2.5 1c-.3 1.5-1.5 2.5-3 2.3C10.5 16.3 7.7 13.5 7.2 9c-.2-1.5.8-2.7 2.3-3l1 2.5L9 9.5Z"/></svg>
);
export const IconCart = ({ size }: P) => (
  <svg {...base(size)}><path d="M4 5h2l2.4 11h9.8L20 8H7"/><circle cx="9.5" cy="20" r="1.4"/><circle cx="17" cy="20" r="1.4"/></svg>
);
export const IconClock = ({ size }: P) => (
  <svg {...base(size)}><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/></svg>
);
export const IconPin = ({ size }: P) => (
  <svg {...base(size)}><path d="M12 21s7-6.1 7-11a7 7 0 1 0-14 0c0 4.9 7 11 7 11Z"/><circle cx="12" cy="10" r="2.6"/></svg>
);
export const IconBike = ({ size }: P) => (
  <svg {...base(size)}><circle cx="5.5" cy="17" r="3"/><circle cx="18.5" cy="17" r="3"/><path d="M5.5 17 10 9h4l4.5 8M10 9 8.5 5H6M14 9l-1.5-4h3"/></svg>
);
export const IconSearch = ({ size }: P) => (
  <svg {...base(size)}><circle cx="11" cy="11" r="7"/><path d="m20 20-3.8-3.8"/></svg>
);
export const IconPlus = ({ size }: P) => (
  <svg {...base(size)}><path d="M12 5v14M5 12h14"/></svg>
);
export const IconMinus = ({ size }: P) => (
  <svg {...base(size)}><path d="M5 12h14"/></svg>
);
export const IconX = ({ size }: P) => (
  <svg {...base(size)}><path d="M6 6l12 12M18 6L6 18"/></svg>
);
export const IconBell = ({ size }: P) => (
  <svg {...base(size)}><path d="M6 16v-5a6 6 0 1 1 12 0v5l1.5 3h-15L6 16Z"/><path d="M10 21a2.2 2.2 0 0 0 4 0"/></svg>
);
export const IconChat = ({ size }: P) => (
  <svg {...base(size)}><path d="M21 12a8 8 0 0 1-8 8H4l2-3a8 8 0 1 1 15-5Z"/><path d="M8.5 11h.01M12 11h.01M15.5 11h.01"/></svg>
);
export const IconCheck = ({ size }: P) => (
  <svg {...base(size)}><path d="m4.5 12.5 5 5 10-11"/></svg>
);
export const IconHeart = ({ size }: P) => (
  <svg {...base(size)}><path d="M12 20.5S4 15.5 4 9.8A4.6 4.6 0 0 1 12 7a4.6 4.6 0 0 1 8 2.8c0 5.7-8 10.7-8 10.7Z"/></svg>
);
export const IconPot = ({ size }: P) => (
  <svg {...base(size)}><path d="M4 11h16a8 6.5 0 0 1-16 0Z"/><path d="M2.5 11h19M9 7c0-1.8 1.6-1.8 1.6-3.6M13.4 7c0-1.8 1.6-1.8 1.6-3.6"/></svg>
);
