const glyphs = {
  city: <><path d="m3 9 9-5 9 5v9l-9 5-9-5z"/><path d="m3 9 9 5 9-5M12 14v9"/></>,
  list: <><path d="M8 6h13M8 12h13M8 18h13M3 6h1M3 12h1M3 18h1"/></>,
  diagonal: <path d="M5 19 19 5M7 5h12v12"/>,
  plus: <path d="M5 12h14M12 5v14"/>,
  minus: <path d="M5 12h14"/>,
  reset: <><path d="M4 9a8 8 0 1 1 1 8M4 4v5h5"/><circle cx="12" cy="12" r="2"/></>,
  pause: <path d="M9 5v14M15 5v14"/>,
  play: <path d="m8 5 11 7-11 7z"/>,
  close: <path d="m6 6 12 12M18 6 6 18"/>,
  compass: <><path d="m12 2 5 15-5-3-5 3z"/><path d="M12 14v8"/></>,
  back: <path d="M20 12H4m6-6-6 6 6 6"/>,
  copy: <><rect x="8" y="8" width="12" height="12" rx="1"/><path d="M16 4H4v12"/></>,
} as const

export function Icon({ name, size = 18 }: { name: keyof typeof glyphs; size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">{glyphs[name]}</svg>
}
