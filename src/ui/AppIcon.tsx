import {
  Archive,
  CalendarDots,
  GearSix,
  GraduationCap,
  Horse,
  House,
  Lightning,
  MagnifyingGlass,
  BookOpen,
  PuzzlePiece,
  Ranking,
  SquaresFour,
  TrayArrowDown,
  Trophy,
  UserCircle,
  type Icon,
  type IconWeight,
} from '@phosphor-icons/react'

/** Phosphor remains the offline fallback if the icon CDN is unavailable. */
const FALLBACK_ICONS = {
  home: House,
  play: Horse,
  league: Ranking,
  variants: SquaresFour,
  puzzles: PuzzlePiece,
  learn: GraduationCap,
  openings: BookOpen,
  analysis: MagnifyingGlass,
  games: Archive,
  import: TrayArrowDown,
  profile: UserCircle,
  settings: GearSix,
  rush: Lightning,
  daily: CalendarDots,
  trophy: Trophy,
} satisfies Record<string, Icon>

export type AppIconName = keyof typeof FALLBACK_ICONS

/**
 * Free Liquid Glass Icons v1.0 (Prism / Tinted).
 * The set is served as 1024px PNGs; CSS constrains them to the requested UI size.
 * The upstream license permits personal and commercial use without attribution.
 */
const LIQUID_GLASS_IDS: Record<AppIconName, string> = {
  home: 'home',
  play: 'chess',
  league: 'awards',
  variants: 'cards-game',
  puzzles: 'puzzle',
  learn: 'learn',
  openings: 'books',
  analysis: 'brain',
  games: 'archive',
  import: 'upload',
  profile: 'profile',
  settings: 'settings',
  rush: 'timer',
  daily: 'calendar',
  trophy: 'awards',
}

const ICON_BASE = 'https://cdn.liquidglassdesign.com/icon-pack/v1/png/prism/tinted'

/** Navigation and section glyphs use the Liquid Glass pack, with a local glyph fallback. */
export function AppIcon({
  name,
  size = 24,
  weight: _weight = 'bold',
  className = '',
}: {
  name: AppIconName
  size?: number
  weight?: IconWeight
  className?: string
}) {
  const Fallback = FALLBACK_ICONS[name]
  return (
    <span
      className={`relative inline-grid shrink-0 place-items-center ${className}`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <Fallback size={size} weight="bold" className="absolute inset-0" />
      <img
        src={`${ICON_BASE}/${LIQUID_GLASS_IDS[name]}.png`}
        alt=""
        aria-hidden="true"
        width={size}
        height={size}
        loading="eager"
        decoding="async"
        draggable={false}
        className="absolute inset-0 h-full w-full object-contain"
        onError={(event) => {
          // Keep navigation usable offline or if the optional CDN request fails.
          event.currentTarget.style.display = 'none'
        }}
      />
    </span>
  )
}
