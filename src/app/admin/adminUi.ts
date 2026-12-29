/**
 * Admin UI — dark theme aligned with main site (wald-950 canvas, teal accents).
 * Style tokens only; import into admin pages/components.
 */

export const adminShell = "min-h-screen bg-wald-950 text-slate-200";
export const adminHeader =
  "bg-wald-900/90 border-b border-white/10 backdrop-blur-sm";
export const adminTitle = "text-2xl font-bold text-slate-100";
export const adminSubtitle = "text-sm text-slate-400";
export const adminSectionTitle = "text-xl font-semibold text-slate-100";
export const adminCard =
  "bg-wald-900/70 border border-white/10 rounded-lg shadow-lg shadow-black/25";
export const adminCardPad = `${adminCard} p-6`;
export const adminTableWrap = `${adminCard} overflow-hidden`;
export const adminThead = "bg-wald-800/60";
export const adminTh =
  "px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider";
export const adminTbody = "divide-y divide-white/10";
export const adminTr = "hover:bg-white/5 transition-colors";
export const adminTdTitle = "text-sm font-medium text-slate-100";
export const adminTdMuted = "text-sm text-slate-400";
export const adminTdMeta = "text-sm text-slate-500";
export const adminBtnPrimary =
  "px-4 py-2 bg-teal-600 hover:bg-teal-500 disabled:bg-slate-600 disabled:text-slate-400 text-white rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400/60 focus-visible:ring-offset-2 focus-visible:ring-offset-wald-950";
export const adminBtnPrimaryLg =
  "px-6 py-2 bg-teal-600 hover:bg-teal-500 disabled:bg-slate-600 text-white font-medium rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400/60 focus-visible:ring-offset-2 focus-visible:ring-offset-wald-950";
export const adminBtnGhost =
  "px-4 py-2 text-sm text-slate-300 hover:text-slate-100 border border-white/15 rounded-md hover:bg-white/5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400/50 focus-visible:ring-offset-2 focus-visible:ring-offset-wald-950";
export const adminBtnSecondary =
  "px-6 py-2 bg-white/10 hover:bg-white/15 text-slate-200 font-medium rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/20 focus-visible:ring-offset-2 focus-visible:ring-offset-wald-950";
export const adminBtnLink =
  "text-teal-400 hover:text-teal-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400/50 rounded";
export const adminBtnDanger =
  "text-red-300 hover:text-red-200 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400/40 rounded";
export const adminBtnDangerBorder =
  "px-4 py-2 text-sm font-medium text-red-300 rounded-md border border-red-500/30 bg-red-500/15 hover:bg-red-500/25 transition-colors";
export const adminTabActive =
  "border-teal-400 text-teal-300";
export const adminTabInactive =
  "border-transparent text-slate-400 hover:text-slate-200 hover:border-white/20";
export const adminTabBar = "flex space-x-8 border-b border-white/10";
export const adminField =
  "w-full px-4 py-2 border border-white/15 rounded-md bg-wald-950/80 text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-teal-500/40";
export const adminFieldDisabled =
  "bg-wald-800/50 text-slate-500 cursor-not-allowed";
export const adminLabel = "block text-sm font-medium text-slate-300 mb-2";
export const adminLabelMuted = "text-sm font-medium text-slate-500";
export const adminMetaValue = "mt-1 text-slate-100";
export const adminMetaBox =
  "mt-1 text-slate-100 whitespace-pre-wrap bg-wald-950/60 border border-white/10 p-4 rounded-md";
export const adminLink = "text-teal-400 hover:text-teal-300 hover:underline";
export const adminBadgeCategory =
  "px-2 py-1 text-xs font-medium bg-teal-500/15 text-teal-300 border border-teal-500/25 rounded";
export const adminListPanel = `${adminCard} divide-y divide-white/10 max-h-[calc(100vh-250px)] overflow-y-auto`;
export const adminListItem =
  "w-full text-left p-4 hover:bg-white/5 transition-colors";
export const adminListItemActive = "bg-teal-500/10";
export const adminColumnPanel =
  "rounded-lg border border-white/10 bg-wald-800/40 p-5";
export const adminColumnTitle =
  "text-sm font-semibold text-slate-100 border-b border-white/10 pb-3";
export const adminDivider = "border-t border-white/10";
export const adminEmpty = "text-center py-12 text-slate-500";
export const adminEmptyPad = "p-8 text-center text-slate-500";
export const adminErrorBox =
  "bg-red-500/15 text-red-300 border border-red-500/30 px-4 py-3 rounded-md text-sm";
export const adminLoading = "text-slate-400";
export const adminLoginCard = `${adminCard} p-8`;
export const adminLoginShell =
  "min-h-screen bg-gradient-to-b from-wald-950 via-wald-900 to-wald-950 flex items-center justify-center px-4";