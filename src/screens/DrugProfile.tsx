import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Icon } from '../components/Icon'
import { useDrug } from '../hooks/useDrugs'
import { useKsm } from '../hooks/useKsm'
import { useAuth } from '../hooks/useAuth'
import { useProfile } from '../hooks/useProfile'

function DosageRow({ indication, startDose, titration, maxDose, alt }: { indication: string; startDose: string; titration: string; maxDose: string; alt?: boolean }) {
  const [hov, setHov] = useState(false)
  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        display: 'grid', gridTemplateColumns: '2fr 1.5fr 1.5fr 1fr',
        padding: '20px 28px', alignItems: 'center',
        background: hov ? 'var(--surface-container-low)' : (alt ? 'rgba(240,244,248,0.4)' : 'var(--surface-container-lowest)'),
        borderBottom: '1px solid var(--surface-container-high)',
        transition: 'background 0.15s',
      }}
    >
      <div style={{ fontWeight: 700, color: 'var(--on-surface)', fontSize: 14 }}>{indication}</div>
      <div style={{ fontSize: 17, fontWeight: 700, color: 'var(--primary)' }}>{startDose}</div>
      <div style={{ fontSize: 13, color: 'var(--on-surface-variant)' }}>{titration}</div>
      <div style={{ color: 'var(--on-surface-variant)', fontWeight: 500, fontSize: 14 }}>{maxDose}</div>
    </div>
  )
}

export function DrugProfile() {
  const { drugId } = useParams<{ drugId: string }>()
  const navigate = useNavigate()
  const [privateMode, setPrivateMode] = useState(false)

  const { data: drug, isLoading } = useDrug(drugId)
  const { data: ksm } = useKsm(drugId)
  const { user } = useAuth()
  useProfile(user?.id)

  if (isLoading) {
    return (
      <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--surface)' }}>
        <div style={{ color: 'var(--on-surface-variant)' }}>กำลังโหลด...</div>
      </div>
    )
  }

  if (!drug) {
    return (
      <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--surface)' }}>
        <div style={{ color: 'var(--on-surface-variant)' }}>ไม่พบยาที่ต้องการ</div>
      </div>
    )
  }

  const accent = drug.color || '#00346f'
  const sentences = (drug.indication || '').split(/\.\s+/)
  const indPart1 = sentences[0] ? sentences[0] + '.' : (drug.indication || '')
  const indPart2 = sentences.slice(1).join('. ') || null

  const brandList = (drug.brands && drug.brands.length > 0)
    ? drug.brands
    : drug.trade
      ? drug.trade.split(/[,/]/).map(b => ({ name: b.trim(), manufacturer: '' })).filter(b => b.name)
      : []

  const sectionLabel: React.CSSProperties = {
    fontSize: 11, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase',
    color: 'var(--on-surface-variant)', marginBottom: 16, paddingLeft: 4,
  }
  const card: React.CSSProperties = {
    background: 'var(--surface-container-lowest)', borderRadius: 16,
    padding: '28px 28px', boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
  }

  return (
    <div style={{ width: '100%', height: '100%', background: 'var(--surface)', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>

      {/* ── Top bar ── */}
      <div style={{
        padding: '11px 20px', display: 'flex', alignItems: 'center', gap: 12,
        background: 'rgba(246,250,254,0.88)', backdropFilter: 'blur(20px)',
        borderBottom: '1px solid var(--surface-container-high)', flexShrink: 0,
      }}>
        <button onClick={() => navigate(-1)} style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--on-surface-variant)', display: 'flex', alignItems: 'center', gap: 5, fontSize: 13, fontWeight: 500, flexShrink: 0 }}>
          <Icon name="chevron-left" size={16} /> Back
        </button>
        <div style={{ width: 1, height: 20, background: 'var(--outline-variant)', flexShrink: 0 }} />
        <div style={{ flex: 1, minWidth: 0, fontWeight: 600, fontSize: 15, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
          {drug.generic}
        </div>
        <button onClick={() => setPrivateMode(!privateMode)} style={{
          display: 'flex', alignItems: 'center', gap: 6, padding: '6px 12px',
          background: privateMode ? 'var(--primary)' : 'var(--surface-container-low)',
          color: privateMode ? '#fff' : 'var(--on-surface-variant)',
          border: 'none', borderRadius: 'var(--r-full)', cursor: 'pointer', fontFamily: 'inherit',
          fontSize: 12, fontWeight: 600, transition: 'all 0.18s', flexShrink: 0,
        }}>
          <Icon name={privateMode ? 'lock' : 'shield'} size={13} color={privateMode ? '#fff' : 'var(--on-surface-variant)'} />
          {privateMode ? 'Private' : 'Public'}
        </button>
        <button style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--on-surface-variant)', display: 'flex', padding: 6, flexShrink: 0 }}>
          <Icon name="bookmark" size={17} />
        </button>
        <button style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--on-surface-variant)', display: 'flex', padding: 6, flexShrink: 0 }}>
          <Icon name="share" size={17} />
        </button>
      </div>

      {/* ── Scrollable content ── */}
      <div className="mg-scroll" style={{ flex: 1, overflowY: 'auto', padding: '24px 20px 60px' }}>

        {/* ── Hero ── */}
        <section style={{ marginBottom: 28 }}>
          <div style={{
            background: 'var(--surface-container-low)', borderRadius: 24, padding: '36px 36px',
            display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: 28, alignItems: 'center', overflow: 'hidden', position: 'relative',
          }}>
            <div style={{ position: 'relative', zIndex: 1 }}>
              <span style={{
                display: 'inline-block', padding: '4px 14px', borderRadius: 'var(--r-full)',
                background: 'var(--primary-container)', color: '#fff',
                fontSize: 11, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase',
                marginBottom: 18,
              }}>
                {drug.class}
              </span>
              <div style={{ fontSize: 52, fontWeight: 800, color: 'var(--primary)', letterSpacing: '-0.03em', lineHeight: 1.05, marginBottom: 14 }}>
                {drug.generic}
              </div>
              {drug.trade && (
                <div style={{ fontSize: 15, color: 'var(--on-surface-variant)', fontWeight: 500, marginBottom: 4 }}>{drug.trade}</div>
              )}
              <p style={{ fontSize: 16, color: 'var(--on-surface-variant)', fontWeight: 500, maxWidth: 460, lineHeight: 1.55, marginBottom: 28 }}>
                {indPart1}
              </p>
              <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
                <button style={{
                  background: `linear-gradient(135deg, var(--primary), var(--primary-container))`,
                  color: '#fff', padding: '12px 22px', borderRadius: 12,
                  border: 'none', cursor: 'pointer', fontFamily: 'inherit',
                  fontSize: 14, fontWeight: 700,
                  display: 'flex', alignItems: 'center', gap: 8,
                  boxShadow: '0 4px 16px rgba(0,52,111,0.22)',
                  transition: 'transform 0.15s',
                }}
                  onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.02)')}
                  onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
                >
                  <Icon name="share" size={15} color="#fff" />
                  Share Clinical Summary
                </button>
                {drug.status === 'verified' && (
                  <span style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 12, color: '#16a34a', fontWeight: 600 }}>
                    <Icon name="check-circle" size={14} color="#16a34a" /> Verified
                  </span>
                )}
              </div>
            </div>

            {/* Drug image */}
            <div style={{ borderRadius: 16, overflow: 'hidden', minHeight: 240, position: 'relative', background: `${accent}18` }}>
              {drug.img ? (
                <img src={drug.img} alt={drug.generic} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
              ) : (
                <div style={{ width: '100%', height: '100%', minHeight: 240, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <svg viewBox="0 0 140 140" width="110" style={{ opacity: 0.25 }}>
                    <rect x="20" y="40" width="100" height="70" rx="10" fill={accent} />
                    <rect x="50" y="20" width="40" height="24" rx="5" fill={accent} />
                    <rect x="62" y="56" width="16" height="38" fill="white" />
                    <rect x="48" y="67" width="44" height="16" fill="white" />
                  </svg>
                </div>
              )}
              <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(to top, ${accent}55, transparent)` }} />
            </div>
          </div>
        </section>

        {/* ── Usage & Mechanism ── */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 20, marginBottom: 28 }}>
          {/* Clinical usage (wider) */}
          <div style={{ ...card, gridColumn: 'span 2' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 22 }}>
              <Icon name="book" size={17} color="var(--on-surface-variant)" />
              <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--on-surface-variant)' }}>Clinical Usage &amp; Treatment</div>
            </div>
            <div style={{ marginBottom: indPart2 ? 20 : 0 }}>
              <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--primary)', marginBottom: 8 }}>{drug.class}</div>
              <p style={{ color: 'var(--on-surface-variant)', lineHeight: 1.7 }}>{indPart1}</p>
            </div>
            {indPart2 && (
              <>
                <div style={{ height: 1, background: 'var(--surface-container-high)', margin: '0 0 20px' }} />
                <div>
                  <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--primary)', marginBottom: 8 }}>Clinical Application</div>
                  <p style={{ color: 'var(--on-surface-variant)', lineHeight: 1.7 }}>{indPart2}</p>
                </div>
              </>
            )}
          </div>

          {/* Mechanism card (dark blue) */}
          <div style={{
            background: '#0d2b5e', borderRadius: 16, padding: '28px 24px',
            display: 'flex', flexDirection: 'column', justifyContent: 'space-between', color: '#fff',
          }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
                <Icon name="sparkle" size={17} color="rgba(255,255,255,0.85)" />
                <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', opacity: 0.8 }}>Mechanism of Action</div>
              </div>
              <p style={{ fontSize: 15, fontWeight: 300, lineHeight: 1.65 }}>
                {drug.mechanism || drug.key_fact || 'Refer to clinical pharmacology reference for mechanism details.'}
              </p>
            </div>
            {(drug.efficacy_stat || drug.half_life) && (
              <div style={{ marginTop: 32, borderTop: '1px solid rgba(255,255,255,0.12)', paddingTop: 20, display: 'flex', gap: 28, flexWrap: 'wrap' }}>
                {drug.efficacy_stat && (
                  <div>
                    <div style={{ fontSize: 38, fontWeight: 800, color: 'rgba(171,199,255,0.9)', letterSpacing: '-0.02em', lineHeight: 1 }}>{drug.efficacy_stat}</div>
                    <p style={{ fontSize: 10, opacity: 0.7, textTransform: 'uppercase', letterSpacing: '0.08em', marginTop: 4 }}>{drug.efficacy_label || 'Efficacy'}</p>
                  </div>
                )}
                {drug.half_life && (
                  <div>
                    <div style={{ fontSize: 38, fontWeight: 800, color: 'rgba(171,199,255,0.9)', letterSpacing: '-0.02em', lineHeight: 1 }}>{drug.half_life}</div>
                    <p style={{ fontSize: 10, opacity: 0.6, textTransform: 'uppercase', letterSpacing: '0.08em', marginTop: 4 }}>Plasma Half-life</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* ── Dosage Table ── */}
        <section style={{ marginBottom: 28 }}>
          <div style={sectionLabel}>Recommended Guidelines &amp; Dosage</div>
          <div style={{ background: 'var(--surface-container-lowest)', borderRadius: 16, overflow: 'hidden', boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1.5fr 1.5fr 1fr', background: 'var(--surface-container-low)', padding: '10px 28px' }}>
              {['Indication', 'Starting Dose', 'Titration', 'Max Dose'].map(h => (
                <div key={h} style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--on-surface-variant)' }}>{h}</div>
              ))}
            </div>
            {drug.dosage_rows && drug.dosage_rows.length > 0
              ? drug.dosage_rows.map((row, i) => (
                <DosageRow key={i} indication={row.indication} startDose={row.startDose} titration={row.titration} maxDose={row.maxDose} alt={i % 2 !== 0} />
              ))
              : (
                <>
                  <DosageRow indication={drug.class} startDose={drug.strength || '—'} titration="Per clinical guidelines" maxDose={drug.strength || '—'} />
                  <DosageRow indication="Standard Dosing" startDose={drug.strength || '—'} titration="Titrate as tolerated" maxDose="Per physician" alt />
                  {drug.tags?.includes('Pediatric') && (
                    <DosageRow indication="Pediatric Use" startDose="Reduced dose" titration="4-week intervals" maxDose="Per weight" />
                  )}
                </>
              )
            }
          </div>
        </section>

        {/* ── Clinical Dosage Adjustments ── */}
        <section style={{ marginBottom: 28 }}>
          <div style={sectionLabel}>Clinical Dosage Adjustments</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16 }}>

            {/* Renal */}
            <div style={{ ...card, padding: '24px', border: '1px solid var(--surface-container-high)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
                <Icon name="kidney" size={18} color="#006a6a" />
                <div style={{ fontWeight: 700, fontSize: 14 }}>Renal Impairment</div>
              </div>
              {drug.renal_notes ? (
                <p style={{ fontSize: 12, color: 'var(--on-surface-variant)', lineHeight: 1.7 }}>{drug.renal_notes}</p>
              ) : (
                <>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: 10, borderBottom: '1px solid var(--surface-container-high)', marginBottom: 10 }}>
                    <span style={{ fontSize: 12, color: 'var(--on-surface-variant)' }}>CrCl &gt;30 mL/min</span>
                    <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--primary)' }}>No Change</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: 10, borderBottom: '1px solid var(--surface-container-high)', marginBottom: 12 }}>
                    <span style={{ fontSize: 12, color: 'var(--on-surface-variant)' }}>CrCl &lt;30 mL/min</span>
                    <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--primary)' }}>Use Caution</span>
                  </div>
                  <p style={{ fontSize: 11, color: 'var(--on-surface-variant)', lineHeight: 1.65, fontStyle: 'italic' }}>
                    Monitor renal function. Plasma concentrations may be affected in severe impairment.
                  </p>
                </>
              )}
            </div>

            {/* Hepatic */}
            <div style={{ ...card, padding: '24px', border: '1px solid var(--surface-container-high)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
                <Icon name="liver" size={18} color="var(--error)" />
                <div style={{ fontWeight: 700, fontSize: 14 }}>Hepatic Impairment</div>
              </div>
              {drug.hepatic_notes ? (
                <p style={{ fontSize: 12, color: 'var(--on-surface-variant)', lineHeight: 1.7 }}>{drug.hepatic_notes}</p>
              ) : (
                <>
                  <div style={{ background: 'rgba(186,26,26,0.08)', borderRadius: 10, padding: '12px 14px', borderLeft: '4px solid var(--error)', marginBottom: 14 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
                      <Icon name="warning" size={13} color="var(--error)" />
                      <span style={{ fontSize: 10, fontWeight: 700, color: 'var(--error)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Contraindicated</span>
                    </div>
                    <p style={{ fontSize: 11, fontWeight: 500 }}>Active liver disease or unexplained transaminase elevations.</p>
                  </div>
                  <div>
                    <span style={{ fontSize: 10, fontWeight: 700, color: 'var(--on-surface-variant)', textTransform: 'uppercase' }}>Child-Pugh A/B</span>
                    <p style={{ fontSize: 11, color: 'var(--on-surface-variant)', marginTop: 4 }}>Significant increase in Cmax and AUC. Avoid use if possible.</p>
                  </div>
                </>
              )}
            </div>

            {/* Cardiac */}
            <div style={{ ...card, padding: '24px', border: '1px solid var(--surface-container-high)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
                <Icon name="heart" size={18} color="var(--primary)" />
                <div style={{ fontWeight: 700, fontSize: 14 }}>Cardiac &amp; Interactions</div>
              </div>
              {drug.cardiac_notes ? (
                <p style={{ fontSize: 12, color: 'var(--on-surface-variant)', lineHeight: 1.7 }}>{drug.cardiac_notes}</p>
              ) : (
                <>
                  <div style={{ marginBottom: 14 }}>
                    <span style={{ fontSize: 10, fontWeight: 700, color: 'var(--primary)', textTransform: 'uppercase' }}>Heart Failure</span>
                    <p style={{ fontSize: 11, color: 'var(--on-surface-variant)', marginTop: 4 }}>Monitor hemodynamics. Adjust per clinical response and tolerability.</p>
                  </div>
                  {(drug.tags ?? []).length > 0 && (
                    <div style={{ background: 'rgba(0,74,153,0.06)', borderRadius: 10, padding: '10px 12px', border: '1px solid rgba(0,74,153,0.12)' }}>
                      <span style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase', color: 'var(--primary)' }}>Clinical Tags</span>
                      <p style={{ fontSize: 11, color: 'var(--on-surface-variant)', marginTop: 4 }}>{(drug.tags ?? []).slice(0, 4).join(', ')}</p>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </section>

        {/* ── ADR & Key Evidence ── */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 24, marginBottom: 28 }}>

          {/* ADR card */}
          <div style={card}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
              <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--on-surface-variant)' }}>ADR &amp; Side Effects</div>
              <span style={{ padding: '3px 12px', background: '#ffdad6', color: '#93000a', fontSize: 10, fontWeight: 700, borderRadius: 'var(--r-full)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                Safety Alerts
              </span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14 }}>
                <div style={{ width: 42, height: 42, borderRadius: 11, background: 'var(--surface-container)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Icon name="user" size={19} color="var(--on-surface-variant)" />
                </div>
                <div>
                  <div style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase', color: '#003e28', letterSpacing: '0.06em', marginBottom: 4 }}>Common (&gt;10%)</div>
                  <div style={{ fontWeight: 600, fontSize: 14 }}>{drug.adr_common || 'Arthralgia, dyspepsia, nasopharyngitis'}</div>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14 }}>
                <div style={{ width: 42, height: 42, borderRadius: 11, background: 'var(--surface-container)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Icon name="warning" size={19} color="var(--on-surface-variant)" />
                </div>
                <div>
                  <div style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase', color: '#006a6a', letterSpacing: '0.06em', marginBottom: 4 }}>Serious (&lt;1%)</div>
                  <div style={{ fontWeight: 600, fontSize: 14 }}>{drug.adr_serious || 'Rhabdomyolysis, hepatotoxicity'}</div>
                </div>
              </div>
              <div style={{ padding: '14px 16px', background: 'rgba(186,26,26,0.1)', borderRadius: 12, borderLeft: '4px solid var(--error)' }}>
                <p style={{ fontSize: 13, fontWeight: 500, lineHeight: 1.55 }}>
                  {drug.adr_monitoring || 'Monitoring: Baseline LFTs and repeat if clinically indicated. Creatinine kinase for muscle symptoms.'}
                </p>
              </div>
            </div>
          </div>

          {/* Key Evidence card */}
          <div style={card}>
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--on-surface-variant)', marginBottom: 24 }}>
              Key Clinical Evidence
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 24 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '14px 16px', background: 'var(--surface)', borderRadius: 12 }}>
                <div style={{ width: 4, height: 42, background: '#abc7ff', borderRadius: 2, flexShrink: 0 }} />
                <div>
                  <div style={{ fontWeight: 700, fontSize: 14 }}>{drug.generic}</div>
                  <div style={{ fontSize: 12, color: 'var(--on-surface-variant)' }}>{drug.strength || 'See prescribing info'}</div>
                </div>
              </div>
              {drug.guideline && (
                <div style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '14px 16px', background: 'var(--surface)', borderRadius: 12 }}>
                  <div style={{ width: 4, height: 42, background: 'var(--primary)', borderRadius: 2, flexShrink: 0 }} />
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 14 }}>Guideline Reference</div>
                    <div style={{ fontSize: 12, color: 'var(--on-surface-variant)' }}>{drug.guideline}</div>
                  </div>
                </div>
              )}
            </div>
            {drug.key_fact && (
              <div style={{ padding: '14px 16px', background: 'rgba(0,87,58,0.06)', borderRadius: 12, border: '1px solid rgba(0,87,58,0.14)' }}>
                <p style={{ fontSize: 12, color: 'var(--on-surface-variant)', fontStyle: 'italic', lineHeight: 1.65 }}>
                  "{drug.key_fact}"
                </p>
                {drug.guideline && (
                  <p style={{ fontSize: 11, fontWeight: 700, color: 'var(--primary)', marginTop: 10 }}>— {drug.guideline}</p>
                )}
              </div>
            )}
          </div>
        </div>

        {/* ── Cost Analysis ── */}
        {(drug.cost_generic || drug.cost_brand) && (
          <section style={{ marginBottom: 28 }}>
            <div style={sectionLabel}>Cost Analysis</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 16 }}>
              {drug.cost_generic && (
                <div style={{ ...card, padding: '24px' }}>
                  <div style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--on-surface-variant)', marginBottom: 10 }}>Generic</div>
                  <div style={{ fontSize: 32, fontWeight: 800, color: '#16a34a', letterSpacing: '-0.02em', lineHeight: 1 }}>{drug.cost_generic}</div>
                  <div style={{ fontSize: 11, color: 'var(--on-surface-variant)', marginTop: 6 }}>per month (approx.)</div>
                </div>
              )}
              {drug.cost_brand && (
                <div style={{ ...card, padding: '24px' }}>
                  <div style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--on-surface-variant)', marginBottom: 10 }}>Brand</div>
                  <div style={{ fontSize: 32, fontWeight: 800, color: 'var(--primary)', letterSpacing: '-0.02em', lineHeight: 1 }}>{drug.cost_brand}</div>
                  <div style={{ fontSize: 11, color: 'var(--on-surface-variant)', marginTop: 6 }}>per month (approx.)</div>
                </div>
              )}
            </div>
          </section>
        )}

        {/* ── Trade Brands ── */}
        {brandList.length > 0 && (
          <section style={{ marginBottom: 28 }}>
            <div style={sectionLabel}>Current Trade Brands</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: 14 }}>
              {brandList.map((brand, i) => (
                <div key={`${brand.name}-${i}`}
                  style={{ padding: '20px 16px', background: 'var(--surface-container)', borderRadius: 14, textAlign: 'center', transition: 'background 0.18s', cursor: 'default' }}
                  onMouseEnter={e => (e.currentTarget.style.background = 'var(--surface-container-high)')}
                  onMouseLeave={e => (e.currentTarget.style.background = 'var(--surface-container)')}
                >
                  <div style={{ fontWeight: 700, color: 'var(--primary)', marginBottom: 4, fontSize: 15 }}>{brand.name}</div>
                  <div style={{ fontSize: 10, color: 'var(--on-surface-variant)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                    {brand.manufacturer || drug.class}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ── KSM (private mode) ── */}
        {privateMode && (
          <section>
            <div style={{ background: 'var(--primary)', borderRadius: 14, padding: '18px 24px', color: '#fff', marginBottom: 20, display: 'flex', alignItems: 'center', gap: 12 }}>
              <Icon name="lock" size={18} />
              <div>
                <div style={{ fontWeight: 600, marginBottom: 3 }}>Private · MedRep only</div>
                <div style={{ opacity: 0.8, fontSize: 13 }}>Content visible only to authenticated MedReps</div>
              </div>
            </div>

            {ksm?.pitch && (
              <div style={{ ...card, marginBottom: 16 }}>
                <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--primary)', marginBottom: 14 }}>Key Selling Message</div>
                <p style={{ fontSize: 15, lineHeight: 1.7 }}>{ksm.pitch}</p>
              </div>
            )}

            {ksm?.competitors && (ksm.competitors as any[]).length > 0 && (
              <div style={{ ...card, marginBottom: 16 }}>
                <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--primary)', marginBottom: 14 }}>Head-to-Head Comparison</div>
                <div style={{ overflowX: 'auto' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
                    <thead>
                      <tr>
                        {['Drug', 'Brand', 'Frequency', 'Selectivity', 'Mortality'].map(h => (
                          <th key={h} style={{ textAlign: 'left', padding: '8px 12px', color: 'var(--on-surface-variant)', fontWeight: 600, background: 'var(--surface-container-low)', whiteSpace: 'nowrap' }}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {(ksm.competitors as any[]).map((c, i) => (
                        <tr key={i} style={{ background: i % 2 === 0 ? 'var(--surface-container-lowest)' : 'transparent' }}>
                          <td style={{ padding: '10px 12px', fontWeight: 600 }}>{c.name}</td>
                          <td style={{ padding: '10px 12px', color: 'var(--on-surface-variant)' }}>{c.brand}</td>
                          <td style={{ padding: '10px 12px' }}>{c.frequency}</td>
                          <td style={{ padding: '10px 12px' }}>{c.selectivity}</td>
                          <td style={{ padding: '10px 12px' }}>{c.mortality}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {ksm?.objections && (ksm.objections as any[]).length > 0 && (
              <div style={card}>
                <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--primary)', marginBottom: 14 }}>Objection Handling</div>
                {(ksm.objections as any[]).map((obj, i) => (
                  <div key={i} style={{ marginBottom: 14, padding: '14px 16px', background: 'var(--surface-container-low)', borderRadius: 12 }}>
                    <div style={{ fontWeight: 600, marginBottom: 6, fontSize: 14 }}>Q: {obj.question}</div>
                    <div style={{ color: 'var(--on-surface-variant)', fontSize: 13, lineHeight: 1.6 }}>A: {obj.answer}</div>
                  </div>
                ))}
              </div>
            )}

            {!ksm && (
              <div style={{ ...card, color: 'var(--on-surface-variant)', fontSize: 14 }}>
                ยังไม่มีข้อมูล Key Selling Message สำหรับยานี้ (Admin สามารถเพิ่มได้)
              </div>
            )}
          </section>
        )}

      </div>
    </div>
  )
}
