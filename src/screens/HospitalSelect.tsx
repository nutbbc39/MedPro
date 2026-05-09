import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Icon } from '../components/Icon'
import { useHospitals } from '../hooks/useHospitals'

export function HospitalSelect() {
  const [q, setQ] = useState('')
  const navigate = useNavigate()
  const { data: hospitals = [], isLoading } = useHospitals()

  const filtered = hospitals.filter((h) =>
    (h.name + (h.sub ?? '')).toLowerCase().includes(q.toLowerCase())
  )

  if (isLoading) {
    return (
      <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--surface)' }}>
        <div style={{ color: 'var(--on-surface-variant)', fontSize: 14 }}>กำลังโหลด...</div>
      </div>
    )
  }

  return (
    <div style={{ width: '100%', height: '100%', background: 'var(--surface)', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      {/* Header */}
      <div style={{ padding: '24px 40px 0', background: 'var(--surface-container-lowest)', borderBottom: '1px solid var(--surface-container-high)' }}>
        <div style={{ marginBottom: 20 }}>
          <div className="t-label-md" style={{ color: 'var(--primary)', marginBottom: 8 }}>Network</div>
          <div className="t-display-md" style={{ letterSpacing: '-0.028em' }}>Hospitals</div>
        </div>
        <div style={{ background: 'var(--surface-container-low)', borderRadius: 'var(--r-full)', padding: '11px 18px', display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
          <Icon name="search" size={17} color="var(--primary)" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search hospitals…"
            style={{ flex: 1, background: 'transparent', border: 'none', outline: 'none', fontSize: 14, color: 'var(--on-surface)', fontFamily: 'inherit' }}
          />
          <span className="t-label-sm t-num" style={{ color: 'var(--on-surface-variant)' }}>{filtered.length}</span>
        </div>
      </div>

      {/* Hospital grid */}
      <div className="mg-scroll" style={{ flex: 1, overflowY: 'auto', padding: '28px 40px 60px' }}>
        {hospitals.length === 0 && (
          <div style={{
            background: 'var(--surface-container-low)', borderRadius: 'var(--r-xl)',
            padding: '48px 32px', textAlign: 'center', color: 'var(--on-surface-variant)',
          }}>
            <Icon name="home" size={32} color="var(--outline)" />
            <div style={{ marginTop: 16, fontWeight: 600 }}>ยังไม่มีโรงพยาบาล</div>
            <div style={{ fontSize: 13, marginTop: 6 }}>Admin สามารถเพิ่มได้ที่ Admin → Hospitals</div>
          </div>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 16 }}>
          {filtered.map((h) => (
            <button
              key={h.id}
              onClick={() => navigate(`/hospitals/${h.id}`)}
              className="mg-card"
              style={{
                padding: 0, border: 'none', cursor: 'pointer',
                textAlign: 'left', fontFamily: 'inherit', color: 'var(--on-surface)',
                display: 'flex', flexDirection: 'column', overflow: 'hidden',
                transition: 'box-shadow 0.18s, transform 0.18s',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.boxShadow = 'var(--shadow-float)'
                ;(e.currentTarget as HTMLElement).style.transform = 'translateY(-2px)'
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.boxShadow = 'var(--shadow-ambient)'
                ;(e.currentTarget as HTMLElement).style.transform = 'translateY(0)'
              }}
            >
              <div style={{ height: 120, background: h.color || 'var(--primary)', position: 'relative', overflow: 'hidden' }}>
                {h.img && (
                  <img src={h.img} alt={h.name} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
                )}
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(0,0,0,0) 40%, rgba(0,0,0,0.28) 100%)' }} />
                <div style={{
                  position: 'absolute', top: 10, left: 12,
                  background: 'rgba(255,255,255,0.92)', color: h.color || 'var(--primary)',
                  fontWeight: 700, fontSize: 11, letterSpacing: '0.05em',
                  padding: '4px 8px', borderRadius: 4, zIndex: 1,
                }}>
                  {h.name.split(' ').map((w: string) => w[0]).slice(0, 2).join('')}
                </div>
                <div style={{ position: 'absolute', bottom: 10, right: 12, color: '#fff', display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, opacity: 0.9, zIndex: 1 }}>
                  View departments <Icon name="arrow-right" size={13} color="#fff" />
                </div>
              </div>
              <div style={{ padding: '16px 20px 18px' }}>
                <div style={{ fontSize: 17, fontWeight: 700, letterSpacing: '-0.01em', lineHeight: 1.25 }}>{h.name}</div>
                <div className="t-body-sm" style={{ color: 'var(--on-surface-variant)', marginTop: 4 }}>{h.sub}</div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
