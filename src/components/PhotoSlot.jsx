import './PhotoSlot.css';

/**
 * A brand-styled illustrated panel used where a real photo will eventually
 * go. Deliberately drawn as a scene (not a "missing image" icon) so it reads
 * as an art-directed placeholder rather than a broken asset.
 *
 * TO REPLACE WITH A REAL PHOTO:
 * Swap <PhotoSlot ... /> for a plain <img src="/photos/your-photo.jpg" alt="..." />
 * — keep the same wrapping <div className="..."> around it so sizing/radius stay correct.
 */

const SCENES = {
  family: (
    <svg viewBox="0 0 200 140" fill="none">
      <circle cx="60" cy="55" r="18" fill="var(--scene-fig-1)" />
      <path d="M30 110c2-22 16-35 30-35s28 13 30 35" fill="var(--scene-fig-1)" />
      <circle cx="108" cy="48" r="14" fill="var(--scene-fig-2)" />
      <path d="M84 110c2-18 12-28 24-28s22 10 24 28" fill="var(--scene-fig-2)" />
      <circle cx="148" cy="60" r="11" fill="var(--scene-fig-3)" />
      <path d="M128 110c1.5-14 9-22 20-22s18.5 8 20 22" fill="var(--scene-fig-3)" />
      <path d="M0 112c20-6 40-9 100-9s80 3 100 9v28H0z" fill="var(--scene-ground)" />
    </svg>
  ),
  care: (
    <svg viewBox="0 0 200 140" fill="none">
      <path d="M70 38c-12-12-32-9-37 5-5 13 4 24 37 53 33-29 42-40 37-53-5-14-25-17-37-5z" fill="var(--scene-fig-1)" />
      <circle cx="140" cy="42" r="16" fill="var(--scene-fig-2)" />
      <path d="M112 100c2-20 14-30 28-30s26 10 28 30" fill="var(--scene-fig-2)" />
      <path d="M0 112c20-6 40-9 100-9s80 3 100 9v28H0z" fill="var(--scene-ground)" />
    </svg>
  ),
  community: (
    <svg viewBox="0 0 200 140" fill="none">
      <circle cx="40" cy="50" r="13" fill="var(--scene-fig-1)" />
      <path d="M16 104c2-17 11-27 24-27s22 10 24 27" fill="var(--scene-fig-1)" />
      <circle cx="90" cy="42" r="16" fill="var(--scene-fig-2)" />
      <path d="M62 104c2-21 13-32 28-32s26 11 28 32" fill="var(--scene-fig-2)" />
      <circle cx="140" cy="52" r="13" fill="var(--scene-fig-3)" />
      <path d="M116 104c2-17 11-27 24-27s22 10 24 27" fill="var(--scene-fig-3)" />
      <circle cx="172" cy="56" r="10" fill="var(--scene-fig-1)" />
      <path d="M152 104c1.5-13 8.5-21 20-21s18.5 8 20 21" fill="var(--scene-fig-1)" />
      <path d="M0 106c25-7 50-10 100-10s75 3 100 10v34H0z" fill="var(--scene-ground)" />
    </svg>
  ),
  learning: (
    <svg viewBox="0 0 200 140" fill="none">
      <rect x="55" y="50" width="90" height="60" rx="4" fill="var(--scene-fig-2)" />
      <rect x="65" y="62" width="70" height="6" rx="3" fill="var(--scene-ground)" />
      <rect x="65" y="76" width="50" height="6" rx="3" fill="var(--scene-ground)" />
      <rect x="65" y="90" width="60" height="6" rx="3" fill="var(--scene-ground)" />
      <circle cx="36" cy="44" r="13" fill="var(--scene-fig-1)" />
      <path d="M12 100c2-18 11-28 24-28s22 10 24 28" fill="var(--scene-fig-1)" />
      <circle cx="166" cy="44" r="13" fill="var(--scene-fig-3)" />
      <path d="M142 100c2-18 11-28 24-28s22 10 24 28" fill="var(--scene-fig-3)" />
      <path d="M0 104c25-7 50-10 100-10s75 3 100 10v32H0z" fill="var(--scene-ground)" />
    </svg>
  ),
  hands: (
    <svg viewBox="0 0 200 140" fill="none">
      <path d="M40 75c8-10 22-10 30 0l20 22-14 14-20-18-22 8z" fill="var(--scene-fig-1)" />
      <path d="M160 75c-8-10-22-10-30 0l-20 22 14 14 20-18 22 8z" fill="var(--scene-fig-2)" />
      <circle cx="100" cy="36" r="14" fill="var(--scene-fig-3)" />
      <path d="M74 90c3-20 14-30 26-30s23 10 26 30" fill="var(--scene-fig-3)" />
      <path d="M0 108c25-7 50-10 100-10s75 3 100 10v26H0z" fill="var(--scene-ground)" />
    </svg>
  ),
};

const VARIANT_THEME = {
  '': { fig1: 'var(--color-indigo)', fig2: 'var(--color-coral)', fig3: 'var(--color-indigo-light)', ground: 'rgba(27,35,71,0.12)' },
  'tint-coral': { fig1: 'var(--color-coral)', fig2: 'var(--color-indigo)', fig3: '#F4937F', ground: 'rgba(240,101,79,0.18)' },
  'tint-sage': { fig1: 'var(--color-sage)', fig2: 'var(--color-indigo)', fig3: '#5C8A70', ground: 'rgba(127,163,140,0.22)' },
  'tint-indigo': { fig1: 'var(--color-marigold)', fig2: 'var(--color-paper)', fig3: '#F4C878', ground: 'rgba(251,246,234,0.16)' },
};

export default function PhotoSlot({ label, variant = '', tall = false, scene = 'family' }) {
  const theme = VARIANT_THEME[variant] || VARIANT_THEME[''];
  const style = {
    '--scene-fig-1': theme.fig1,
    '--scene-fig-2': theme.fig2,
    '--scene-fig-3': theme.fig3,
    '--scene-ground': theme.ground,
  };

  return (
    <div className={`photo-slot ${variant} ${tall ? 'photo-slot--tall' : ''}`} style={style}>
      <div className="photo-slot-scene">{SCENES[scene] || SCENES.family}</div>
      {label && (
        <div className="photo-slot-tag">
          <span className="photo-slot-tag-dot" />
          {label}
        </div>
      )}
    </div>
  );
}
