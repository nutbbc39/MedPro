import { useParams, useNavigate } from 'react-router-dom'
import { Icon } from '../components/Icon'
import { useHospitals } from '../hooks/useHospitals'
import { useDepartments } from '../hooks/useDepartments'

export function HospitalDetail() {
  const { hospitalId } = useParams<{ hospitalId: string }>()
  const navigate = useNavigate()

  const { data: hospitals = [] } = useHospitals()
  const { data: departments = [], isLoading } = useDepartments(hospitalId)

  const hospital = hospitals.find((h) => h.id === hospitalId)

  return (
    <div style={{ width: '100%', height: '100%', background: 'var(--surface)', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      {/* Hero banner */}
      <div style={{
        background: hospital?.color || 'var(--primary)',
        padding: '28px 40px 24px',
        color: '#fff',
        position: 'relative',
        overflow: 'hidden',
        flexShrink: 0,
      }}>
        <svg viewBox="0 0 300 150" style={{ position: 'absolute', right: -20, top: -10, width: 300, opacity: 0.08 }}>
          <circle cx="150" cy="75" r="70" fill="none" stroke="#fff" />
          <circle cx="150" cy="75" r="45" fill="none" stroke="#fff" />
        </svg>
        <button
          onClick={() => navigate('/hospitals')}
          style={{ background: 'rgba(255,255,255,0.18)', border: 'none', cursor: 'pointer', color: '#fff', display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 500, padding: '6px 12px', borderRadius: 'var(--r-full)', marginBottom: 20 }}
        >
          <Icon name="chevron-left" size={15} /> Hospitals
        </button>
        <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', opacity: 0.75, marginBottom: 8 }}>
          {hospital?.sub}
        </div>
        <div style={{ fontSize: 32, fontWeight: 700, letterSpacing: '-0.02em', lineHeight: 1.1 }}>
          {hospital?.name || 'Hospital'}
        </div>
        <div style={{ marginTop: 12, opacity: 0.8, fontSize: 14 }}>
          {departments.length} department{departments.length !== 1 ? 's' : ''}
        </div>
      </div>

      {/* Department grid */}
      <div className="mg-scroll" style={{ flex: 1, overflowY: 'auto', padding: '32px 40px 60px' }}>
        <div className="t-label-md" style={{ color: 'var(--primary)', marginBottom: 8 }}>Departments</div>
        <div className="t-headline-md" style={{ marginBottom: 28 }}>
          Select a department to view drugs
        </div>

        {isLoading && (
          <div style={{ color: 'var(--on-surface-variant)', fontSize: 14 }}>กำลังโหลด...</div>
        )}

        {!isLoading && departments.length === 0 && (
          <div style={{
            background: 'var(--surface-container-low)', borderRadius: 'var(--r-xl)',
            padding: '48px 32px', textAlign: 'center', color: 'var(--on-surface-variant)',
          }}>
            <Icon name="grid" size={32} color="var(--outline)" />
            <div style={{ marginTop: 16, fontWeight: 600 }}>ยังไม่มี Department</div>
            <div style={{ fontSize: 13, marginTop: 6 }}>
              Admin สามารถเพิ่ม Department และเลือกโรงพยาบาลนี้ได้
            </div>
          </div>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
          {departments.map((dept) => (
            <button
              key={dept.id}
              onClick={() => navigate(`/catalog?dept=${dept.id}`)}
              className="mg-card"
              style={{
                padding: '24px 22px', border: 'none', cursor: 'pointer',
                textAlign: 'left', fontFamily: 'inherit', color: 'var(--on-surface)',
                display: 'flex', flexDirection: 'column', gap: 14,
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
              <div style={{
                width: 48, height: 48, borderRadius: 12,
                background: dept.accent || 'var(--primary)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <Icon name={dept.icon || 'grid'} size={22} color="#fff" />
              </div>
              <div>
                <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--on-surface-variant)', letterSpacing: '0.04em', textTransform: 'uppercase', marginBottom: 4 }}>
                  {dept.code}
                </div>
                <div style={{ fontSize: 18, fontWeight: 700, letterSpacing: '-0.01em' }}>{dept.name}</div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span className="mg-pill" style={{ background: 'var(--surface-container-low)', color: 'var(--on-surface-variant)', fontSize: 11 }}>
                  {dept.drug_count ?? 0} drugs
                </span>
                <Icon name="arrow-right" size={14} color="var(--on-surface-variant)" />
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
