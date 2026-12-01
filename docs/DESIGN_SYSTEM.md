# Design System — Modern Dark SaaS / Aesthetic Landing

Style baku untuk semua page di project ini.

## Palette
- Background: `#0a0a0a`
- Text utama: `#f5f5f5`
- Text secondary: `rgba(245,245,245,0.5)`
- Accent (default mode):
  - a: `#818cf8` (indigo)
  - b: `#34d399` (emerald)
  - c: `#f472b6` (pink)

## Mode Warna (toggle)
| Mode | bg | a | b | c |
|------|----|---|---|---|
| 0 | `#0a0a0a` | `#818cf8` | `#34d399` | `#f472b6` |
| 1 | `#0a0a0a` | `#f59e0b` | `#ef4444` | `#8b5cf6` |
| 2 | `#0f172a` | `#38bdf8` | `#22d3ee` | `#a78bfa` |
| 3 | `#18181b` | `#fb7185` | `#facc15` | `#4ade80` |

## Tipografi
- Sans: `Space Grotesk` (300, 400, 500, 600, 700)
- Mono: `JetBrains Mono` (400, 500)
- Judul hero: `clamp(3rem, 10vw, 7.5rem)`, `font-bold`, `tracking-tighter`, `leading-[1.05]`
- Badge/mono label: `text-xs`, `font-mono`, `tracking-[2px]`, `uppercase`
- Body: `text-[1.05rem]`, `leading-relaxed`, `font-light`, color `50%`

## Layout
- `min-h-screen flex items-center justify-center`
- Content: `text-center px-10 py-20`, `max-w-[480px]` untuk desc
- Footer: `fixed bottom-8`, `flex justify-center gap-8`, link `text-xs font-mono`

## Elemen
- **Badge**: rounded-full, border `accent/30`, bg `accent/10`, dot pulse `animate-blink`
- **Judul**: 2 baris, baris 2 gradient text + `animate-shimmer`
- **Reveal**: `animate-reveal-up` (delay 0.15s untuk baris 2)
- **Fade down**: `animate-fade-down` (delay 0.4s, 0.6s, 0.8s berurutan)
- **Button**:
  - Primary: `bg-white text-black`, hover `bg-transparent text-white -translate-y-0.5`
  - Ghost: `bg-transparent text-white/70 border white/20`, hover `border white/50 text-white`
  - Ukuran: `px-8 py-3.5 rounded-xl`

## Background
- Grid: 60x60, `rgba(255,255,255,0.03)`, mask radial `ellipse 60% 60%`
- 3 light spot: `w-[500px] h-[500px] blur-[120px]`, posisi corner, `animate-drift`
- Cursor glow: `w-[300px] h-[300px]` radial gradient accent, lerp 0.08

## Animasi
- `revealUp`: `translateY(100%) → 0`, 1s, `cubic-bezier(0.22, 1, 0.36, 1)`
- `fadeDown`: `opacity 0, -10px → 1, 0`, 0.8s, ease-out
- `blink`: 2s infinite
- `drift`: 20-30s ease-in-out infinite (3 variasi)
- `shimmer`: `background-position 300%`, 6s linear infinite

## Teknologi
- Tailwind CSS v3 via CDN
- No framework JS — vanilla JS
- Google Fonts: Space Grotesk + JetBrains Mono

## Template Base
Lihat `index.html` — struktur lengkap.
Page baru: salin layout, ganti content di `stage`, footer, badge.
Mode warna tetap sama (4 palet), toggle tetap jalan.
