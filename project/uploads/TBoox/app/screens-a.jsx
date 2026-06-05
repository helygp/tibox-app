// Tboox — Screens part A: Onboarding, Home, Create steps 1–3

// ─────────────────────────────────────────────────────────────
// 1. Splash / Onboarding
// ─────────────────────────────────────────────────────────────
function ScreenOnboarding({ go }) {
  return (
    <Screen noScroll>
      {/* ambient glow */}
      <div style={{
        position: 'absolute', top: '20%', left: '50%',
        transform: 'translateX(-50%)',
        width: 320, height: 320, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(245,193,107,0.22) 0%, rgba(245,193,107,0) 70%)',
        filter: 'blur(20px)', pointerEvents: 'none',
      }} />
      <div style={{
        height: '100%', display: 'flex', flexDirection: 'column',
        padding: '80px 28px 36px', position: 'relative',
      }}>
        {/* Logo composition */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
          <div style={{
            position: 'relative', marginBottom: 36,
            animation: 'floaty 4s ease-in-out infinite',
          }}>
            <LogoMark size={96} />
            {/* orbiting dot */}
            <div style={{
              position: 'absolute', width: 10, height: 10, borderRadius: '50%',
              background: T.goldHi, top: -6, right: -6,
              boxShadow: `0 0 24px ${T.goldHi}`,
            }} />
          </div>
          <Logo size={42} />
          <div style={{
            marginTop: 18, textAlign: 'center', maxWidth: 290,
            fontSize: 17, lineHeight: 1.4, color: T.textDim,
            fontWeight: 400, letterSpacing: -0.2,
          }}>
            Presentes que emocionam,<br />entregues na <em style={{ fontStyle: 'italic', color: T.goldHi, fontWeight: 500 }}>hora certa</em>.
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <GoldButton size="lg" onClick={() => go('home')} icon={
            <svg width="18" height="18" viewBox="0 0 24 24"><path fill="#1A0F03" d="M21.6 12.2c0-.7-.1-1.4-.2-2H12v3.9h5.4c-.2 1.3-1 2.3-2 3v2.5h3.3c2-1.8 3-4.5 2.9-7.4z"/><path fill="#1A0F03" d="M12 22c2.7 0 5-.9 6.7-2.4l-3.3-2.5c-.9.6-2.1 1-3.4 1-2.6 0-4.8-1.8-5.6-4.2H3v2.6A10 10 0 0 0 12 22Z"/><path fill="#1A0F03" d="M6.4 13.9c-.2-.6-.3-1.3-.3-2s.1-1.4.3-2V7.4H3a10 10 0 0 0 0 9z"/><path fill="#1A0F03" d="M12 6c1.5 0 2.8.5 3.8 1.5l2.9-2.9A10 10 0 0 0 3 7.4l3.4 2.6C7.2 7.7 9.4 6 12 6Z"/></svg>
          }>Entrar com Google</GoldButton>
          <GhostButton size="lg" onClick={() => go('home')}>Entrar com email</GhostButton>
          <div style={{
            textAlign: 'center', marginTop: 8,
            fontSize: 12, color: T.textMute,
          }}>
            Ao continuar, você concorda com os <span style={{ color: T.textDim, textDecoration: 'underline' }}>Termos</span>
          </div>
        </div>
      </div>
    </Screen>
  );
}

// ─────────────────────────────────────────────────────────────
// 2. Home
// ─────────────────────────────────────────────────────────────
function ScreenHome({ go }) {
  const sent = [
    { name: 'Mariana', when: '15 Jun', status: 'Agendado', tone: 'gold' },
    { name: 'Pai', when: '02 Jun', status: 'Aberto', tone: 'success' },
    { name: 'Lucas (chefe)', when: '28 Mai', status: 'Entregue', tone: 'default' },
  ];
  const birthdays = [
    { name: 'Mariana', initial: 'M', days: 18, hue: '#E8A04A' },
    { name: 'Bia', initial: 'B', days: 24, hue: '#A07AE8' },
    { name: 'João', initial: 'J', days: 41, hue: '#5BD49B' },
    { name: 'Ana', initial: 'A', days: 55, hue: '#E87A7A' },
  ];
  return (
    <Screen>
      <div style={{ padding: '8px 20px 100px' }}>
        {/* Header */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '4px 0 24px',
        }}>
          <div>
            <div style={{ fontSize: 13, color: T.textDim, fontWeight: 500 }}>Olá,</div>
            <div style={{ fontSize: 26, fontWeight: 700, letterSpacing: -0.6, marginTop: 2 }}>
              Hely <span style={{ color: T.goldHi }}>✦</span>
            </div>
          </div>
          <div style={{
            width: 42, height: 42, borderRadius: 21,
            background: 'linear-gradient(135deg, #E8A04A, #A07AE8)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 14, fontWeight: 700, color: '#1A0F03',
            border: `2px solid ${T.bg}`,
            boxShadow: '0 4px 16px rgba(0,0,0,0.4)',
          }}>H</div>
        </div>

        {/* Hero CTA — "Criar novo presente" */}
        <div onClick={() => go('step1')} style={{
          position: 'relative', borderRadius: 24, padding: 20,
          background: T.goldGrad, color: '#1A0F03', cursor: 'pointer',
          overflow: 'hidden', marginBottom: 28,
          boxShadow: '0 16px 40px rgba(232,160,74,0.28), inset 0 1px 0 rgba(255,255,255,0.3)',
        }}>
          <div style={{ position: 'absolute', right: -30, top: -30, width: 160, height: 160,
            borderRadius: '50%', background: 'rgba(255,255,255,0.18)', filter: 'blur(2px)' }} />
          <div style={{ position: 'relative' }}>
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 1.4, opacity: 0.7 }}>NOVO</div>
            <div style={{ fontSize: 26, fontWeight: 700, lineHeight: 1.1, marginTop: 6, letterSpacing: -0.6 }}>
              Crie um presente<br />que emociona
            </div>
            <div style={{ marginTop: 16, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ fontSize: 13, opacity: 0.75, fontWeight: 500 }}>Miniclipe IA · QR · Entrega</div>
              <div style={{
                width: 40, height: 40, borderRadius: 20,
                background: '#1A0F03', color: T.goldHi,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}><IconPlus size={20} stroke={2.2} /></div>
            </div>
          </div>
        </div>

        {/* Sent gifts */}
        <SectionHeader title="Seus presentes" action="Ver todos" />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 28 }}>
          {sent.map((g, i) => (
            <div key={i} style={{
              display: 'flex', alignItems: 'center', gap: 14,
              padding: 14, background: T.surface,
              border: `1px solid ${T.border}`, borderRadius: 16,
            }}>
              <div style={{
                width: 44, height: 44, borderRadius: 12,
                background: T.surfaceHi, color: T.goldHi,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}><IconGift size={20} /></div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 15, fontWeight: 600, letterSpacing: -0.2 }}>Para {g.name}</div>
                <div style={{ fontSize: 12, color: T.textDim, marginTop: 2 }}>{g.when}</div>
              </div>
              <Badge tone={g.tone}>{g.status}</Badge>
            </div>
          ))}
        </div>

        {/* Birthdays */}
        <SectionHeader title="Aniversários próximos" action="Agenda" onAction={() => go('agenda')} />
        <div style={{
          display: 'flex', gap: 12, overflowX: 'auto',
          padding: '4px 4px 12px', margin: '0 -20px 16px', paddingLeft: 20, paddingRight: 20,
          scrollbarWidth: 'none',
        }}>
          {birthdays.map((b, i) => (
            <div key={i} style={{
              flex: '0 0 96px', display: 'flex', flexDirection: 'column', alignItems: 'center',
              padding: '14px 8px', background: T.surface,
              border: `1px solid ${T.border}`, borderRadius: 18,
            }}>
              <div style={{
                width: 52, height: 52, borderRadius: 26,
                background: `linear-gradient(135deg, ${b.hue}, ${b.hue}99)`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 18, fontWeight: 700, color: '#1A0F03',
                marginBottom: 10,
              }}>{b.initial}</div>
              <div style={{ fontSize: 13, fontWeight: 600 }}>{b.name}</div>
              <div style={{ fontSize: 11, color: T.textDim, marginTop: 2 }}>em {b.days}d</div>
            </div>
          ))}
        </div>
      </div>
    </Screen>
  );
}

function SectionHeader({ title, action, onAction }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      marginBottom: 14,
    }}>
      <div style={{ fontSize: 14, fontWeight: 600, color: T.text, letterSpacing: -0.1 }}>{title}</div>
      {action && <div onClick={onAction} style={{
        fontSize: 12, color: T.goldHi, fontWeight: 600, cursor: 'pointer',
      }}>{action}</div>}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// 3. Create — Step 1: Destinatário
// ─────────────────────────────────────────────────────────────
function ScreenStep1({ go, state, setState }) {
  const relations = ['Amigo', 'Família', 'Colega', 'Amor', 'Outro'];
  return (
    <Screen>
      <ScreenHeader title="Novo presente" onBack={() => go('home')} right={
        <span style={{ fontSize: 12, color: T.textDim, fontWeight: 600 }}>1 / 4</span>
      } />
      <div style={{ padding: '0 20px 24px' }}>
        <StepBar step={1} />
      </div>

      <div style={{ padding: '12px 24px 120px' }}>
        <div style={{ fontSize: 28, fontWeight: 700, letterSpacing: -0.7, lineHeight: 1.1 }}>
          Para quem é<br />esse presente?
        </div>
        <div style={{ fontSize: 14, color: T.textDim, marginTop: 10, marginBottom: 32 }}>
          Vamos personalizar tudo para essa pessoa especial.
        </div>

        <Field label="Nome" value={state.recipientName}
          onChange={e => setState({ recipientName: e.target.value })}
          placeholder="ex: Mariana" />

        <Field label="Aniversário" value={state.birthday}
          onChange={e => setState({ birthday: e.target.value })}
          placeholder="15 / 06 / 1992" />

        <div style={{
          fontFamily: T.font, fontSize: 12, color: T.textDim,
          textTransform: 'uppercase', letterSpacing: 1.2, fontWeight: 600,
          margin: '6px 4px 10px',
        }}>Sua relação</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {relations.map(r => {
            const sel = state.relation === r;
            return (
              <button key={r} onClick={() => setState({ relation: r })} style={{
                padding: '11px 16px', borderRadius: 999,
                background: sel ? T.goldSoftBg : T.surface,
                border: `1px solid ${sel ? T.gold : T.border}`,
                color: sel ? T.goldHi : T.text,
                fontFamily: T.font, fontSize: 13, fontWeight: 600,
                cursor: 'pointer', transition: 'all 180ms',
              }}>{r}</button>
            );
          })}
        </div>
      </div>

      <FooterCTA>
        <GoldButton onClick={() => go('step2')}
          disabled={!state.recipientName || !state.relation}>
          Continuar
        </GoldButton>
      </FooterCTA>
    </Screen>
  );
}

// ─────────────────────────────────────────────────────────────
// 4. Create — Step 2: Mídia
// ─────────────────────────────────────────────────────────────
function ScreenStep2({ go, state, setState }) {
  const [count, setCount] = React.useState(state.photoCount || 5);
  React.useEffect(() => { setState({ photoCount: count }); }, [count]);
  const slots = Array.from({ length: 9 });
  return (
    <Screen>
      <ScreenHeader title="Novo presente" onBack={() => go('step1')} right={
        <span style={{ fontSize: 12, color: T.textDim, fontWeight: 600 }}>2 / 4</span>
      } />
      <div style={{ padding: '0 20px 24px' }}><StepBar step={2} /></div>

      <div style={{ padding: '12px 24px 120px' }}>
        <div style={{ fontSize: 28, fontWeight: 700, letterSpacing: -0.7, lineHeight: 1.1 }}>
          Suas fotos<br />contam a história
        </div>
        <div style={{ fontSize: 14, color: T.textDim, marginTop: 10, marginBottom: 24 }}>
          Adicione até 9 fotos ou um vídeo curto.
        </div>

        {/* Photo grid 3x3 */}
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8,
          marginBottom: 18,
        }}>
          {slots.map((_, i) => {
            const filled = i < count;
            return (
              <div key={i} onClick={() => filled || setCount(count + 1)} style={{
                aspectRatio: '1', borderRadius: 12,
                background: filled
                  ? `linear-gradient(135deg, hsl(${(i * 47) % 360} 40% 30%), hsl(${(i * 47 + 90) % 360} 40% 18%))`
                  : T.surface,
                border: `1px ${filled ? 'solid' : 'dashed'} ${filled ? 'transparent' : T.border}`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: filled ? 'default' : 'pointer',
                position: 'relative', overflow: 'hidden',
              }}>
                {filled ? (
                  <span style={{ fontFamily: T.mono, fontSize: 9, color: 'rgba(255,255,255,0.4)', letterSpacing: 1 }}>
                    IMG_{String(i + 1).padStart(2, '0')}
                  </span>
                ) : (
                  <IconPlus size={20} style={{ color: T.textMute }} />
                )}
              </div>
            );
          })}
        </div>

        <div style={{
          padding: '10px 14px', borderRadius: 12,
          background: T.goldSoftBg, border: `1px solid ${T.goldSoftBorder}`,
          fontSize: 12, color: T.goldHi, fontWeight: 500,
          display: 'flex', alignItems: 'center', gap: 8,
          marginBottom: 18,
        }}>
          <IconSparkle size={14} />
          Quanto mais fotos, mais rico o clipe. {count}/9 adicionadas.
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <GhostButton icon={<IconCamera size={18} />}>Tirar foto agora</GhostButton>
          <GhostButton icon={<IconImage size={18} />}>Escolher da galeria</GhostButton>
        </div>
      </div>

      <FooterCTA>
        <GoldButton onClick={() => go('step3')} disabled={count === 0}>Continuar</GoldButton>
      </FooterCTA>
    </Screen>
  );
}

// ─────────────────────────────────────────────────────────────
// 5. Create — Step 3: Tipo de Presente (Uber/iFood style)
// ─────────────────────────────────────────────────────────────
function ScreenStep3({ go, state, setState }) {
  const [partnerOpen, setPartnerOpen] = React.useState(false);
  const types = [
    { id: 'digital',  icon: <IconFilm/>,   name: 'Tboox Digital',
      desc: 'Miniclipe personalizado com IA',
      price: 'Grátis · Pro disponível', badge: 'Disponível em todo Brasil', badgeTone: 'success' },
    { id: 'flowers', icon: <IconFlower/>, name: 'Tboox + Flores',
      desc: 'Clipe IA + buquê entregue em casa',
      price: 'A partir de R$ 89,90', badge: 'Disponível em Curitiba, SP, RJ', badgeTone: 'gold' },
    { id: 'cake', icon: <IconCake/>, name: 'Tboox + Bolo',
      desc: 'Clipe IA + bolo artesanal de parceiro local',
      price: 'A partir de R$ 120,00', badge: 'Disponível em Curitiba', badgeTone: 'gold' },
    { id: 'exp', icon: <IconWine/>, name: 'Tboox + Experiência',
      desc: 'Clipe IA + jantar, spa ou experiência local',
      price: 'A partir de R$ 199,00', badge: 'Em breve na sua cidade', badgeTone: 'soon', locked: true },
    { id: 'item', icon: <IconBag/>, name: 'Tboox + Presente físico',
      desc: 'Clipe IA + item personalizado (caneca, quadro)',
      price: 'A partir de R$ 59,90', badge: 'Entrega nacional', badgeTone: 'success' },
  ];

  return (
    <Screen>
      <ScreenHeader title="Novo presente" onBack={() => go('step2')} right={
        <span style={{ fontSize: 12, color: T.textDim, fontWeight: 600 }}>3 / 4</span>
      } />
      <div style={{ padding: '0 20px 18px' }}><StepBar step={3} /></div>

      {/* Location pill */}
      <div style={{ padding: '0 24px 16px' }}>
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 8,
          padding: '8px 12px', borderRadius: 999,
          background: T.surface, border: `1px solid ${T.border}`,
          fontSize: 12, fontWeight: 500, color: T.textDim,
        }}>
          <IconPin size={13} style={{ color: T.goldHi }} />
          Entregas para <span style={{ color: T.text, fontWeight: 600, marginLeft: 2 }}>Curitiba, PR</span>
          <IconChevronDown size={12} />
        </div>
      </div>

      <div style={{ padding: '0 24px 140px' }}>
        <div style={{ fontSize: 24, fontWeight: 700, letterSpacing: -0.6, lineHeight: 1.15 }}>
          Que tipo de<br />presente vai ser?
        </div>
        <div style={{ fontSize: 13, color: T.textDim, marginTop: 8, marginBottom: 20 }}>
          O clipe IA está incluso em todas as opções.
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {types.map(t => {
            const sel = state.giftType === t.id;
            const locked = t.locked;
            return (
              <div key={t.id} onClick={() => !locked && setState({ giftType: t.id })}
                style={{
                  position: 'relative',
                  background: sel ? T.goldSoftBg : T.surface,
                  border: `1px solid ${sel ? T.gold : T.border}`,
                  borderRadius: 18, padding: 14,
                  opacity: locked ? 0.5 : 1,
                  cursor: locked ? 'not-allowed' : 'pointer',
                  transition: 'all 200ms',
                  overflow: 'hidden',
                }}>
                {locked && (
                  <div style={{
                    position: 'absolute', top: 12, right: 12,
                    width: 28, height: 28, borderRadius: 14,
                    background: T.surfaceHi,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: T.textMute,
                  }}><IconLock size={14} /></div>
                )}
                <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                  <div style={{
                    width: 46, height: 46, borderRadius: 12,
                    background: sel ? T.goldGrad : T.surfaceHi,
                    color: sel ? '#1A0F03' : T.goldHi,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    flexShrink: 0,
                  }}>{React.cloneElement(t.icon, { size: 22 })}</div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 15, fontWeight: 700, letterSpacing: -0.2 }}>{t.name}</div>
                    <div style={{ fontSize: 12.5, color: T.textDim, marginTop: 3, lineHeight: 1.35 }}>{t.desc}</div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 10, gap: 8, flexWrap: 'wrap' }}>
                      <span style={{ fontSize: 12, fontWeight: 700, color: sel ? T.goldHi : T.text }}>{t.price}</span>
                      <Badge tone={t.badgeTone}>{t.badge}</Badge>
                    </div>
                  </div>
                </div>
                {sel && (
                  <div style={{
                    position: 'absolute', top: 14, right: 14,
                    width: 22, height: 22, borderRadius: 11,
                    background: T.goldGrad, color: '#1A0F03',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}><IconCheck size={14} stroke={2.5} /></div>
                )}
              </div>
            );
          })}
        </div>

        <div style={{
          marginTop: 18, fontSize: 12, color: T.textDim,
          textAlign: 'center', lineHeight: 1.5,
        }}>
          Quer trazer o Tboox para sua cidade?<br />
          <span onClick={() => setPartnerOpen(true)} style={{
            color: T.goldHi, fontWeight: 600, cursor: 'pointer',
            textDecoration: 'underline', textDecorationThickness: 1,
            textUnderlineOffset: 3,
          }}>Seja um parceiro →</span>
        </div>
      </div>

      <FooterCTA>
        <GoldButton onClick={() => go('step4a')} disabled={!state.giftType}>Continuar</GoldButton>
      </FooterCTA>

      <PartnerSheet open={partnerOpen} onClose={() => setPartnerOpen(false)} />
    </Screen>
  );
}

// Floating bottom CTA that sits above the bottom nav
function FooterCTA({ children }) {
  return (
    <div style={{
      position: 'absolute', left: 0, right: 0, bottom: 0,
      padding: '16px 20px 28px',
      background: `linear-gradient(180deg, transparent 0%, ${T.fadeMid} 30%, ${T.bg} 100%)`,
      pointerEvents: 'none',
    }}>
      <div style={{ pointerEvents: 'auto' }}>{children}</div>
    </div>
  );
}

Object.assign(window, {
  ScreenOnboarding, ScreenHome, ScreenStep1, ScreenStep2, ScreenStep3,
  FooterCTA, SectionHeader,
});
