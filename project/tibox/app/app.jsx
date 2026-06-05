// Tibox — main App with screen routing, bottom nav, and demo navigator

// Lightweight Agenda screen (for bottom nav target)
function ScreenAgenda({ go }) {
  const events = [
    { day: 'HOJE',          name: 'Lembrete: ligar para Pai',         tone: 'gold' },
    { day: 'AMANHÃ',        name: 'Aniversário · Bia',                tone: 'default' },
    { day: '15 JUN',        name: 'Mariana abre o presente',          tone: 'gold' },
    { day: '24 JUN',        name: 'Aniversário · João',               tone: 'default' },
    { day: '11 JUL',        name: 'Aniversário · Ana',                tone: 'default' },
  ];
  return (
    <Screen>
      <div style={{ padding: '12px 20px 100px' }}>
        <div style={{ fontSize: 28, fontWeight: 700, letterSpacing: -0.7, marginTop: 8, marginBottom: 22 }}>Agenda</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {events.map((e, i) => (
            <div key={i} style={{
              display: 'flex', alignItems: 'center', gap: 14,
              padding: 14, background: T.surface,
              border: `1px solid ${T.border}`, borderRadius: 16,
            }}>
              <div style={{
                minWidth: 64, padding: '10px 8px', textAlign: 'center', borderRadius: 12,
                background: e.tone === 'gold' ? T.goldGradSoft : T.surfaceHi,
                border: `1px solid ${e.tone === 'gold' ? 'rgba(122,193,67,0.2)' : T.border}`,
              }}>
                <div style={{ fontFamily: T.mono, fontSize: 10, color: e.tone === 'gold' ? T.goldHi : T.textDim, letterSpacing: 1 }}>
                  {e.day}
                </div>
              </div>
              <div style={{ flex: 1, fontSize: 14, fontWeight: 500, letterSpacing: -0.2 }}>{e.name}</div>
              <IconChevron size={16} style={{ color: T.textMute }} />
            </div>
          ))}
        </div>
      </div>
    </Screen>
  );
}

// Lightweight Profile screen
function ScreenProfile({ go }) {
  const stats = [
    { v: '12', l: 'Presentes' },
    { v: '8',  l: 'Pessoas' },
    { v: 'Free', l: 'Plano' },
  ];
  const items = [
    { i: <IconSparkle size={18}/>, t: 'Upgrade para Pro', s: 'HD, sem marca, ilimitado', go: 'upgrade', gold: true },
    { i: <IconWhats   size={18}/>, t: 'Conectar WhatsApp' },
    { i: <IconStar    size={18}/>, t: 'Ser parceiro local',  s: 'Adicione seu negócio' },
    { i: <IconLayers  size={18}/>, t: 'Histórico completo' },
  ];
  return (
    <Screen>
      <div style={{ padding: '16px 20px 100px' }}>
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 22 }}>
          <div style={{
            width: 62, height: 62, borderRadius: 31,
            background: 'linear-gradient(135deg, #7AC143, #2E6FB5)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 22, fontWeight: 700, color: '#FFFFFF',
          }}>H</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 20, fontWeight: 700, letterSpacing: -0.4 }}>Hely Souza</div>
            <div style={{ fontSize: 13, color: T.textDim, marginTop: 2 }}>hely@mytibox.com</div>
          </div>
        </div>

        <div style={{
          display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10, marginBottom: 24,
        }}>
          {stats.map(s => (
            <div key={s.l} style={{
              padding: 14, background: T.surface,
              border: `1px solid ${T.border}`, borderRadius: 16, textAlign: 'center',
            }}>
              <div style={{ fontSize: 22, fontWeight: 700, letterSpacing: -0.4, color: s.l === 'Plano' ? T.goldHi : T.text }}>{s.v}</div>
              <div style={{ fontSize: 11, color: T.textDim, marginTop: 4, letterSpacing: 0.4 }}>{s.l}</div>
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {items.map((it, i) => (
            <div key={i} onClick={() => it.go && go(it.go)} style={{
              display: 'flex', alignItems: 'center', gap: 14, cursor: 'pointer',
              padding: 14,
              background: it.gold ? T.goldGradSoft : T.surface,
              border: `1px solid ${it.gold ? 'rgba(122,193,67,0.25)' : T.border}`,
              borderRadius: 16,
            }}>
              <div style={{
                width: 38, height: 38, borderRadius: 11,
                background: it.gold ? T.goldGrad : T.surfaceHi,
                color: it.gold ? '#FFFFFF' : T.goldHi,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>{it.i}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 600, letterSpacing: -0.2 }}>{it.t}</div>
                {it.s && <div style={{ fontSize: 12, color: T.textDim, marginTop: 2 }}>{it.s}</div>}
              </div>
              <IconChevron size={16} style={{ color: T.textMute }} />
            </div>
          ))}
        </div>
      </div>
    </Screen>
  );
}

// Bottom navigation
const NAV_TABS = [
  { id: 'home',    icon: IconHome,     label: 'Início' },
  { id: 'step1',   icon: IconPlus,     label: 'Criar',   primary: true },
  { id: 'agenda',  icon: IconCalendar, label: 'Agenda' },
  { id: 'profile', icon: IconUser,     label: 'Perfil' },
];

function BottomNav({ active, go }) {
  return (
    <div style={{
      position: 'absolute', left: 0, right: 0, bottom: 0,
      padding: '8px 14px 18px',
      background: `linear-gradient(180deg, transparent 0%, ${T.fadeMid} 28%, ${T.bg} 100%)`,
      backdropFilter: 'blur(12px)',
      pointerEvents: 'auto',
      zIndex: 10,
    }}>
      <div style={{
        display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 4,
        background: T.navBg, border: `1px solid ${T.border}`,
        borderRadius: 22, padding: 6,
        boxShadow: T.shadowCard,
      }}>
        {NAV_TABS.map(t => {
          const isActive = active === t.id || (t.id === 'step1' && active && active.startsWith('step'));
          const Icon = t.icon;
          if (t.primary) {
            return (
              <button key={t.id} onClick={() => go('step1')} style={{
                border: 'none', background: 'transparent', cursor: 'pointer',
                display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                padding: 6, gap: 3,
              }}>
                <div style={{
                  width: 40, height: 40, borderRadius: 12,
                  background: T.goldGrad, color: '#FFFFFF',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  boxShadow: '0 6px 18px rgba(122,193,67,0.4)',
                }}><Icon size={20} stroke={2.2} /></div>
                <div style={{ fontSize: 10, fontWeight: 600, color: T.goldHi, letterSpacing: 0.2 }}>{t.label}</div>
              </button>
            );
          }
          return (
            <button key={t.id} onClick={() => go(t.id)} style={{
              border: 'none', background: 'transparent', cursor: 'pointer',
              display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
              padding: 8, gap: 4,
              color: isActive ? T.text : T.textMute,
            }}>
              <Icon size={22} stroke={1.7} />
              <div style={{ fontSize: 10, fontWeight: 500, letterSpacing: 0.2 }}>{t.label}</div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

// All routable screens
const SCREENS = [
  { id: 'onboarding', label: '01 · Onboarding',       group: 'Entry' },
  { id: 'home',       label: '02 · Home',             group: 'App' },
  { id: 'step1',      label: '03 · Criar · Destinatário', group: 'Criar' },
  { id: 'step2',      label: '04 · Criar · Mídia',    group: 'Criar' },
  { id: 'step3',      label: '05 · Criar · Tipo',     group: 'Criar' },
  { id: 'step4a',     label: '06 · Criar · Estilo',   group: 'Criar' },
  { id: 'step4b',     label: '07 · Criar · Entrega',  group: 'Criar' },
  { id: 'loading',    label: '08 · Gerando',          group: 'Criar' },
  { id: 'ready',      label: '09 · Pronto',           group: 'Criar' },
  { id: 'recipient',  label: '10 · Destinatário',     group: 'Receber' },
  { id: 'upgrade',    label: '11 · Upgrade Pro',      group: 'Outros' },
  { id: 'agenda',     label: '— · Agenda',            group: 'App' },
  { id: 'profile',    label: '— · Perfil',            group: 'App' },
];

const SCREENS_WITH_NAV = new Set(['home', 'agenda', 'profile']);

function App() {
  const [screen, setScreen] = React.useState('onboarding');
  const [partnerOpen, setPartnerOpen] = React.useState(false);
  const [navOpen, setNavOpen] = React.useState(false);
  const [theme, setTheme] = React.useState(() => localStorage.getItem('tibox-theme') || 'light');
  React.useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('tibox-theme', theme);
  }, [theme]);
  const [state, setStateRaw] = React.useState({
    recipientName: 'Mariana',
    birthday: '15 / 06 / 1992',
    relation: 'Amor',
    photoCount: 5,
    giftType: 'flowers',
    mood: 'emotive',
    genre: 'Pop',
    message: 'Você é minha pessoa favorita.',
    deliveryMode: 'Agendar',
    deliveryDate: '15 Jun',
    notifyWhats: true,
    passcode: '2026',
    recipientPhone: '(41) 99999-9999',
    address: '',
  });
  const setState = (patch) => setStateRaw(s => ({ ...s, ...patch }));
  const go = (id) => { setScreen(id); setNavOpen(false); };

  const props = { go, state, setState, theme, setTheme };
  const screens = {
    onboarding: <ScreenOnboarding {...props} />,
    home:       <ScreenHome {...props} />,
    step1:      <ScreenStep1 {...props} />,
    step2:      <ScreenStep2 {...props} />,
    step3:      <ScreenStep3 {...props} />,
    step4a:     <ScreenStep4a {...props} />,
    step4b:     <ScreenStep4b {...props} />,
    loading:    <ScreenLoading {...props} />,
    ready:      <ScreenReady {...props} />,
    recipient:  <ScreenRecipient {...props} />,
    upgrade:    <ScreenUpgrade {...props} />,
    agenda:     <ScreenAgenda {...props} />,
    profile:    <ScreenProfile {...props} />,
  };

  const grouped = SCREENS.reduce((a, s) => {
    (a[s.group] = a[s.group] || []).push(s); return a;
  }, {});

  return (
    <div style={{
      width: '100vw', height: '100vh',
      background: 'var(--app-bg)', color: T.text, fontFamily: T.font,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      position: 'relative', overflow: 'hidden',
      transition: 'background 280ms ease',
    }}>
      {/* Background ambient */}
      <div style={{
        position: 'absolute', inset: 0,
        background: theme === 'dark' ? `
          radial-gradient(circle at 20% 80%, rgba(160,122,232,0.10) 0%, transparent 40%),
          radial-gradient(circle at 80% 20%, rgba(122,193,67,0.10) 0%, transparent 40%)
        ` : `
          radial-gradient(circle at 20% 80%, rgba(160,122,232,0.06) 0%, transparent 40%),
          radial-gradient(circle at 80% 20%, rgba(122,193,67,0.10) 0%, transparent 40%)
        `,
        pointerEvents: 'none',
      }} />

      {/* Branding column — visible on wider screens */}
      <div className="brand-col" style={{
        position: 'absolute', left: 48, top: 48, zIndex: 5,
      }}>
        <Logo size={26} />
        <div style={{ fontFamily: T.mono, fontSize: 10, color: T.textMute, letterSpacing: 1.5, marginTop: 8 }}>
          PROTOTYPE · v0.1
        </div>
        <div style={{ marginTop: 28, maxWidth: 220 }}>
          <div style={{ fontSize: 13, color: T.textDim, lineHeight: 1.5 }}>
            O presente que chega na hora certa.
          </div>
        </div>
      </div>

      {/* Demo navigator — right side panel */}
      <DemoNav
        open={navOpen} setOpen={setNavOpen}
        screen={screen} go={go}
        grouped={grouped} totalScreens={SCREENS.length}
        theme={theme} setTheme={setTheme}
      />

      {/* Phone */}
      <div style={{
        position: 'relative', zIndex: 2,
        transform: 'scale(var(--phone-scale, 1))',
        transformOrigin: 'center',
      }}>
        <IOSDevice dark={theme === 'dark'}>
          <div style={{ width: '100%', height: '100%', position: 'relative', background: T.bg, overflow: 'hidden' }}>
            {screens[screen]}
            {SCREENS_WITH_NAV.has(screen) && <BottomNav active={screen} go={go} />}
          </div>
        </IOSDevice>
      </div>
    </div>
  );
}

function DemoNav({ open, setOpen, screen, go, grouped, totalScreens, theme, setTheme }) {
  return (
    <>
      {/* Toggle button */}
      <button onClick={() => setOpen(!open)} style={{
        position: 'absolute', top: 24, right: 24, zIndex: 30,
        padding: '10px 14px', borderRadius: 999,
        background: T.navBg, backdropFilter: 'blur(12px)',
        border: `1px solid ${T.border}`,
        color: T.text, fontFamily: T.font, fontSize: 12, fontWeight: 600,
        cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8,
        letterSpacing: 0.2, boxShadow: T.shadowCard,
      }}>
        <IconMenu size={14} />
        Telas · {totalScreens}
      </button>

      {/* Theme toggle pill — visible always next to the screens button */}
      <div style={{
        position: 'absolute', top: 24, right: 150, zIndex: 30,
        display: 'flex', alignItems: 'center', gap: 4,
        background: T.navBg, backdropFilter: 'blur(12px)',
        border: `1px solid ${T.border}`,
        borderRadius: 999, padding: 4, boxShadow: T.shadowCard,
      }}>
        {['light', 'dark'].map(m => {
          const sel = theme === m;
          return (
            <button key={m} onClick={() => setTheme(m)} style={{
              padding: '6px 12px', borderRadius: 999, border: 'none',
              background: sel ? T.goldGrad : 'transparent',
              color: sel ? '#FFFFFF' : T.textDim,
              fontFamily: T.font, fontSize: 11, fontWeight: 700,
              letterSpacing: 0.3, cursor: 'pointer',
              display: 'inline-flex', alignItems: 'center', gap: 5,
              textTransform: 'uppercase',
              transition: 'all 200ms',
            }}>
              {m === 'light' ? (
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5"/>
                </svg>
              ) : (
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z"/>
                </svg>
              )}
              {m}
            </button>
          );
        })}
      </div>

      {/* Panel */}
      <div data-theme="dark" style={{
        position: 'absolute', top: 0, right: 0, bottom: 0, width: 280,
        background: 'rgba(10,10,12,0.96)', backdropFilter: 'blur(24px)',
        borderLeft: `1px solid rgba(255,255,255,0.08)`,
        transform: open ? 'translateX(0)' : 'translateX(100%)',
        transition: 'transform 280ms cubic-bezier(.2,.8,.2,1)',
        zIndex: 25, padding: '70px 18px 28px',
        overflowY: 'auto', color: '#F5F5F4',
      }}>
        {Object.entries(grouped).map(([group, items]) => (
          <div key={group} style={{ marginBottom: 20 }}>
            <div style={{
              fontSize: 10, fontFamily: T.mono, color: T.textMute,
              letterSpacing: 1.5, marginBottom: 8, paddingLeft: 8,
            }}>{group.toUpperCase()}</div>
            {items.map(s => {
              const sel = screen === s.id;
              return (
                <button key={s.id} onClick={() => go(s.id)} style={{
                  display: 'block', width: '100%', textAlign: 'left',
                  padding: '9px 12px', marginBottom: 2, borderRadius: 10,
                  background: sel ? 'rgba(122,193,67,0.1)' : 'transparent',
                  border: `1px solid ${sel ? 'rgba(122,193,67,0.3)' : 'transparent'}`,
                  color: sel ? T.goldHi : T.text,
                  fontFamily: T.font, fontSize: 13, fontWeight: sel ? 600 : 500,
                  cursor: 'pointer', letterSpacing: -0.1,
                }}>{s.label}</button>
              );
            })}
          </div>
        ))}
        <div style={{ height: 1, background: T.border, margin: '8px 0 14px' }} />
        <div style={{ fontSize: 11, color: T.textMute, padding: '0 8px', lineHeight: 1.5 }}>
          Demo navigator · Use as setas dentro do app para fluxo natural.
        </div>
      </div>

      {open && (
        <div onClick={() => setOpen(false)} style={{
          position: 'absolute', inset: 0, zIndex: 20,
          background: 'rgba(0,0,0,0.3)',
        }} />
      )}
    </>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
