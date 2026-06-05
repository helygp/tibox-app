// Tibox — shared UI primitives, brand marks & design tokens
// NOTE: token KEYS keep their original names (gold, goldGrad, …) so the screen
// code keeps working, but every VALUE is re-skinned to the Tibox palette:
// lime green (primary) + royal blue / cyan accents + charcoal + light grays.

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
  // "gold" key === Tibox brand green
  gold: 'var(--gold)',
  goldHi: 'var(--gold-hi)',
  goldLo: 'var(--gold-lo)',
  goldGrad: 'linear-gradient(135deg, #8FD14F 0%, #7AC143 50%, #62A82E 100%)',
  goldGradSoft: 'var(--gold-grad-soft)',
  goldSoftBg: 'var(--gold-soft-bg)',
  goldSoftBorder: 'var(--gold-soft-border)',
  // secondary brand accents
  blue: '#2E6FB5',
  cyan: '#2BABE2',
  success: 'var(--success)',
  successBg: 'var(--success-bg)',
  successBorder: 'var(--success-border)',
  navBg: 'var(--nav-bg)',
  fadeMid: 'var(--footer-fade-mid)',
  backdrop: 'var(--backdrop)',
  shadowCard: 'var(--shadow-card)',
  shadowGold: 'var(--shadow-gold)',
  font: '"Plus Jakarta Sans", -apple-system, system-ui, sans-serif',
  display: '"Quicksand", "Plus Jakarta Sans", system-ui, sans-serif',
  mono: '"JetBrains Mono", ui-monospace, Menlo, monospace',
};

// ── The Tibox "smile" / bowl — the signature mark ────────────────
function Smile({ width = 64, color = '#7AC143', style }) {
  return (
    <svg width={width} height={width * 0.5} viewBox="0 0 120 60" fill="none" style={style}>
      <path
        d="M7 9
           C 42 4 78 4 113 9
           C 109 53 92 57 60 57
           C 28 57 11 53 7 9 Z"
        fill={color}
      />
    </svg>
  );
}

// ── Wordmark: lowercase rounded "tibox" + green smile beneath ────
function Logo({ size = 28, onDark = false }) {
  return (
    <div style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', lineHeight: 1 }}>
      <span style={{
        fontFamily: T.display, fontWeight: 700, fontSize: size,
        letterSpacing: -0.01 * size,
        color: onDark ? '#F4F6F2' : 'var(--wordmark)',
      }}>tibox</span>
      <Smile width={size * 1.05} style={{ marginTop: size * 0.06 }} />
    </div>
  );
}

// ── App icon / square "happy box" mark: green tile + white smile ─
function LogoMark({ size = 44 }) {
  return (
    <div style={{
      width: size, height: size, borderRadius: size * 0.26,
      background: T.goldGrad, position: 'relative',
      boxShadow: `0 8px 22px rgba(122,193,67,0.38), inset 0 1px 0 rgba(255,255,255,0.35)`,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
    }}>
      <Smile width={size * 0.56} color="#FFFFFF" />
    </div>
  );
}

// ── The signature unlock dial (recipient "open your gift" moment) ─
function DialLock({ entered = '', screenText, unlocked = false, onDigit, onOpen, onCancel, onMenu, size = 320 }) {
  const digits = ['1','2','3','4','5','6','7','8','9','0'];
  const R = size / 2;
  const ringInset = size * 0.13;        // radius where number buttons sit
  const numR = R - ringInset;
  const btn = size * 0.13;
  // digits span clockwise leaving a gap at the top for menu/cancel
  const start = -52, sweep = 284;
  return (
    <div style={{ position: 'relative', width: size, height: size, margin: '0 auto' }}>
      {/* outer ring */}
      <div style={{
        position: 'absolute', inset: 0, borderRadius: '50%',
        background: 'radial-gradient(circle at 50% 30%, #FCFDFB 0%, #E7EBE3 70%, #D7DCD1 100%)',
        boxShadow: '0 18px 44px rgba(40,60,30,0.18), inset 0 2px 4px rgba(255,255,255,0.9), inset 0 -3px 8px rgba(0,0,0,0.06)',
        border: '1px solid rgba(0,0,0,0.05)',
      }} />

      {/* menu + cancel — cyan pills at the top */}
      {[
        { a: -106, label: '≡', fn: onMenu },
        { a: -74,  label: '✕', fn: onCancel },
      ].map((it, i) => {
        const rad = it.a * Math.PI / 180;
        const x = R + numR * Math.cos(rad) - btn / 2;
        const y = R + numR * Math.sin(rad) - btn / 2;
        return (
          <button key={i} onClick={it.fn} style={{
            position: 'absolute', left: x, top: y, width: btn, height: btn,
            borderRadius: '50%', border: 'none', cursor: 'pointer',
            background: T.cyan, color: '#fff', fontSize: btn * 0.5, fontWeight: 700,
            fontFamily: T.font, boxShadow: '0 3px 8px rgba(43,171,226,0.4)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>{it.label}</button>
        );
      })}

      {/* number buttons */}
      {digits.map((d, i) => {
        const a = (start + (i / (digits.length - 1)) * sweep) * Math.PI / 180;
        const x = R + numR * Math.cos(a) - btn / 2;
        const y = R + numR * Math.sin(a) - btn / 2;
        return (
          <button key={d} onClick={() => onDigit && onDigit(d)} disabled={unlocked} style={{
            position: 'absolute', left: x, top: y, width: btn, height: btn,
            borderRadius: '50%', cursor: unlocked ? 'default' : 'pointer',
            background: '#FFFFFF', color: '#3A3B3D',
            border: '1px solid rgba(0,0,0,0.07)',
            fontFamily: T.display, fontWeight: 700, fontSize: btn * 0.46,
            boxShadow: '0 2px 5px rgba(0,0,0,0.08)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            transition: 'transform 100ms',
          }}
          onMouseDown={e => !unlocked && (e.currentTarget.style.transform = 'scale(0.9)')}
          onMouseUp={e => (e.currentTarget.style.transform = 'scale(1)')}
          onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
          >{d}</button>
        );
      })}

      {/* center hub */}
      <div style={{
        position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%,-50%)',
        width: size * 0.54, height: size * 0.54, borderRadius: '50%',
        background: 'linear-gradient(180deg, #F3F5F1, #E4E8E0)',
        boxShadow: 'inset 0 1px 2px rgba(255,255,255,0.9), 0 2px 6px rgba(0,0,0,0.08)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        gap: size * 0.014, padding: size * 0.02,
      }}>
        <span style={{ fontFamily: T.display, fontWeight: 700, fontSize: size * 0.058, color: 'var(--wordmark)', letterSpacing: -0.3 }}>tibox</span>
        {/* mini screen */}
        <div style={{
          minWidth: size * 0.32, padding: `${size * 0.022}px ${size * 0.03}px`,
          borderRadius: size * 0.03, background: '#15171A',
          color: unlocked ? '#8FD14F' : '#FFFFFF',
          fontFamily: T.display, fontWeight: 700,
          fontSize: unlocked ? size * 0.058 : size * 0.07,
          textAlign: 'center', letterSpacing: unlocked ? 0 : 4,
          minHeight: size * 0.085, display: 'flex', alignItems: 'center', justifyContent: 'center',
          whiteSpace: 'pre',
        }}>
          {screenText !== undefined ? screenText : (entered ? '•'.repeat(entered.length) : '— — — —')}
        </div>
        {/* Abrir */}
        <button onClick={onOpen} disabled={unlocked} style={{
          marginTop: size * 0.008,
          padding: `${size * 0.018}px ${size * 0.055}px`, borderRadius: 999,
          border: 'none', cursor: unlocked ? 'default' : 'pointer',
          background: unlocked ? '#cfd6cb' : T.goldGrad, color: '#fff',
          fontFamily: T.font, fontWeight: 700, fontSize: size * 0.05,
          display: 'inline-flex', alignItems: 'center', gap: 5, whiteSpace: 'nowrap',
          boxShadow: unlocked ? 'none' : '0 4px 10px rgba(122,193,67,0.45)',
        }}>✓ Abrir</button>
      </div>
    </div>
  );
}

// Primary CTA button — green gradient
function GoldButton({ children, onClick, icon, full = true, size = 'md', disabled, style }) {
  const h = size === 'lg' ? 56 : size === 'sm' ? 40 : 50;
  return (
    <button onClick={onClick} disabled={disabled} style={{
      width: full ? '100%' : 'auto', height: h, border: 'none',
      borderRadius: h / 2,
      background: disabled ? T.surfaceHi : T.goldGrad,
      color: disabled ? T.textMute : '#FFFFFF',
      fontFamily: T.font, fontWeight: 700, fontSize: size === 'lg' ? 17 : 15,
      letterSpacing: -0.2,
      display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
      whiteSpace: 'nowrap',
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
      whiteSpace: 'nowrap',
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
          background: i < step ? T.gold : 'var(--track)',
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

// Bottom sheet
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
          fontFamily: T.display, fontSize: 22, fontWeight: 700,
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

// Screen container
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

// Subtle striped placeholder for imagery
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
  T, Smile, Logo, LogoMark, DialLock, GoldButton, GhostButton, Field, StepBar,
  Badge, Sheet, Card, Screen, ScreenHeader, PlaceholderImage,
});
