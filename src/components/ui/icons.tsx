// Self-contained SVG icon library — replaces lucide-react with zero npm deps
import React from 'react';

type IconProps = { size?: number } & React.SVGProps<SVGSVGElement>;

const Svg = ({ size = 24, children, ...p }: IconProps & { children: React.ReactNode }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24"
    fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" {...p}>
    {children}
  </svg>
);

export const LayoutDashboard = (p: IconProps) => <Svg {...p}><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><path d="M9 22V12h6v10"/></Svg>;
export const ClipboardList = (p: IconProps) => <Svg {...p}><path d="M16 4h2a2 2 0 012 2v14a2 2 0 01-2 2H6a2 2 0 01-2-2V6a2 2 0 012-2h2"/><path d="M9 2h6a1 1 0 011 1v2a1 1 0 01-1 1H9a1 1 0 01-1-1V3a1 1 0 011-1z"/><path d="M9 12h6M9 16h6M9 8h2"/></Svg>;
export const PlusCircle = (p: IconProps) => <Svg {...p}><circle cx="12" cy="12" r="10"/><path d="M12 8v8M8 12h8"/></Svg>;
export const Plus = (p: IconProps) => <Svg {...p}><path d="M12 5v14M5 12h14"/></Svg>;
export const BarChart3 = (p: IconProps) => <Svg {...p}><path d="M3 3v18h18M18 17V9M13 17V5M8 17v-3"/></Svg>;
export const Gift = (p: IconProps) => <Svg {...p}><path d="M20 12v10H4V12M2 7h20v5H2zM12 22V7M12 7H7.5a2.5 2.5 0 010-5C11 2 12 7 12 7zM12 7h4.5a2.5 2.5 0 000-5C13 2 12 7 12 7z"/></Svg>;
export const User = (p: IconProps) => <Svg {...p}><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></Svg>;
export const Users = (p: IconProps) => <Svg {...p}><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/></Svg>;
export const ChevronLeft = (p: IconProps) => <Svg {...p}><path d="M15 18l-6-6 6-6"/></Svg>;
export const ChevronRight = (p: IconProps) => <Svg {...p}><path d="M9 18l6-6-6-6"/></Svg>;
export const ChevronDown = (p: IconProps) => <Svg {...p}><path d="M6 9l6 6 6-6"/></Svg>;
export const ChevronUp = (p: IconProps) => <Svg {...p}><path d="M18 15l-6-6-6 6"/></Svg>;
export const Sparkles = (p: IconProps) => <Svg {...p}><path d="M12 3l1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5zM5 3l.75 2.25L8 6l-2.25.75L5 9l-.75-2.25L2 6l2.25-.75zM19 13l.75 2.25L22 16l-2.25.75L19 19l-.75-2.25L16 16l2.25-.75z"/></Svg>;
export const Search = (p: IconProps) => <Svg {...p}><circle cx="11" cy="11" r="6"/><path d="M21 21l-4.35-4.35"/></Svg>;
export const Bell = (p: IconProps) => <Svg {...p}><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0"/></Svg>;
export const Settings = (p: IconProps) => <Svg {...p}><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/></Svg>;
export const Wallet = (p: IconProps) => <Svg {...p}><rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 3H6a2 2 0 00-2 2v2"/><circle cx="16" cy="13" r="1" fill="currentColor" stroke="none"/></Svg>;
export const TrendingUp = (p: IconProps) => <Svg {...p}><path d="M23 6l-9.5 9.5-5-5L1 18M17 6h6v6"/></Svg>;
export const TrendingDown = (p: IconProps) => <Svg {...p}><path d="M23 18l-9.5-9.5-5 5L1 6M17 18h6v-6"/></Svg>;
export const Coins = (p: IconProps) => <Svg {...p}><circle cx="12" cy="12" r="9"/><path d="M14.8 9A2 2 0 0013 8h-2a2 2 0 000 4h2a2 2 0 010 4h-2a2 2 0 01-1.8-1M12 7v2M12 15v2"/></Svg>;
export const ArrowRight = (p: IconProps) => <Svg {...p}><path d="M5 12h14M12 5l7 7-7 7"/></Svg>;
export const CheckCircle2 = (p: IconProps) => <Svg {...p}><circle cx="12" cy="12" r="10"/><path d="M9 12l2 2 4-4"/></Svg>;
export const Clock = (p: IconProps) => <Svg {...p}><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></Svg>;
export const ThumbsUp = (p: IconProps) => <Svg {...p}><path d="M14 9V5a3 3 0 00-3-3l-4 9v11h11.28a2 2 0 002-1.7l1.38-9a2 2 0 00-2-2.3H14z"/><path d="M7 22H4a2 2 0 01-2-2v-7a2 2 0 012-2h3"/></Svg>;
export const ThumbsDown = (p: IconProps) => <Svg {...p}><path d="M10 15v4a3 3 0 003 3l4-9V2H5.72a2 2 0 00-2 1.7l-1.38 9a2 2 0 002 2.3H10z"/><path d="M17 2h2.67A2.31 2.31 0 0122 4v7a2.31 2.31 0 01-2.33 2H17"/></Svg>;
export const Minus = (p: IconProps) => <Svg {...p}><path d="M5 12h14"/></Svg>;
export const MessageCircle = (p: IconProps) => <Svg {...p}><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/></Svg>;
export const HelpCircle = (p: IconProps) => <Svg {...p}><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 015.83 1c0 2-3 3-3 3M12 17h.01"/></Svg>;
export const Star = (p: IconProps) => <Svg {...p}><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></Svg>;
export const Trophy = (p: IconProps) => <Svg {...p}><path d="M8 21h8M12 17v4M7 4H4a2 2 0 000 4c0 4 5 7 8 8 3-1 8-4 8-8a2 2 0 000-4h-3M7 4h10v6a5 5 0 01-10 0V4z"/></Svg>;
export const Zap = (p: IconProps) => <Svg {...p}><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></Svg>;
export const Target = (p: IconProps) => <Svg {...p}><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></Svg>;
export const Trash2 = (p: IconProps) => <Svg {...p}><path d="M3 6h18M19 6l-1 14H6L5 6M8 6V4h8v2M10 11v6M14 11v6"/></Svg>;
export const X = (p: IconProps) => <Svg {...p}><path d="M18 6L6 18M6 6l12 12"/></Svg>;
export const Filter = (p: IconProps) => <Svg {...p}><path d="M22 3H2l8 9.46V19l4 2v-8.54L22 3z"/></Svg>;
export const Download = (p: IconProps) => <Svg {...p}><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3"/></Svg>;
export const Share2 = (p: IconProps) => <Svg {...p}><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.59 13.51l6.83 3.98M15.41 6.51l-6.82 3.98"/></Svg>;
export const Edit3 = (p: IconProps) => <Svg {...p}><path d="M12 20h9M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z"/></Svg>;
export const Eye = (p: IconProps) => <Svg {...p}><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></Svg>;
export const Lock = (p: IconProps) => <Svg {...p}><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0110 0v4"/></Svg>;
export const Shield = (p: IconProps) => <Svg {...p}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></Svg>;
export const Activity = (p: IconProps) => <Svg {...p}><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></Svg>;
export const Globe = (p: IconProps) => <Svg {...p}><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/></Svg>;
export const Copy = (p: IconProps) => <Svg {...p}><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/></Svg>;
export const ExternalLink = (p: IconProps) => <Svg {...p}><path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3"/></Svg>;
export const MoreVertical = (p: IconProps) => <Svg {...p} fill="currentColor" stroke="none"><circle cx="12" cy="5" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="12" cy="19" r="1.5"/></Svg>;
export const Check = (p: IconProps) => <Svg {...p}><path d="M20 6L9 17l-5-5"/></Svg>;
export const Info = (p: IconProps) => <Svg {...p}><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></Svg>;
export const AlertCircle = (p: IconProps) => <Svg {...p}><circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/></Svg>;
export const RefreshCw = (p: IconProps) => <Svg {...p}><path d="M23 4v6h-6M1 20v-6h6M3.51 9a9 9 0 0114.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0020.49 15"/></Svg>;
export const BarChart2 = (p: IconProps) => <Svg {...p}><path d="M18 20V10M12 20V4M6 20v-6"/></Svg>;
export const PieChart = (p: IconProps) => <Svg {...p}><path d="M21.21 15.89A10 10 0 118 2.83M22 12A10 10 0 0012 2v10z"/></Svg>;
export const FileText = (p: IconProps) => <Svg {...p}><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><path d="M14 2v6h6M16 13H8M16 17H8M10 9H8"/></Svg>;
export const Send = (p: IconProps) => <Svg {...p}><path d="M22 2L11 13M22 2L15 22l-4-9-9-4 20-7z"/></Svg>;
export const Repeat = (p: IconProps) => <Svg {...p}><path d="M17 1l4 4-4 4M3 11V9a4 4 0 014-4h14M7 23l-4-4 4-4M21 13v2a4 4 0 01-4 4H3"/></Svg>;
export const Menu = (p: IconProps) => <Svg {...p}><path d="M3 12h18M3 6h18M3 18h18"/></Svg>;
export const Phone = (p: IconProps) => <Svg {...p}><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.8a19.79 19.79 0 01-3.07-8.64 2 2 0 012-2.18h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 6a16 16 0 006.91 6.91l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></Svg>;
export const FileQuestion = (p: IconProps) => <Svg {...p}><path d="M14.5 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V7.5L14.5 2z"/><path d="M14 2v6h6M9.09 11.23a2 2 0 013.91.43c0 1.2-1.5 1.5-1.5 2.5M12 17h.01"/></Svg>;
export const SlidersHorizontal = (p: IconProps) => <Svg {...p}><path d="M21 4h-7M10 4H3M21 12H11M7 12H3M21 20H15M11 20H3M10 2v4M7 10v4M15 18v4"/></Svg>;
export const ArrowUpRight = (p: IconProps) => <Svg {...p}><path d="M7 17L17 7M7 7h10v10"/></Svg>;
export const Flame = (p: IconProps) => <Svg {...p}><path d="M8.5 14.5A2.5 2.5 0 0011 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 11-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 002.5 2.5z"/></Svg>;
export const Timer = (p: IconProps) => <Svg {...p}><path d="M10 2h4M12 14l3-3"/><circle cx="12" cy="14" r="8"/></Svg>;
export const Type = (p: IconProps) => <Svg {...p}><path d="M4 7V4h16v3M9 20h6M12 4v16"/></Svg>;
export const Calendar = (p: IconProps) => <Svg {...p}><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><path d="M16 2v4M8 2v4M3 10h18"/></Svg>;
export const LogOut = (p: IconProps) => <Svg {...p}><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9"/></Svg>;
export const ShieldCheck = (p: IconProps) => <Svg {...p}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10zM9 12l2 2 4-4"/></Svg>;


