import { useNavigate } from 'react-router-dom'
import { Icon } from '../../components/Icon'

export function AdminHome() {
  const navigate = useNavigate()

  const sections = [
    { label: 'Drugs', icon: 'bookmark', count: 'จัดการยาทั้งหมด', path: '/admin/drugs', color: 'var(--primary)' },
    { label: 'Hospitals', icon: 'home', count: 'จัดการโรงพยาบาล', path: '/admin/hospitals', color: 'var(--tertiary)' },
    { label: 'Departments', icon: 'grid', count: 'จัดการแผนก', path: '/admin/departments', color: '#6b3faa' },
  ]

  return (
    <div style={{ width: '100%', height: '100%', background: 'var(--surface)', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <div className="mg-glass" style={{ padding: '14px 24px', display: 'flex', alignItems: 'center', gap: 14 }}>
        <button onClick={() => navigate('/dashboard')} style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--on-surface-variant)', display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 500 }}>
          <Icon name="chevron-left" size={16} /> Dashboard
        </button>
        <div style={{ width: 1, height: 20, background: 'var(--outline-variant)' }} />
        <div className="t-title-md">Admin Panel</div>
        <span className="mg-pill" style={{ background: 'var(--error-container)', color: 'var(--on-error-container)', fontSize: 10 }}>Admin only</span>
      </div>

      <div className="mg-scroll" style={{ flex: 1, overflowY: 'auto', padding: '48px' }}>
        <div className="t-display-md" style={{ marginBottom: 8 }}>Admin Panel</div>
        <div className="t-body-lg" style={{ color: 'var(--on-surface-variant)', marginBottom: 48 }}>
          จัดการข้อมูลยา โรงพยาบาล และแผนกการแพทย์
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
          {sections.map((s) => (
            <button key={s.path} onClick={() => navigate(s.path)} className="mg-card" style={{
              padding: '28px 28px', border: 'none', cursor: 'pointer', textAlign: 'left',
              fontFamily: 'inherit', color: 'var(--on-surface)',
              transition: 'box-shadow 0.18s, transform 0.18s',
            }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.boxShadow = 'var(--shadow-float)'; (e.currentTarget as HTMLElement).style.transform = 'translateY(-2px)' }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.boxShadow = 'var(--shadow-ambient)'; (e.currentTarget as HTMLElement).style.transform = 'translateY(0)' }}
            >
              <div style={{ width: 48, height: 48, borderRadius: 12, background: s.color, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 20 }}>
                <Icon name={s.icon} size={24} color="#fff" />
              </div>
              <div style={{ fontSize: 22, fontWeight: 700, marginBottom: 6 }}>{s.label}</div>
              <div className="t-body-sm" style={{ color: 'var(--on-surface-variant)' }}>{s.count}</div>
              <div style={{ marginTop: 20, display: 'flex', alignItems: 'center', gap: 4, color: 'var(--primary)', fontSize: 13, fontWeight: 600 }}>
                จัดการ <Icon name="arrow-right" size={14} />
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
