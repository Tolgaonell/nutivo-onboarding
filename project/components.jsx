// components.jsx — shared building blocks for Nutivo onboarding
// Icons in this file follow the Lucide icon style (https://lucide.dev, ISC license)
// — 24×24 viewBox, 2px round strokes, currentColor.

const NutivoLogo = ({ height = 24 }) => (
  <img
    src="assets/nutivo-logo.png"
    alt="Nutivo"
    style={{ height, width: 'auto', display: 'block' }}
  />
);

// Top bar with logo on left, step badge on right
const TopBar = ({ step, total }) => (
  <div className="top-bar">
    <NutivoLogo height={22} />
    {step != null && (
      <div className="step-badge" aria-label={`Adım ${step}/${total}`}>
        {step}
      </div>
    )}
  </div>
);

// Thin progress dots row (alternative to step badge — used together)
const ProgressDots = ({ step, total }) => {
  const dots = [];
  for (let i = 1; i <= total; i++) {
    const cls = i < step ? 'dot done' : i === step ? 'dot active' : 'dot';
    dots.push(<div key={i} className={cls} />);
  }
  return <div className="dots">{dots}</div>;
};

// Big "Diyetine sor." style headline
const Display = ({ children }) => (
  <h1 className="display">{children}</h1>
);

const Subhead = ({ children }) => (
  <p className="subhead">{children}</p>
);

// Primary green CTA with right-arrow chevron
const PrimaryButton = ({ children, onClick, disabled, icon }) => (
  <button className="btn-primary" onClick={onClick} disabled={disabled}>
    <span>{children}</span>
    <span className="arrow" aria-hidden>
      {icon || (
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <path d="M3 7h8M7.5 3.5L11 7l-3.5 3.5"
            stroke="currentColor" strokeWidth="2"
            strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </span>
  </button>
);

const GhostButton = ({ children, onClick }) => (
  <button className="btn-ghost" onClick={onClick}>{children}</button>
);

const Check = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
    <path d="M2.5 6.2l2.4 2.4 4.6-5.2"
      stroke="white" strokeWidth="2"
      strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

// ─── Goal icons (Lucide) ─────────────────────────────────────
// Kilo ver — trending-down
const IconLoseWeight = () => (
  <svg width="30" height="30" viewBox="0 0 24 24" fill="none"
       stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="22 17 13.5 8.5 8.5 13.5 2 7" />
    <polyline points="16 17 22 17 22 11" />
  </svg>
);
// Kilo al — trending-up
const IconGainWeight = () => (
  <svg width="30" height="30" viewBox="0 0 24 24" fill="none"
       stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
    <polyline points="16 7 22 7 22 13" />
  </svg>
);
// Kilonu koru — balance scale
const IconMaintain = () => (
  <svg width="30" height="30" viewBox="0 0 24 24" fill="none"
       stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" />
    <path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" />
    <path d="M7 21h10" />
    <path d="M12 3v18" />
    <path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2" />
  </svg>
);
// Kas yap — dumbbell
const IconMuscle = () => (
  <svg width="30" height="30" viewBox="0 0 24 24" fill="none"
       stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14.4 14.4 9.6 9.6" />
    <path d="M18.657 21.485a2 2 0 1 1-2.829-2.828l-1.767 1.768a2 2 0 1 1-2.829-2.829l6.364-6.364a2 2 0 1 1 2.829 2.829l-1.768 1.767a2 2 0 1 1 2.828 2.829z" />
    <path d="m21.5 21.5-1.4-1.4" />
    <path d="M3.9 3.9 2.5 2.5" />
    <path d="M6.404 12.768a2 2 0 1 1-2.829-2.829l1.768-1.767a2 2 0 1 1-2.828-2.829l2.828-2.828a2 2 0 1 1 2.829 2.828l1.767-1.768a2 2 0 1 1 2.829 2.829z" />
  </svg>
);

// ─── Gender symbols (Mars ♂ blue / Venus ♀ pink) ────────────
const FigureMale = ({ active }) => {
  const main = active ? '#3B7DB8' : '#9DC4E6';       // soft blue tones
  const fill = active ? 'rgba(59,125,184,0.10)' : 'rgba(157,196,230,0.14)';
  return (
    <svg width="72" height="72" viewBox="0 0 80 80" fill="none">
      <circle cx="32" cy="48" r="18" fill={fill} stroke={main} strokeWidth="5" />
      <path d="M44 36 L62 18"
        stroke={main} strokeWidth="5" strokeLinecap="round" />
      <path d="M50 18 H62 V30"
        stroke={main} strokeWidth="5"
        strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
  );
};
const FigureFemale = ({ active }) => {
  const main = active ? '#C76E94' : '#E8A5BD';       // soft pink tones
  const fill = active ? 'rgba(199,110,148,0.10)' : 'rgba(232,165,189,0.14)';
  return (
    <svg width="72" height="72" viewBox="0 0 80 80" fill="none">
      <circle cx="40" cy="30" r="18" fill={fill} stroke={main} strokeWidth="5" />
      <path d="M40 48 V72"
        stroke={main} strokeWidth="5" strokeLinecap="round" />
      <path d="M30 62 H50"
        stroke={main} strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
};

// ─── Activity icons (Lucide) ────────────────────────────────
// Hareketsiz — armchair / sofa
const IconSitting = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none"
       stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3" />
    <path d="M3 11v5a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v2H7v-2a2 2 0 0 0-4 0Z" />
    <path d="M5 18v2" />
    <path d="M19 18v2" />
  </svg>
);
// Az aktif — walking person (clear silhouette)
const IconWalking = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none"
       stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="13" cy="4" r="2" fill="currentColor" stroke="none" />
    <path d="M13.5 8.5c-1 0-1.8.5-2.3 1.4l-2.4 4.2c-.3.5-.2 1.1.2 1.5l1.8 1.7v4.7" />
    <path d="M14 14.5l3 2 2.5-3" />
    <path d="M8 13l-3 1.5L4 19" />
  </svg>
);
// Orta aktif — running person
const IconRunning = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none"
       stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="16" cy="4" r="2" fill="currentColor" stroke="none" />
    <path d="M15 9c-1 0-1.8.4-2.4 1.2L10 14l3 2.5v5" />
    <path d="M14.5 11.5l2.5 1.5 3-2" />
    <path d="M9.5 13L7 16l-3-.5" />
    <path d="M4 8h3" />
    <path d="M3 11h2" />
  </svg>
);
// Çok aktif — flame
const IconAthlete = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none"
       stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5Z" />
  </svg>
);

const IconArrow = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
    <path d="M3 7h8M7.5 3.5L11 7l-3.5 3.5"
      stroke="currentColor" strokeWidth="2"
      strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

Object.assign(window, {
  NutivoLogo, TopBar, ProgressDots,
  Display, Subhead, PrimaryButton, GhostButton, Check,
  IconLoseWeight, IconGainWeight, IconMaintain, IconMuscle,
  FigureMale, FigureFemale,
  IconSitting, IconWalking, IconRunning, IconAthlete,
  IconArrow,
});
