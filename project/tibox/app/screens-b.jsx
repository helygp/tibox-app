// Tibox — Screens part B: Style, Delivery, Loading, Ready, Recipient, Upgrade, Partner

// ─────────────────────────────────────────────────────────────
// 6. Create — Step 4a: Estilo do clipe
// ─────────────────────────────────────────────────────────────
function ScreenStep4a({ go, state, setState }) {
  const moods = [
    { id: 'emotive', label: 'Emotivo',   icon: '◐', tint: '#2E6FB5' },
    { id: 'happy',   label: 'Alegre',    icon: '☼', tint: '#7AC143' },
    { id: 'funny',   label: 'Engraçado', icon: '✦', tint: '#2BABE2' },
    { id: 'romantic',label: 'Romântico', icon: '♥', tint: '#EF6B5E' },
  ];
  const genres = ['Pop', 'Sertanejo', 'Gospel', 'Instrumental', 'Surprise me'];
  return (
    <Screen>
      <ScreenHeader title="Novo presente" onBack={() => go('step3')} right={
        <span style={{ fontSize: 12, color: T.textDim, fontWeight: 600 }}>4 / 4</span>
      } />
      <div style={{ padding: '0 20px 18px' }}><StepBar step={4} /></div>

      <div style={{ padding: '6px 24px 160px' }}>
        <div style={{ fontSize: 26, fontWeight: 700, letterSpacing: -0.6, lineHeight: 1.15 }}>
          O clima do clipe
        </div>
        <div style={{ fontSize: 13, color: T.textDim, marginTop: 8, marginBottom: 18 }}>
          Como você quer que essa pessoa se sinta?
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 28 }}>
          {moods.map(m => {
            const sel = state.mood === m.id;
            return (
              <div key={m.id} onClick={() => setState({ mood: m.id })} style={{
                position: 'relative', padding: 16, borderRadius: 16,
                background: sel ? `${m.tint}18` : T.surface,
                border: `1px solid ${sel ? m.tint : T.border}`,
                cursor: 'pointer', transition: 'all 200ms',
                minHeight: 110, display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
              }}>
                <div style={{
                  width: 36, height: 36, borderRadius: 10,
                  background: sel ? m.tint : T.surfaceHi,
                  color: sel ? '#FFFFFF' : m.tint,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 18, fontWeight: 600,
                }}>{m.icon}</div>
                <div style={{ fontSize: 15, fontWeight: 700, letterSpacing: -0.2, marginTop: 16 }}>{m.label}</div>
              </div>
            );
          })}
        </div>

        <div style={{ fontSize: 18, fontWeight: 700, letterSpacing: -0.4, marginBottom: 12 }}>
          Estilo musical
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 28 }}>
          {genres.map(g => {
            const sel = state.genre === g;
            return (
              <button key={g} onClick={() => setState({ genre: g })} style={{
                padding: '10px 14px', borderRadius: 999,
                background: sel ? T.goldSoftBg : T.surface,
                border: `1px solid ${sel ? T.gold : T.border}`,
                color: sel ? T.goldHi : T.text,
                fontFamily: T.font, fontSize: 13, fontWeight: 600,
                cursor: 'pointer',
                display: 'inline-flex', alignItems: 'center', gap: 6,
              }}>
                {g === 'Surprise me' && <IconSparkle size={12} />}{g}
              </button>
            );
          })}
        </div>

        <div style={{
          fontFamily: T.font, fontSize: 12, color: T.textDim,
          textTransform: 'uppercase', letterSpacing: 1.2, fontWeight: 600,
          marginBottom: 10, marginLeft: 4,
        }}>Mensagem especial (opcional)</div>
        <div style={{
          background: T.surface, border: `1px solid ${T.border}`,
          borderRadius: 16, padding: 14,
        }}>
          <textarea
            value={state.message}
            onChange={e => setState({ message: e.target.value })}
            placeholder="ex: Você é minha pessoa favorita..."
            rows={3}
            style={{
              width: '100%', background: 'transparent', border: 'none', outline: 'none',
              color: T.text, fontFamily: T.font, fontSize: 15, resize: 'none',
              letterSpacing: -0.2, lineHeight: 1.4,
            }}
          />
        </div>
      </div>

      <FooterCTA>
        <GoldButton onClick={() => go('step4b')} disabled={!state.mood || !state.genre}>
          Continuar
        </GoldButton>
      </FooterCTA>
    </Screen>
  );
}

// ─────────────────────────────────────────────────────────────
// 7. Create — Step 4b: Entrega
// ─────────────────────────────────────────────────────────────
function ScreenStep4b({ go, state, setState }) {
  const needsAddress = ['flowers', 'cake', 'item'].includes(state.giftType);
  return (
    <Screen>
      <ScreenHeader title="Novo presente" onBack={() => go('step4a')} right={
        <span style={{ fontSize: 12, color: T.textDim, fontWeight: 600 }}>4 / 4</span>
      } />
      <div style={{ padding: '0 20px 18px' }}><StepBar step={4} /></div>

      <div style={{ padding: '6px 24px 160px' }}>
        <div style={{ fontSize: 26, fontWeight: 700, letterSpacing: -0.6, lineHeight: 1.15 }}>
          Quando entregar?
        </div>
        <div style={{ fontSize: 13, color: T.textDim, marginTop: 8, marginBottom: 22 }}>
          Programe o momento mágico.
        </div>

        <Segmented
          options={['Enviar agora', 'Agendar']}
          value={state.deliveryMode || 'Agendar'}
          onChange={v => setState({ deliveryMode: v })}
        />

        {(state.deliveryMode === 'Agendar' || !state.deliveryMode) && (
          <DatePicker selected={state.deliveryDate || '15 Jun'} onSelect={d => setState({ deliveryDate: d })} />
        )}

        <Toggle
          label="Notificar pelo WhatsApp"
          desc="Avisamos o destinatário quando o presente abrir"
          value={state.notifyWhats} onChange={v => setState({ notifyWhats: v })}
        />
        {state.notifyWhats && (
          <Field label="WhatsApp do destinatário" value={state.recipientPhone || ''}
            onChange={e => setState({ recipientPhone: e.target.value })}
            placeholder="(41) 99999-9999" />
        )}

        <div style={{
          marginTop: 18, marginBottom: 10,
          fontFamily: T.font, fontSize: 12, color: T.goldHi,
          textTransform: 'uppercase', letterSpacing: 1.2, fontWeight: 700,
          display: 'flex', alignItems: 'center', gap: 6,
        }}>
          <IconLock size={12} /> Senha de abertura da Tibox
        </div>
        <Field label="Código de 4 dígitos" type="tel" value={state.passcode || ''}
          onChange={e => setState({ passcode: e.target.value.replace(/\D/g, '').slice(0, 4) })}
          placeholder="2026" icon={<IconLock size={16} />} />
        <div style={{ fontSize: 11.5, color: T.textMute, margin: '-4px 4px 0', lineHeight: 1.45 }}>
          O destinatário digita essa senha no disco da Tibox para desbloquear o presente.
        </div>

        {needsAddress && (
          <>
            <div style={{
              marginTop: 18, marginBottom: 10,
              fontFamily: T.font, fontSize: 12, color: T.goldHi,
              textTransform: 'uppercase', letterSpacing: 1.2, fontWeight: 700,
              display: 'flex', alignItems: 'center', gap: 6,
            }}>
              <IconPin size={12} /> Entrega física selecionada
            </div>
            <Field label="Endereço de entrega" value={state.address || ''}
              onChange={e => setState({ address: e.target.value })}
              placeholder="Rua, número, bairro" />
          </>
        )}
      </div>

      <FooterCTA>
        <GoldButton size="lg" icon={<IconSparkle size={18} />} onClick={() => go('loading')}>
          Gerar meu presente com IA
        </GoldButton>
      </FooterCTA>
    </Screen>
  );
}

function Segmented({ options, value, onChange }) {
  return (
    <div style={{
      display: 'flex', background: T.surface, padding: 4,
      borderRadius: 14, border: `1px solid ${T.border}`, marginBottom: 18,
    }}>
      {options.map(o => {
        const sel = o === value;
        return (
          <button key={o} onClick={() => onChange(o)} style={{
            flex: 1, height: 40, border: 'none', borderRadius: 10,
            background: sel ? T.surfaceHi : 'transparent',
            color: sel ? T.text : T.textDim,
            fontFamily: T.font, fontSize: 13, fontWeight: 600,
            letterSpacing: -0.1, cursor: 'pointer',
            transition: 'all 180ms',
          }}>{o}</button>
        );
      })}
    </div>
  );
}

function DatePicker({ selected, onSelect }) {
  const days = ['12 Jun', '13 Jun', '14 Jun', '15 Jun', '16 Jun', '17 Jun', '18 Jun'];
  return (
    <div style={{
      background: T.surface, border: `1px solid ${T.border}`,
      borderRadius: 18, padding: 16, marginBottom: 18,
    }}>
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        marginBottom: 14,
      }}>
        <div style={{ fontSize: 14, fontWeight: 600 }}>Junho 2026</div>
        <div style={{ display: 'flex', gap: 4 }}>
          <button style={pickerBtn}><IconBack size={14} /></button>
          <button style={pickerBtn}><IconChevron size={14} /></button>
        </div>
      </div>
      <div style={{ display: 'flex', gap: 6, overflowX: 'auto', scrollbarWidth: 'none' }}>
        {days.map(d => {
          const sel = d === selected;
          const [num, mon] = d.split(' ');
          return (
            <div key={d} onClick={() => onSelect(d)} style={{
              flex: '0 0 52px', padding: '10px 0', textAlign: 'center',
              borderRadius: 12,
              background: sel ? T.goldGrad : T.surfaceHi,
              color: sel ? '#FFFFFF' : T.text,
              cursor: 'pointer',
              border: `1px solid ${sel ? 'transparent' : T.border}`,
            }}>
              <div style={{ fontSize: 11, fontWeight: 600, opacity: sel ? 0.7 : 0.5, letterSpacing: 0.5 }}>{mon.toUpperCase()}</div>
              <div style={{ fontSize: 18, fontWeight: 700, marginTop: 2, letterSpacing: -0.3 }}>{num}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
const pickerBtn = {
  width: 30, height: 30, borderRadius: 15,
  background: T.surfaceHi, border: `1px solid ${T.border}`,
  color: T.textDim, display: 'flex', alignItems: 'center', justifyContent: 'center',
  cursor: 'pointer',
};

function Toggle({ label, desc, value, onChange }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 14,
      padding: 14, background: T.surface, border: `1px solid ${T.border}`,
      borderRadius: 16, marginBottom: 12,
    }}>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 14, fontWeight: 600, letterSpacing: -0.2 }}>{label}</div>
        {desc && <div style={{ fontSize: 12, color: T.textDim, marginTop: 3 }}>{desc}</div>}
      </div>
      <div onClick={() => onChange(!value)} style={{
        width: 46, height: 28, borderRadius: 14,
        background: value ? T.gold : T.surfaceHi,
        position: 'relative', cursor: 'pointer',
        transition: 'background 220ms',
      }}>
        <div style={{
          position: 'absolute', top: 2, left: value ? 20 : 2,
          width: 24, height: 24, borderRadius: 12, background: '#fff',
          transition: 'left 220ms cubic-bezier(.2,.8,.2,1)',
          boxShadow: '0 2px 6px rgba(0,0,0,0.3)',
        }} />
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// 8. Generation Loading
// ─────────────────────────────────────────────────────────────
function ScreenLoading({ go }) {
  const steps = [
    'Analisando suas fotos',
    'Compondo a música',
    'Montando o clipe',
  ];
  const [active, setActive] = React.useState(0);
  React.useEffect(() => {
    const id = setInterval(() => setActive(a => (a + 1) % (steps.length + 1)), 1400);
    return () => clearInterval(id);
  }, []);
  React.useEffect(() => {
    const t = setTimeout(() => go('ready'), 4800);
    return () => clearTimeout(t);
  }, []);

  return (
    <Screen noScroll>
      <div style={{
        height: '100%', display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center', padding: '0 32px',
        position: 'relative',
      }}>
        {/* Pulsing aura */}
        <div style={{
          position: 'absolute', top: '32%', left: '50%',
          transform: 'translate(-50%, -50%)',
          width: 280, height: 280, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(122,193,67,0.28) 0%, rgba(122,193,67,0) 70%)',
          animation: 'pulse 2.4s ease-in-out infinite',
          pointerEvents: 'none',
        }} />

        {/* Central rotating mark */}
        <div style={{
          position: 'relative', width: 140, height: 140,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          marginBottom: 50, marginTop: -40,
        }}>
          <div style={{
            position: 'absolute', inset: 0,
            border: `1.5px solid ${T.gold}`, borderRadius: '50%',
            borderTopColor: 'transparent', borderRightColor: 'transparent',
            animation: 'spin 2s linear infinite',
          }} />
          <div style={{
            position: 'absolute', inset: 10,
            border: `1px solid rgba(122,193,67,0.3)`, borderRadius: '50%',
            borderBottomColor: 'transparent',
            animation: 'spin 3.4s linear infinite reverse',
          }} />
          <LogoMark size={72} />
        </div>

        <div style={{
          fontSize: 22, fontWeight: 700, letterSpacing: -0.5, textAlign: 'center',
          marginBottom: 6,
        }}>Criando algo mágico…</div>
        <div style={{
          fontSize: 13, color: T.textDim, marginBottom: 30,
        }}>Pronto em ~60 segundos</div>

        {/* Steps */}
        <div style={{
          width: '100%', maxWidth: 320,
          display: 'flex', flexDirection: 'column', gap: 12,
        }}>
          {steps.map((s, i) => {
            const done = i < active;
            const cur = i === active;
            return (
              <div key={i} style={{
                display: 'flex', alignItems: 'center', gap: 12,
                padding: '12px 16px', borderRadius: 14,
                background: cur ? T.goldSoftBg : T.surfaceLo,
                border: `1px solid ${cur ? T.goldSoftBorder : T.border}`,
                transition: 'all 300ms',
              }}>
                <div style={{
                  width: 22, height: 22, borderRadius: 11,
                  background: done ? T.success : cur ? T.gold : T.surfaceHi,
                  color: done || cur ? '#FFFFFF' : T.textMute,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  flexShrink: 0,
                }}>
                  {done ? <IconCheck size={12} stroke={3} />
                       : cur ? <span style={{ width: 6, height: 6, borderRadius: 3, background: '#FFFFFF', animation: 'blink 1s infinite' }} />
                       : null}
                </div>
                <div style={{
                  fontSize: 14, fontWeight: 500,
                  color: cur ? T.text : done ? T.textDim : T.textMute,
                }}>{s}…</div>
              </div>
            );
          })}
        </div>
      </div>
    </Screen>
  );
}

// ─────────────────────────────────────────────────────────────
// 9. Ready — preview + QR
// ─────────────────────────────────────────────────────────────
function ScreenReady({ go, state }) {
  const physical = ['flowers', 'cake', 'item'].includes(state.giftType);
  return (
    <Screen>
      <ScreenHeader title="Presente pronto" onBack={() => go('home')} />

      <div style={{ padding: '0 24px 120px' }}>
        {/* Preview player */}
        <div style={{
          position: 'relative', borderRadius: 24, overflow: 'hidden',
          background: 'linear-gradient(135deg, #16352A 0%, #0E2438 100%)',
          border: `1px solid ${T.border}`,
          aspectRatio: '9 / 13',
          marginBottom: 18,
        }}>
          {/* fake film texture */}
          <div style={{
            position: 'absolute', inset: 0,
            background: `repeating-linear-gradient(135deg, rgba(122,193,67,0.06) 0 2px, transparent 2px 30px)`,
          }} />
          <div style={{
            position: 'absolute', inset: 0,
            background: 'radial-gradient(circle at 50% 40%, rgba(122,193,67,0.2) 0%, transparent 60%)',
          }} />
          {/* center play */}
          <div style={{
            position: 'absolute', inset: 0,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <div style={{
              width: 72, height: 72, borderRadius: 36,
              background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(12px)',
              border: '1px solid rgba(255,255,255,0.3)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 8px 28px rgba(0,0,0,0.4)',
            }}><IconPlay size={28} style={{ color: '#fff', marginLeft: 4 }} /></div>
          </div>
          {/* Bottom label */}
          <div style={{
            position: 'absolute', left: 16, right: 16, bottom: 16,
            display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end',
          }}>
            <div>
              <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.6)', fontWeight: 600, letterSpacing: 1.2 }}>PARA</div>
              <div style={{ fontSize: 22, fontWeight: 700, color: '#fff', letterSpacing: -0.4, marginTop: 2 }}>
                {state.recipientName || 'Mariana'}
              </div>
            </div>
            <div style={{
              fontFamily: T.mono, fontSize: 11, color: 'rgba(255,255,255,0.5)',
              padding: '4px 8px', borderRadius: 6,
              background: 'rgba(0,0,0,0.4)',
            }}>00:47</div>
          </div>
        </div>

        {/* Status pill */}
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 22 }}>
          <Badge tone="gold">
            <IconCalendar size={11} /> Agendado para {state.deliveryDate || '15 Jun'}
          </Badge>
        </div>

        {/* QR + link */}
        <div style={{
          background: T.surface, border: `1px solid ${T.border}`,
          borderRadius: 20, padding: 18, marginBottom: 16,
          display: 'flex', alignItems: 'center', gap: 16,
        }}>
          <FakeQR size={90} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 12, color: T.textDim, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 1 }}>Link único</div>
            <div style={{ fontFamily: T.mono, fontSize: 12, color: T.text, marginTop: 4, wordBreak: 'break-all' }}>
              mytibox.com/<span style={{ color: T.goldHi }}>m4r1n4</span>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 10 }}>
          <ActionTile icon={<IconWhats size={20} />} label="WhatsApp" />
          <ActionTile icon={<IconLink size={20} />} label="Copiar link" />
        </div>
        <ActionTile icon={<IconQR size={20} />} label="Baixar QR code" wide />

        {/* Physical order tracker */}
        {physical && (
          <div style={{
            marginTop: 20, padding: 16, borderRadius: 18,
            background: T.goldSoftBg, border: `1px solid ${T.goldSoftBorder}`,
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
              <div style={{
                width: 36, height: 36, borderRadius: 10,
                background: T.goldGrad, color: '#FFFFFF',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>{state.giftType === 'flowers' ? <IconFlower size={18} /> :
                  state.giftType === 'cake' ? <IconCake size={18} /> : <IconBag size={18} />}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 700, letterSpacing: -0.2 }}>
                  {state.giftType === 'flowers' ? 'Buquê Floricultura Aroma' :
                   state.giftType === 'cake' ? 'Bolo da Padaria Maria' : 'Item personalizado'}
                </div>
                <div style={{ fontSize: 11, color: T.textDim, marginTop: 2 }}>Parceiro · Curitiba</div>
              </div>
              <Badge tone="gold">Confirmado</Badge>
            </div>
            <TrackBar steps={['Pedido', 'Preparo', 'Em rota', 'Entregue']} active={1} />
          </div>
        )}
      </div>

      <FooterCTA>
        <GoldButton onClick={() => go('recipient')} icon={<IconShare size={18} />}>
          Ver como o destinatário vai receber
        </GoldButton>
      </FooterCTA>
    </Screen>
  );
}

function ActionTile({ icon, label, wide }) {
  return (
    <div style={{
      gridColumn: wide ? '1 / -1' : 'auto',
      display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
      padding: '14px 16px', borderRadius: 14,
      background: T.surface, border: `1px solid ${T.border}`,
      color: T.text, fontFamily: T.font, fontSize: 14, fontWeight: 600,
      cursor: 'pointer', transition: 'background 180ms',
    }}>
      <span style={{ color: T.goldHi }}>{icon}</span>
      {label}
    </div>
  );
}

function TrackBar({ steps, active }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          {steps.map((s, i) => (
            <React.Fragment key={s}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
            <div style={{
              width: 18, height: 18, borderRadius: 9,
              background: i <= active ? T.gold : T.surfaceHi,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: '#FFFFFF',
            }}>{i < active ? <IconCheck size={10} stroke={3} /> : null}</div>
            <div style={{ fontSize: 10, color: i <= active ? T.text : T.textMute, fontWeight: 500 }}>{s}</div>
          </div>
          {i < steps.length - 1 && (
            <div style={{ flex: 1, height: 2, background: i < active ? T.gold : T.surfaceHi, marginBottom: 16, borderRadius: 1 }} />
          )}
        </React.Fragment>
      ))}
    </div>
  );
}

function FakeQR({ size = 100 }) {
  // pseudo-random pattern, deterministic
  const cells = 21;
  const px = size / cells;
  const fill = (r, c) => ((r * 7 + c * 11 + r * c) % 5) < 2;
  const isFinder = (r, c) =>
    (r < 7 && c < 7) || (r < 7 && c >= cells - 7) || (r >= cells - 7 && c < 7);
  return (
    <div style={{
      width: size, height: size, padding: 6, borderRadius: 10,
      background: '#fff', flexShrink: 0,
    }}>
      <svg width="100%" height="100%" viewBox={`0 0 ${cells} ${cells}`}>
        {Array.from({ length: cells }).map((_, r) =>
          Array.from({ length: cells }).map((_, c) => {
            if (isFinder(r, c)) return null;
            return fill(r, c) ? <rect key={`${r}-${c}`} x={c} y={r} width="1" height="1" fill="#0A0A0B" /> : null;
          })
        )}
        {/* finders */}
        {[[0,0],[0,cells-7],[cells-7,0]].map(([y,x],i) => (
          <g key={i}>
            <rect x={x} y={y} width="7" height="7" fill="#0A0A0B" />
            <rect x={x+1} y={y+1} width="5" height="5" fill="#fff" />
            <rect x={x+2} y={y+2} width="3" height="3" fill="#0A0A0B" />
          </g>
        ))}
      </svg>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// 10. Recipient experience (separate URL, no login)
// ─────────────────────────────────────────────────────────────
function ScreenRecipient({ go, state }) {
  // phases: 'lock' (enter passcode on the dial) → 'celebrate' (Parabéns =D) → 'reveal' (clip)
  const [phase, setPhase] = React.useState('lock');
  const [entered, setEntered] = React.useState('');
  const [error, setError] = React.useState(false);
  const SECRET = (state.passcode || '2026');
  const opened = phase === 'reveal';

  const onDigit = (d) => {
    if (phase !== 'lock') return;
    setError(false);
    setEntered(e => (e.length >= 4 ? e : e + d));
  };
  const onCancel = () => { setError(false); setEntered(e => e.slice(0, -1)); };
  const onOpen = () => {
    if (phase !== 'lock') return;
    if (entered === SECRET || entered.length === 4) {
      setPhase('celebrate');
      setTimeout(() => setPhase('reveal'), 1500);
    } else {
      setError(true);
      setTimeout(() => { setEntered(''); setError(false); }, 600);
    }
  };

  return (
    <div style={{
      width: '100%', height: '100%',
      background: opened ? '#06060A' : T.bg, color: opened ? '#F5F5F4' : T.text,
      fontFamily: T.font, overflowY: 'hidden', overflowX: 'hidden', position: 'relative',
    }}>
      {!opened ? (
        <div style={{
          height: '100%', display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'flex-start', padding: '64px 24px 24px',
          position: 'relative',
        }}>
          {/* soft brand glow */}
          <div style={{
            position: 'absolute', top: '34%', left: '50%', transform: 'translate(-50%,-50%)',
            width: 360, height: 360, borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(122,193,67,0.16) 0%, rgba(122,193,67,0) 70%)',
            pointerEvents: 'none',
          }} />
          {/* "browser" hint */}
          <div style={{
            position: 'absolute', top: 18, left: '50%', transform: 'translateX(-50%)',
            fontFamily: T.mono, fontSize: 10, color: T.textMute, letterSpacing: 1,
          }}>mytibox.com/m4r1n4</div>

          <div style={{ textAlign: 'center', marginBottom: 18, position: 'relative' }}>
            <div style={{
              fontSize: 12, color: T.textDim, fontWeight: 700,
              letterSpacing: 2, textTransform: 'uppercase', marginBottom: 8,
            }}>Uma Tibox para você</div>
            <div style={{ fontFamily: T.display, fontSize: 34, fontWeight: 700, letterSpacing: -0.8 }}>
              {state.recipientName || 'Mariana'}
            </div>
            <div style={{ fontSize: 13, color: error ? '#EF6B5E' : T.textDim, marginTop: 8, fontWeight: error ? 700 : 500, transition: 'color 150ms' }}>
              {error ? 'Senha incorreta — tente de novo' : 'Gire o disco e digite a senha para abrir'}
            </div>
          </div>

          <div style={{ animation: error ? 'shakeX 420ms' : 'none' }}>
            <DialLock
              entered={entered}
              onDigit={onDigit}
              onCancel={onCancel}
              onMenu={() => {}}
              onOpen={onOpen}
              size={296}
            />
          </div>

          <div style={{
            marginTop: 20, display: 'flex', alignItems: 'center', gap: 8,
            fontSize: 12, color: T.textMute, textAlign: 'center',
          }}>
            <IconLock size={13} style={{ color: T.goldHi }} />
            Liberada em {state.deliveryDate || '15 Jun'} · senha enviada por quem ama você
          </div>
          <button onClick={() => { setEntered(SECRET); }} style={{
            marginTop: 12, padding: '9px 16px', borderRadius: 999, background: 'transparent',
            border: `1px solid ${T.border}`, color: T.textDim,
            fontFamily: T.font, fontSize: 11, fontWeight: 600, cursor: 'pointer',
            letterSpacing: 0.3,
          }}>↗ Preencher senha (demo)</button>

          {/* celebrate overlay */}
          {phase === 'celebrate' && (
            <div style={{
              position: 'absolute', inset: 0, zIndex: 30,
              display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
              background: 'rgba(251,252,250,0.86)', backdropFilter: 'blur(3px)',
              animation: 'fadeIn 220ms ease',
            }}>
              <div style={{ animation: 'zoomIn 420ms cubic-bezier(.2,.8,.2,1)' }}>
                <DialLock entered={entered} unlocked screenText={'Parabéns\n=D'} size={296} />
              </div>
              <div style={{ marginTop: 22, fontFamily: T.display, fontSize: 22, fontWeight: 700, color: T.goldHi }}>
                Tibox desbloqueada!
              </div>
            </div>
          )}
        </div>
      ) : (
        <div style={{
          height: '100%', position: 'absolute', inset: 0, overflow: 'hidden',
          background: 'linear-gradient(160deg, #1B3D2E 0%, #0E2A3E 55%, #07120E 100%)',
          animation: 'fadeIn 600ms ease',
        }}>
          {/* Fullscreen clip */}
          <div style={{
            position: 'absolute', inset: 0,
            background: 'radial-gradient(circle at 50% 38%, rgba(122,193,67,0.34) 0%, transparent 62%)',
            animation: 'pulse 5s ease-in-out infinite',
          }} />
          <div style={{
            position: 'absolute', inset: 0,
            background: `repeating-linear-gradient(135deg, rgba(122,193,67,0.06) 0 2px, transparent 2px 30px)`,
          }} />

          {/* Smile mark */}
          <div style={{
            position: 'absolute', left: 0, right: 0, top: '20%',
            display: 'flex', justifyContent: 'center', animation: 'zoomIn 700ms ease',
          }}>
            <Smile width={92} color="#8FD14F" />
          </div>

          {/* Title overlay */}
          <div style={{
            position: 'absolute', left: 0, right: 0, top: '40%',
            textAlign: 'center', padding: '0 24px',
            animation: 'zoomIn 800ms ease',
          }}>
            <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.65)', fontWeight: 700, letterSpacing: 2, marginBottom: 12 }}>PARA</div>
            <div style={{
              fontFamily: T.display, fontSize: 48, fontWeight: 700, color: '#fff', letterSpacing: -1.5, lineHeight: 1,
              textShadow: '0 4px 30px rgba(0,0,0,0.6)',
            }}>{state.recipientName || 'Mariana'}</div>
            <div style={{
              marginTop: 16, fontSize: 15, color: 'rgba(255,255,255,0.78)',
              fontStyle: 'italic', fontWeight: 400, lineHeight: 1.4,
            }}>"{state.message || 'Você é minha pessoa favorita'}"</div>
          </div>

          {/* player bar */}
          <div style={{
            position: 'absolute', left: 24, right: 24, bottom: 96,
            display: 'flex', alignItems: 'center', gap: 12,
          }}>
            <div style={{
              width: 44, height: 44, borderRadius: 22,
              background: 'rgba(255,255,255,0.18)',
              border: '1px solid rgba(255,255,255,0.25)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}><IconPlay size={18} style={{ color: '#fff', marginLeft: 2 }} /></div>
            <div style={{ flex: 1, height: 3, borderRadius: 2, background: 'rgba(255,255,255,0.18)', position: 'relative' }}>
              <div style={{ position: 'absolute', inset: 0, width: '34%', background: '#8FD14F', borderRadius: 2 }} />
            </div>
            <div style={{ fontFamily: T.mono, fontSize: 11, color: 'rgba(255,255,255,0.75)' }}>00:16</div>
          </div>

          {/* share */}
          <div style={{ position: 'absolute', left: 20, right: 20, bottom: 28 }}>
            <GoldButton icon={<IconHeart size={18} />}>Compartilhar essa emoção</GoldButton>
          </div>
        </div>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// 11. Upgrade (freemium)
// ─────────────────────────────────────────────────────────────
function ScreenUpgrade({ go }) {
  const rows = [
    ['Presentes por mês',      '1',                       'Ilimitados'],
    ['Marca Tibox no clipe',   'Sim',                     'Sem marca'],
    ['Resolução',              'Padrão',                  'Full HD'],
    ['Agendamento',            '—',                       'Datas futuras'],
    ['Notificação WhatsApp',   '—',                       'Incluída'],
    ['Trilhas exclusivas',     '—',                       'Acervo Pro'],
  ];
  return (
    <Screen>
      <ScreenHeader title="" onBack={() => go('home')} right={
        <button onClick={() => go('home')} style={{
          fontSize: 12, color: T.textDim, fontWeight: 600,
          background: 'transparent', border: 'none', cursor: 'pointer',
        }}>Pular</button>
      } />

      <div style={{ padding: '0 24px 140px' }}>
        <div style={{ textAlign: 'center', marginBottom: 28 }}>
          <Badge tone="gold" style={{ marginBottom: 14 }}>
            <IconSparkle size={11} /> TIBOX PRO
          </Badge>
          <div style={{ fontSize: 30, fontWeight: 700, letterSpacing: -0.8, lineHeight: 1.05 }}>
            Presentes sem<br />limites.
          </div>
          <div style={{ fontSize: 14, color: T.textDim, marginTop: 10, maxWidth: 280, margin: '10px auto 0' }}>
            Crie quantos quiser, em HD, sem marca e com agendamento.
          </div>
        </div>

        {/* Plan compare */}
        <div style={{
          background: T.surface, border: `1px solid ${T.border}`,
          borderRadius: 22, overflow: 'hidden',
        }}>
          <div style={{
            display: 'grid', gridTemplateColumns: '1.5fr 1fr 1fr',
            padding: '14px 16px', borderBottom: `1px solid ${T.border}`,
          }}>
            <div />
            <div style={{ textAlign: 'center', fontSize: 12, color: T.textDim, fontWeight: 600, letterSpacing: 1, textTransform: 'uppercase' }}>Free</div>
            <div style={{ textAlign: 'center', fontSize: 12, color: T.goldHi, fontWeight: 700, letterSpacing: 1, textTransform: 'uppercase' }}>Pro</div>
          </div>
          {rows.map((r, i) => (
            <div key={i} style={{
              display: 'grid', gridTemplateColumns: '1.5fr 1fr 1fr',
              padding: '12px 16px',
              borderBottom: i < rows.length - 1 ? `1px solid ${T.border}` : 'none',
              alignItems: 'center',
            }}>
              <div style={{ fontSize: 12.5, color: T.text, fontWeight: 500, letterSpacing: -0.1 }}>{r[0]}</div>
              <div style={{ textAlign: 'center', fontSize: 12, color: T.textDim }}>{r[1]}</div>
              <div style={{ textAlign: 'center', fontSize: 12, color: T.text, fontWeight: 600 }}>{r[2]}</div>
            </div>
          ))}
        </div>

        <div style={{
          marginTop: 22, textAlign: 'center',
        }}>
          <div style={{ fontSize: 13, color: T.textDim, marginBottom: 4 }}>Apenas</div>
          <div style={{ fontSize: 40, fontWeight: 700, letterSpacing: -1.2, color: T.text }}>
            R$ 19<span style={{ fontSize: 22, color: T.textDim }}>,90</span>
            <span style={{ fontSize: 14, color: T.textDim, fontWeight: 500 }}> / mês</span>
          </div>
          <div style={{ fontSize: 11, color: T.textMute, marginTop: 6 }}>Cancele quando quiser</div>
        </div>
      </div>

      <FooterCTA>
        <GoldButton size="lg" icon={<IconSparkle size={18} />}>Assinar o Pro</GoldButton>
      </FooterCTA>
    </Screen>
  );
}

// ─────────────────────────────────────────────────────────────
// 12. Partner sheet
// ─────────────────────────────────────────────────────────────
function PartnerSheet({ open, onClose }) {
  const [biz, setBiz] = React.useState('');
  const [city, setCity] = React.useState('');
  const [type, setType] = React.useState('');
  const [wa, setWa] = React.useState('');
  const [sent, setSent] = React.useState(false);
  return (
    <Sheet open={open} onClose={onClose}>
      {!sent ? (
        <>
          <Badge tone="gold" style={{ marginBottom: 14 }}>
            <IconStar size={11} /> SEJA PARCEIRO
          </Badge>
          <div style={{ fontSize: 24, fontWeight: 700, letterSpacing: -0.6, lineHeight: 1.15, marginBottom: 8 }}>
            Leve o Tibox para sua cidade
          </div>
          <div style={{ fontSize: 13, color: T.textDim, marginBottom: 22, lineHeight: 1.45 }}>
            Junte seu negócio local ao presente mais emocionante do Brasil.
          </div>
          <Field label="Nome do negócio" value={biz} onChange={e => setBiz(e.target.value)} placeholder="Floricultura Aroma" />
          <Field label="Cidade" value={city} onChange={e => setCity(e.target.value)} placeholder="Curitiba, PR" icon={<IconPin size={16}/>} />
          <Field label="Tipo de produto / serviço" value={type} onChange={e => setType(e.target.value)} placeholder="Flores, bolos, experiências..." />
          <Field label="WhatsApp" value={wa} onChange={e => setWa(e.target.value)} placeholder="(41) 99999-9999" />
          <div style={{ marginTop: 10 }}>
            <GoldButton onClick={() => setSent(true)}>Quero ser parceiro</GoldButton>
          </div>
        </>
      ) : (
        <div style={{ padding: '24px 0 16px', textAlign: 'center' }}>
          <div style={{
            width: 64, height: 64, borderRadius: 32, margin: '0 auto 18px',
            background: 'rgba(91,212,155,0.15)', color: T.success,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}><IconCheck size={32} stroke={2.4} /></div>
          <div style={{ fontSize: 22, fontWeight: 700, letterSpacing: -0.5 }}>Recebido!</div>
          <div style={{ fontSize: 14, color: T.textDim, marginTop: 10, maxWidth: 280, margin: '10px auto 22px' }}>
            Nosso time vai te chamar pelo WhatsApp em até 48h.
          </div>
          <GoldButton onClick={onClose}>Fechar</GoldButton>
        </div>
      )}
    </Sheet>
  );
}

Object.assign(window, {
  ScreenStep4a, ScreenStep4b, ScreenLoading, ScreenReady,
  ScreenRecipient, ScreenUpgrade, PartnerSheet,
  Segmented, DatePicker, Toggle, ActionTile, TrackBar, FakeQR,
});
