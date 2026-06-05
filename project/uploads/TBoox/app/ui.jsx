// Tboox — shared UI primitives & design tokens

const T = {
  bg: 'var(--bg)',
  bg2: 'var(--bg2)',
  surface: 'var(--surface)',
  surfaceHi: 'var(--surface-hi)',
  surfaceLo: 'var(--surface-lo)',
  border: 'var(--border)',
  borderHi: 'var(--border-hi)',
  text: 'var(--text)',
  textDim: 'var(--text-dim)',
  textMute: 'var(--text-mute)',
  gold: 'var(--gold)',
  goldHi: 'var(--gold-hi)',
  goldLo: 'var(--gold-lo)',
  goldGrad: 'linear-gradient(135deg, #F5C16B 0%, #E8A04A 45%, #C97A2B 100%)',
  goldGradSoft: 'var(--gold-grad-soft)',
  goldSoftBg: 'var(--gold-soft-bg)',
  goldSoftBorder: 'var(--gold-soft-border)',
  success: 'var(--success)',
  successBg: 'var(--success-bg)',
  successBorder: 'var(--success-border)',
  navBg: 'var(--nav-bg)',
  fadeMid: 'var(--footer-fade-mid)',
  backdrop: 'var(--backdrop)',
  shadowCard: 'var(--shadow-card)',
  shadowGold: 'var(--shadow-gold)',
  font: '"Manrope", -apple-system, system-ui, sans-serif',
  mono: '"JetBrains Mono", ui-monospace, Menlo, monospace',
};

// Tboox wordmark — lowercase, with a small gold dot above the second 'o'
// (suggests a gift ribbon / spark)
function Logo({ size = 28, mono = false }) {
  const c = mono ? T.text : T.goldHi;
  return (
    <div style={{
      fontFamily: T.font, fontWeight: 700, fontSize: size,
      letterSpacing: -0.02 * size, color: T.text, position: 'relative',
      display: 'inline-flex', alignItems: 'baseline', lineHeight: 1,
    }}>
      <span>tboo</span>
      <span style={{ position: 'relative' }}>
        x
        <span style={{
          position: 'absolute', top: -size * 0.42, left: '50%',
          transform: 'translateX(-50%)', width: size * 0.18, height: size * 0.18,
          borderRadius: '50%', background: c,
          boxShadow: `0 0 ${size * 0.6}px ${c}`,
        }} />
      </span>
    </div>
  );
}

function LogoMark({ size = 44 }) {
  // Square mark: gold "T" with a dot bow
  return (
    <div style={{
      width: size, height: size, borderRadius: size * 0.28,
      background: T.goldGrad, position: 'relative',
      boxShadow: `0 6px 20px rgba(232,160,74,0.35), inset 0 1px 0 rgba(255,255,255,0.25)`,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
    }}>
      <svg width={size * 0.5} height={size * 0.5} viewBox="0 0 24 24" fill="none">
        <path d="M4 6h16M12 6v14" stroke="#1A0F03" strokeWidth="2.6" strokeLinecap="round"/>
        <circle cx="12" cy="4.5" r="1.6" fill="#1A0F03"/>
      </svg>
    </div>
  );
}

// Primary CTA button — gold gradient
function GoldButton({ children, onClick, icon, full = true, size = 'md', disabled, style }) {
  const h = size === 'lg' ? 56 : size === 'sm' ? 40 : 50;
  return (
    <button onClick={onClick} disabled={disabled} style={{
      width: full ? '100%' : 'auto', height: h, border: 'none',
      borderRadius: h / 2,
      background: disabled ? T.surfaceHi : T.goldGrad,
      color: disabled ? T.textMute : '#1A0F03',
      fontFamily: T.font, fontWeight: 700, fontSize: size === 'lg' ? 17 : 15,
      letterSpacing: -0.2,
      display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
      cursor: disabled ? 'not-allowed' : 'pointer',
      boxShadow: disabled ? 'none'
        : `${T.shadowGold}, inset 0 1px 0 rgba(255,255,255,0.4)`,
      transition: 'transform 120ms ease, box-shadow 200ms ease',
      ...style,
    }}
    onMouseDown={e => !disabled && (e.currentTarget.style.transform = 'scale(0.98)')}
    onMouseUp={e => (e.currentTarget.style.transform = 'scale(1)')}
    onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
    >
      {icon}{children}
    </button>
  );
}

function GhostButton({ children, onClick, icon, full = true, size = 'md', style }) {
  const h = size === 'lg' ? 56 : size === 'sm' ? 40 : 50;
  return (
    <button onClick={onClick} style={{
      width: full ? '100%' : 'auto', height: h,
      borderRadius: h / 2,
      background: T.surface,
      border: `1px solid ${T.border}`, color: T.text,
      fontFamily: T.font, fontWeight: 600, fontSize: 15,
      letterSpacing: -0.2,
      display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
      cursor: 'pointer',
      backdropFilter: 'blur(8px)',
      ...style,
    }}>{icon}{children}</button>
  );
}

// Text input with floating label feel
function Field({ label, value, onChange, placeholder, type = 'text', icon, suffix }) {
  return (
    <div style={{ marginBottom: 14 }}>
      <div style={{
        fontFamily: T.font, fontSize: 12, color: T.textDim,
        textTransform: 'uppercase', letterSpacing: 1.2, fontWeight: 600,
        marginBottom: 8, marginLeft: 4,
      }}>{label}</div>
      <div style={{
        background: T.surface, border: `1px solid ${T.border}`,
        borderRadius: 16, padding: '0 16px', height: 54,
        display: 'flex', alignItems: 'center', gap: 10,
        transition: 'border-color 200ms',
      }}>
        {icon && <div style={{ color: T.textDim }}>{icon}</div>}
        <input
          type={type} value={value} onChange={onChange} placeholder={placeholder}
          style={{
            flex: 1, background: 'transparent', border: 'none', outline: 'none',
            color: T.text, fontFamily: T.font, fontSize: 16, fontWeight: 500,
            letterSpacing: -0.2,
          }}
        />
        {suffix && <div style={{ color: T.textDim, fontSize: 14 }}>{suffix}</div>}
      </div>
    </div>
  );
}

// Progress bar (1/4 → 4/4)
function StepBar({ step, total = 4 }) {
  return (
    <div style={{ display: 'flex', gap: 6, padding: '0 4px' }}>
      {Array.from({ length: total }).map((_, i) => (
        <div key={i} style={{
          flex: 1, height: 3, borderRadius: 2,
          background: i < step ? T.gold : 'rgba(255,255,255,0.1)',
          transition: 'background 300ms',
        }} />
      ))}
    </div>
  );
}

// Pill / badge
function Badge({ children, tone = 'default', style }) {
  const tones = {
    default: { bg: T.surfaceHi, fg: T.text, br: T.border },
    success: { bg: T.successBg, fg: T.success, br: T.successBorder },
    gold:    { bg: T.goldSoftBg, fg: T.goldHi, br: T.goldSoftBorder },
    dim:     { bg: T.surface, fg: T.textMute, br: T.border },
    soon:    { bg: T.surface, fg: T.textDim, br: T.border },
  };
  const t = tones[tone] || tones.default;
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 6,
      padding: '4px 10px', borderRadius: 999,
      background: t.bg, color: t.fg, border: `1px solid ${t.br}`,
      fontFamily: T.font, fontSize: 11, fontWeight: 600, letterSpacing: 0.2,
      ...style,
    }}>{children}</span>
  );
}

// Bottom sheet (used for partner modal etc)
function Sheet({ open, onClose, title, children, height = 'auto' }) {
  if (!open) return null;
  return (
    <div onClick={onClose} style={{
      position: 'absolute', inset: 0, zIndex: 50,
      background: T.backdrop, backdropFilter: 'blur(4px)',
      animation: 'fadeIn 200ms ease',
    }}>
      <div onClick={e => e.stopPropagation()} style={{
        position: 'absolute', bottom: 0, left: 0, right: 0,
        background: T.bg2, borderRadius: '24px 24px 0 0',
        borderTop: `1px solid ${T.border}`,
        padding: '12px 20px 32px', maxHeight: '92%', overflowY: 'auto',
        animation: 'slideUp 280ms cubic-bezier(.2,.8,.2,1)',
        boxShadow: T.shadowCard,
      }}>
        <div style={{
          width: 36, height: 4, borderRadius: 2,
          background: T.borderHi, margin: '0 auto 16px',
        }} />
        {title && <div style={{
          fontFamily: T.font, fontSize: 22, fontWeight: 700,
          color: T.text, marginBottom: 16, letterSpacing: -0.5,
        }}>{title}</div>}
        {children}
      </div>
    </div>
  );
}

// Card wrapper
function Card({ children, style, onClick, selected }) {
  return (
    <div onClick={onClick} style={{
      background: selected ? T.goldSoftBg : T.surface,
      border: `1px solid ${selected ? T.gold : T.border}`,
      borderRadius: 20, padding: 16,
      cursor: onClick ? 'pointer' : 'default',
      transition: 'border-color 200ms, background 200ms',
      ...style,
    }}>{children}</div>
  );
}

// Screen container — provides scrollable inner area sized for iPhone (390x844 minus chrome)
function Screen({ children, style, dark = true, noScroll = false }) {
  return (
    <div style={{
      width: '100%', height: '100%',
      background: T.bg,
      color: T.text, fontFamily: T.font,
      overflowY: noScroll ? 'hidden' : 'auto',
      overflowX: 'hidden',
      position: 'relative',
      ...style,
    }}>
      {children}
    </div>
  );
}

// Header — small back button + title
function ScreenHeader({ title, onBack, right }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '6px 18px 14px', minHeight: 44,
    }}>
      {onBack ? (
        <button onClick={onBack} style={{
          width: 38, height: 38, borderRadius: 19,
          background: T.surface, border: `1px solid ${T.border}`,
          color: T.text, display: 'flex', alignItems: 'center', justifyContent: 'center',
          cursor: 'pointer',
        }}><IconBack size={18} /></button>
      ) : <div style={{ width: 38 }} />}
      <div style={{
        fontFamily: T.font, fontWeight: 600, fontSize: 15,
        color: T.text, letterSpacing: -0.2,
      }}>{title}</div>
      <div style={{ width: 38, display: 'flex', justifyContent: 'flex-end' }}>{right}</div>
    </div>
  );
}

// Subtle striped placeholder for imagery (the "real" content user would drop)
function PlaceholderImage({ label = 'PHOTO', height = 140, style }) {
  return (
    <div style={{
      height, borderRadius: 14,
      background: T.surface,
      backgroundImage: `repeating-linear-gradient(135deg, var(--surface-hi) 0 8px, transparent 8px 16px)`,
      border: `1px solid ${T.border}`,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      ...style,
    }}>
      <span style={{
        fontFamily: T.mono, fontSize: 10, color: T.textMute,
        letterSpacing: 1.5, textTransform: 'uppercase',
      }}>{label}</span>
    </div>
  );
}

Object.assign(window, {
  T, Logo, LogoMark, GoldButton, GhostButton, Field, StepBar,
  Badge, Sheet, Card, Screen, ScreenHeader, PlaceholderImage,
});
