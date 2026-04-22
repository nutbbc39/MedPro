import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Icon } from '../components/Icon'
import { useDrugs } from '../hooks/useDrugs'
import { useDepartments } from '../hooks/useDepartments'
import { useGuidelines } from '../hooks/useGuidelines'
import { useAuth } from '../hooks/useAuth'
import { useProfile } from '../hooks/useProfile'

const MONTHS = ['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC']

function getGreeting(name: string) {
  const h = new Date().getHours()
  const sal = h < 12 ? 'GOOD MORNING' : h < 17 ? 'GOOD AFTERNOON' : 'GOOD EVENING'
  return `${sal}, ${name.split(' ')[0].toUpperCase()}`
}

export function Dashboard() {
  const [showProfile, setShowProfile] = useState(false)
  const [showSettings, setShowSettings] = useState(false)
  const [darkMode, setDarkMode] = useState(() => document.documentElement.getAttribute('data-theme') === 'dark')
  const [privateMode, setPrivateMode] = useState(false)

  const navigate = useNavigate()
  const { user, signOut } = useAuth()
  const { data: profile } = useProfile(user?.id)
  const { data: departments = [] } = useDepartments()
  const { data: drugs = [] } = useDrugs({})
  const { data: guidelines = [] } = useGuidelines()

  const initials = (profile?.name || user?.email || 'U').charAt(0).toUpperCase()
  const displayName = profile?.name || user?.email?.split('@')[0] || 'User'
  const roleLabel = profile?.role === 'admin' ? 'ADMINISTRATOR' : 'SENIOR MEDICAL REP'

  const toggleDark = () => {
    const next = !darkMode
    setDarkMode(next)
    document.documentElement.setAttribute('data-theme', next ? 'dark' : 'light')
    localStorage.setItem('mg-theme', next ? 'dark' : 'light')
  }

  const verifiedCount = drugs.filter(d => d.status === 'verified').length
  const pendingCount = drugs.filter(d => d.status === 'new' || d.status === 'draft').length
  const coveragePct = drugs.length > 0 ? Math.round((verifiedCount / drugs.length) * 100) : 0

  return (
    <div style={{ width: '100%', height: '100%', background: 'var(--surface)', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>

      {/* ── TOP BAR ── */}
      <div style={{
        padding: '10px 20px', display: 'flex', alignItems: 'center', gap: 10,
        background: 'var(--surface-container-lowest)',
        borderBottom: '1px solid var(--surface-container-high)',
        flexShrink: 0,
      }}>
        <button onClick={() => navigate('/search')} style={{
          flex: 1, background: 'var(--surface-container-low)',
          border: 'none', borderRadius: 8, padding: '9px 14px',
          display: 'flex', alignItems: 'center', gap: 9, cursor: 'pointer',
          color: 'var(--on-surface-variant)', fontSize: 13,
        }}>
          <Icon name="search" size={15} />
          <span style={{ flex: 1, textAlign: 'left', opacity: 0.5 }}>Search departments or protocols...</span>
        </button>

        <button style={{
          width: 36, height: 36, borderRadius: '50%', border: 'none', flexShrink: 0,
          background: 'var(--surface-container-low)', cursor: 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: 'var(--on-surface-variant)',
        }}>
          <Icon name="bell" size={17} />
        </button>

        {/* Settings dropdown */}
        <div style={{ position: 'relative' }}>
          <button onClick={() => setShowSettings(v => !v)} style={{
            width: 36, height: 36, borderRadius: '50%', border: 'none', flexShrink: 0,
            background: 'var(--surface-container-low)', cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: 'var(--on-surface-variant)',
          }}>
            <Icon name="settings" size={17} />
          </button>
          {showSettings && (
            <>
              <div onClick={() => setShowSettings(false)} style={{ position: 'fixed', inset: 0, zIndex: 99 }} />
              <div style={{
                position: 'absolute', top: 42, right: 0, zIndex: 100,
                background: 'var(--surface-container-lowest)', borderRadius: 'var(--r-lg)',
                boxShadow: 'var(--shadow-float)', border: '1px solid var(--surface-container-high)',
                minWidth: 176, overflow: 'hidden', padding: '4px 0',
              }}>
                {[
                  { icon: darkMode ? 'sun' : 'moon', label: darkMode ? 'Light mode' : 'Dark mode', action: toggleDark },
                  { icon: privateMode ? 'lock' : 'shield', label: privateMode ? 'Private (on)' : 'Private mode', action: () => setPrivateMode(v => !v) },
                ].map(item => (
                  <button key={item.label} onClick={() => { item.action(); setShowSettings(false) }} style={{
                    width: '100%', display: 'flex', alignItems: 'center', gap: 10,
                    padding: '10px 16px', border: 'none', background: 'transparent',
                    cursor: 'pointer', fontFamily: 'inherit', fontSize: 13,
                    color: 'var(--on-surface)', textAlign: 'left',
                  }}
                    onMouseEnter={e => (e.currentTarget.style.background = 'var(--surface-container-low)')}
                    onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
                  >
                    <Icon name={item.icon} size={15} />
                    {item.label}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>

        {/* User chip */}
        <div style={{ position: 'relative' }}>
          <button onClick={() => setShowProfile(v => !v)} style={{
            display: 'flex', alignItems: 'center', gap: 8, padding: '5px 10px 5px 5px',
            background: 'var(--surface-container-low)', border: 'none', borderRadius: 40,
            cursor: 'pointer', fontFamily: 'inherit', flexShrink: 0,
          }}>
            <div style={{
              width: 28, height: 28, borderRadius: '50%', background: 'var(--primary)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
            }}>
              <span style={{ color: '#fff', fontSize: 11, fontWeight: 700 }}>{initials}</span>
            </div>
            <div style={{ textAlign: 'left' }}>
              <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--on-surface)', lineHeight: 1.2, whiteSpace: 'nowrap' }}>{displayName}</div>
              <div style={{ fontSize: 9, fontWeight: 700, color: 'var(--on-surface-variant)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>{roleLabel}</div>
            </div>
          </button>

          {showProfile && (
            <>
              <div onClick={() => setShowProfile(false)} style={{ position: 'fixed', inset: 0, zIndex: 99 }} />
              <div style={{
                position: 'absolute', top: 46, right: 0, zIndex: 100, minWidth: 200,
                background: 'var(--surface-container-lowest)', borderRadius: 'var(--r-lg)',
                boxShadow: 'var(--shadow-float)', border: '1px solid var(--surface-container-high)',
                overflow: 'hidden',
              }}>
                <div style={{ padding: '14px 16px', borderBottom: '1px solid var(--surface-container-high)' }}>
                  <div style={{ fontWeight: 600, fontSize: 14 }}>{profile?.name || 'User'}</div>
                  <div style={{ fontSize: 12, color: 'var(--on-surface-variant)', marginTop: 2 }}>{user?.email}</div>
                  <span className="mg-pill" style={{ marginTop: 8, display: 'inline-block', background: 'var(--primary-container)', color: 'var(--on-primary-container)', fontSize: 10 }}>
                    {profile?.role === 'admin' ? 'Admin' : 'Medical Rep'}
                  </span>
                </div>
                <button
                  onClick={() => { setShowProfile(false); signOut() }}
                  style={{
                    width: '100%', display: 'flex', alignItems: 'center', gap: 10,
                    padding: '12px 16px', border: 'none', background: 'transparent',
                    cursor: 'pointer', fontFamily: 'inherit', fontSize: 14,
                    color: 'var(--error)', fontWeight: 500, textAlign: 'left',
                  }}
                  onMouseEnter={e => (e.currentTarget.style.background = 'var(--surface-container-low)')}
                  onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
                >
                  <Icon name="log-out" size={16} color="var(--error)" />
                  Logout
                </button>
              </div>
            </>
          )}
        </div>
      </div>

      {/* ── SCROLLABLE CONTENT ── */}
      <div className="mg-scroll" style={{ flex: 1, overflowY: 'auto', padding: '20px 20px 60px' }}>

        {/* Hero Banner */}
        <div style={{
          borderRadius: 16, overflow: 'hidden', marginBottom: 28,
          background: 'linear-gradient(130deg, #0d2b5e 0%, #1a4080 55%, #112d64 100%)',
          padding: '30px 32px', display: 'flex', alignItems: 'center',
          justifyContent: 'space-between', gap: 20, minHeight: 155, position: 'relative',
        }}>
          <div style={{ position: 'absolute', right: 195, top: -70, width: 210, height: 210, borderRadius: '50%', background: 'rgba(255,255,255,0.04)', pointerEvents: 'none' }} />
          <div style={{ position: 'absolute', right: 95, bottom: -45, width: 160, height: 160, borderRadius: '50%', background: 'rgba(255,255,255,0.03)', pointerEvents: 'none' }} />

          <div style={{ position: 'relative', flex: 1 }}>
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.13em', color: 'rgba(255,255,255,0.6)', marginBottom: 8 }}>
              {getGreeting(displayName)}
            </div>
            <div style={{ fontSize: 30, fontWeight: 700, color: '#fff', lineHeight: 1.15, letterSpacing: '-0.02em', marginBottom: 10 }}>
              Clinical Overview
            </div>
            <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.68)', lineHeight: 1.65, maxWidth: 400 }}>
              Access real-time hospital guidelines and the latest pharmacological updates for your assigned departments.
            </div>
          </div>

          <div style={{ flexShrink: 0 }}>
            <svg viewBox="0 0 160 100" width="148" height="92" style={{ display: 'block' }}>
              {([[0,42],[22,62],[44,44],[66,80],[88,54],[110,90],[132,66]] as [number,number][]).map(([x,h],i) => (
                <rect key={i} x={x} y={100-h} width="15" height={h} rx="3" fill={`rgba(255,255,255,${0.10+i*0.035})`} />
              ))}
              <polyline
                points="7.5,58 29.5,38 51.5,56 73.5,20 95.5,46 117.5,10 139.5,34"
                fill="none" stroke="rgba(255,255,255,0.75)" strokeWidth="2.5"
                strokeLinecap="round" strokeLinejoin="round"
              />
              {([[7.5,58],[29.5,38],[51.5,56],[73.5,20],[95.5,46],[117.5,10],[139.5,34]] as [number,number][]).map(([cx,cy],i) => (
                <circle key={i} cx={cx} cy={cy} r="3" fill="white" opacity="0.8" />
              ))}
            </svg>
          </div>
        </div>

        {/* Hospital Departments */}
        <div style={{ marginBottom: 28 }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 14 }}>
            <div>
              <div style={{ fontSize: 17, fontWeight: 700, color: 'var(--on-surface)', marginBottom: 3 }}>Hospital Departments</div>
              <div className="t-body-sm" style={{ color: 'var(--on-surface-variant)' }}>Direct access to clinical drug libraries and protocols.</div>
            </div>
            <button onClick={() => navigate('/hospitals')} style={{
              background: 'transparent', border: 'none', cursor: 'pointer', fontFamily: 'inherit',
              fontSize: 11, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase',
              color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: 4, flexShrink: 0, marginTop: 2,
            }}>
              VIEW ALL UNITS <Icon name="chevron-right" size={13} color="var(--primary)" />
            </button>
          </div>

          <div style={{ display: 'flex', gap: 14, overflowX: 'auto', paddingBottom: 4, msOverflowStyle: 'none' } as React.CSSProperties}>
            {departments.length === 0 ? (
              <div style={{ color: 'var(--on-surface-variant)', fontSize: 13, padding: '20px 0' }}>ยังไม่มีแผนก — เพิ่มได้ที่ Admin</div>
            ) : departments.map(dept => (
              <button
                key={dept.id}
                onClick={() => navigate(`/catalog?dept=${dept.id}`)}
                style={{
                  minWidth: 172, padding: '20px 18px',
                  background: 'var(--surface-container-lowest)',
                  border: '1px solid var(--surface-container-high)',
                  borderRadius: 14, cursor: 'pointer', flexShrink: 0,
                  textAlign: 'left', fontFamily: 'inherit',
                  display: 'flex', flexDirection: 'column', gap: 12,
                  boxShadow: 'var(--shadow-ambient)',
                  transition: 'box-shadow 0.18s, transform 0.18s',
                }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.boxShadow = 'var(--shadow-float)'; (e.currentTarget as HTMLElement).style.transform = 'translateY(-2px)' }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.boxShadow = 'var(--shadow-ambient)'; (e.currentTarget as HTMLElement).style.transform = 'translateY(0)' }}
              >
                <div style={{
                  width: 46, height: 46, borderRadius: 12,
                  background: dept.accent || 'var(--primary)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <Icon name={dept.icon as any} size={22} color="#fff" />
                </div>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--on-surface)', lineHeight: 1.2, marginBottom: 4 }}>{dept.code}</div>
                  <div className="t-label-sm" style={{ color: 'var(--on-surface-variant)', lineHeight: 1.45 }}>{dept.name}</div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginTop: 'auto' }}>
                  <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.06em', color: 'var(--primary)', textTransform: 'uppercase' }}>
                    {dept.drug_count ?? 0} DRUGS
                  </span>
                  <Icon name="arrow-right" size={12} color="var(--primary)" />
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Bottom 2 columns */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 24, alignItems: 'start' }}>

          {/* Recent Updates */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
              <Icon name="refresh" size={16} color="var(--primary)" />
              <div style={{ fontSize: 16, fontWeight: 700, color: 'var(--on-surface)' }}>Recent Updates</div>
            </div>

            {guidelines.length === 0 ? (
              <div style={{ color: 'var(--on-surface-variant)', fontSize: 13 }}>ยังไม่มี guidelines</div>
            ) : guidelines.slice(0, 4).map((g, i) => {
              const dt = g.created_at ? new Date(g.created_at) : new Date(Date.now() - i * 3 * 86_400_000)
              return (
                <div key={g.id} style={{
                  display: 'flex', gap: 16, padding: '16px 0',
                  borderBottom: i < Math.min(guidelines.length, 4) - 1 ? '1px solid var(--surface-container-high)' : 'none',
                }}>
                  <div style={{ textAlign: 'center', flexShrink: 0, width: 38 }}>
                    <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.06em', color: 'var(--primary)', textTransform: 'uppercase' }}>
                      {MONTHS[dt.getMonth()]}
                    </div>
                    <div style={{ fontSize: 24, fontWeight: 700, color: 'var(--on-surface)', lineHeight: 1 }}>{dt.getDate()}</div>
                  </div>

                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8, marginBottom: 6, flexWrap: 'wrap' }}>
                      <div style={{ fontWeight: 600, fontSize: 14, color: 'var(--on-surface)', flex: 1, minWidth: 0 }}>{g.title}</div>
                      <span style={{
                        fontSize: 9, fontWeight: 700, letterSpacing: '0.06em',
                        background: '#dcfce7', color: '#15803d',
                        padding: '3px 8px', borderRadius: 4, flexShrink: 0,
                      }}>VERIFIED</span>
                    </div>
                    <div className="t-body-sm" style={{ color: 'var(--on-surface-variant)', lineHeight: 1.5, marginBottom: 8 }}>
                      {g.org ? `${g.org}${g.year ? ` · ${g.year}` : ''}` : 'Clinical guideline reference'}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <Icon name="book" size={12} color="var(--primary)" />
                      <span style={{ fontSize: 10, fontWeight: 700, color: 'var(--primary)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                        GUIDELINE
                      </span>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Intelligence */}
          <div style={{
            background: 'var(--surface-container-lowest)', borderRadius: 16, padding: '24px',
            border: '1px solid var(--surface-container-high)', boxShadow: 'var(--shadow-ambient)',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 20 }}>
              <Icon name="pulse" size={16} color="var(--primary)" />
              <div style={{ fontSize: 16, fontWeight: 700, color: 'var(--on-surface)' }}>Intelligence</div>
            </div>

            <div style={{ marginBottom: 20 }}>
              <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.1em', color: 'var(--on-surface-variant)', textTransform: 'uppercase', marginBottom: 8 }}>
                KNOWLEDGE COVERAGE
              </div>
              <div style={{ fontSize: 46, fontWeight: 700, color: 'var(--on-surface)', letterSpacing: '-0.03em', lineHeight: 1 }}>
                {drugs.length > 0 ? `${coveragePct}%` : '—'}
              </div>
              <div style={{ height: 6, background: 'var(--surface-container-high)', borderRadius: 3, marginTop: 12, overflow: 'hidden' }}>
                <div style={{
                  height: '100%', borderRadius: 3, width: `${coveragePct}%`,
                  background: 'linear-gradient(90deg, #1a4080, #3b82f6)',
                  transition: 'width 0.6s ease',
                }} />
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 20 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 14px', background: 'var(--surface-container-low)', borderRadius: 10 }}>
                <div style={{ width: 34, height: 34, borderRadius: 9, background: '#dcfce7', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Icon name="check-circle" size={17} color="#16a34a" />
                </div>
                <div style={{ flex: 1, fontSize: 13, color: 'var(--on-surface-variant)' }}>Active Trials</div>
                <div style={{ fontSize: 20, fontWeight: 700, color: 'var(--on-surface)' }}>{guidelines.length}</div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 14px', background: 'var(--surface-container-low)', borderRadius: 10 }}>
                <div style={{ width: 34, height: 34, borderRadius: 9, background: '#fef3c7', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Icon name="clock" size={17} color="#d97706" />
                </div>
                <div style={{ flex: 1, fontSize: 13, color: 'var(--on-surface-variant)' }}>Pending Reviews</div>
                <div style={{ fontSize: 20, fontWeight: 700, color: 'var(--on-surface)' }}>{String(pendingCount).padStart(2, '0')}</div>
              </div>
            </div>

            <button
              onClick={() => navigate('/catalog')}
              style={{
                width: '100%', padding: '13px', border: 'none', borderRadius: 10,
                background: '#0d2b5e', color: '#fff', cursor: 'pointer', fontFamily: 'inherit',
                fontSize: 12, fontWeight: 700, letterSpacing: '0.07em', textTransform: 'uppercase',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
              }}
              onMouseEnter={e => (e.currentTarget.style.opacity = '0.85')}
              onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
            >
              <Icon name="bookmark" size={14} color="#fff" />
              GENERATE REPORT
            </button>
          </div>

        </div>
      </div>
    </div>
  )
}
