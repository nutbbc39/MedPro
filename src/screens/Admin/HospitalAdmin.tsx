import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Icon } from '../../components/Icon'
import { ImageUpload } from '../../components/ImageUpload'
import { useHospitals, useCreateHospital, useUpdateHospital, useDeleteHospital } from '../../hooks/useHospitals'
import type { Hospital } from '../../types'

const EMPTY = {
  name: '',
  sub: '',
  color: '#00346f',
  img: '',
}

function HospitalForm({ hospital, onSave, onCancel }: {
  hospital: Partial<Hospital>
  onSave: (h: any) => void
  onCancel: () => void
}) {
  const [form, setForm] = useState({ ...EMPTY, ...hospital })

  const f = (field: string) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((prev) => ({ ...prev, [field]: e.target.value }))

  const inputStyle = {
    width: '100%', background: 'var(--surface-container-high)', border: 'none', outline: 'none',
    borderRadius: 'var(--r-md)', padding: '10px 12px', fontSize: 14, fontFamily: 'inherit',
    color: 'var(--on-surface)',
  }
  const labelStyle: React.CSSProperties = {
    fontSize: 12, fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase',
    color: 'var(--on-surface-variant)', display: 'block', marginBottom: 6,
  }

  return (
    <div style={{ padding: '28px 32px', background: 'var(--surface-container-lowest)', borderRadius: 'var(--r-xl)', boxShadow: 'var(--shadow-float)' }}>
      <div className="t-title-lg" style={{ marginBottom: 24 }}>{hospital.id ? 'แก้ไขโรงพยาบาล' : 'เพิ่มโรงพยาบาลใหม่'}</div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        {[
          { label: 'ชื่อโรงพยาบาล *', key: 'name' },
          { label: 'City / Affiliation', key: 'sub' },
        ].map(({ label, key }) => (
          <div key={key}>
            <label style={labelStyle}>{label}</label>
            <input value={(form as any)[key] || ''} onChange={f(key)} style={inputStyle} />
          </div>
        ))}

        <div style={{ gridColumn: '1 / -1' }}>
          <ImageUpload
            label="Hospital Image"
            value={form.img || ''}
            onChange={url => setForm(prev => ({ ...prev, img: url }))}
            bucket="medpro"
            folder="hospitals"
          />
        </div>
      </div>

      <div style={{ display: 'flex', gap: 12, marginTop: 24, justifyContent: 'flex-end' }}>
        <button onClick={onCancel} style={{ background: 'var(--surface-container-high)', border: 'none', cursor: 'pointer', padding: '11px 22px', borderRadius: 'var(--r-md)', fontFamily: 'inherit', fontSize: 14, fontWeight: 600, color: 'var(--on-surface-variant)' }}>
          ยกเลิก
        </button>
        <button onClick={() => onSave(form)} className="mg-gradient" style={{ border: 'none', cursor: 'pointer', padding: '11px 22px', borderRadius: 'var(--r-md)', fontFamily: 'inherit', fontSize: 14, fontWeight: 600, color: '#fff', display: 'flex', alignItems: 'center', gap: 8 }}>
          <Icon name="check" size={15} stroke={2.4} /> บันทึก
        </button>
      </div>
    </div>
  )
}

export function HospitalAdmin() {
  const navigate = useNavigate()
  const [editing, setEditing] = useState<Partial<Hospital> | null>(null)
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null)

  const { data: hospitals = [], isLoading } = useHospitals()
  const createHospital = useCreateHospital()
  const updateHospital = useUpdateHospital()
  const deleteHospital = useDeleteHospital()

  const handleSave = async (form: Hospital) => {
    if (editing?.id) {
      await updateHospital.mutateAsync(form)
    } else {
      const id = form.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 14) + '-' + Date.now().toString(36)
      await createHospital.mutateAsync({ ...form, id })
    }
    setEditing(null)
  }

  const handleDelete = async (id: string) => {
    await deleteHospital.mutateAsync(id)
    setConfirmDelete(null)
  }

  return (
    <div style={{ width: '100%', height: '100%', background: 'var(--surface)', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <div className="mg-glass" style={{ padding: '14px 24px', display: 'flex', alignItems: 'center', gap: 14 }}>
        <button onClick={() => navigate('/admin')} style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--on-surface-variant)', display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 500 }}>
          <Icon name="chevron-left" size={16} /> Admin
        </button>
        <div style={{ width: 1, height: 20, background: 'var(--outline-variant)' }} />
        <div className="t-title-md">Hospitals</div>
        <div style={{ flex: 1 }} />
        <button onClick={() => setEditing({})} className="mg-gradient" style={{ border: 'none', cursor: 'pointer', padding: '9px 18px', borderRadius: 'var(--r-md)', fontFamily: 'inherit', fontSize: 13, fontWeight: 600, color: '#fff', display: 'flex', alignItems: 'center', gap: 8 }}>
          <Icon name="plus" size={15} stroke={2.2} /> เพิ่มโรงพยาบาล
        </button>
      </div>

      <div className="mg-scroll" style={{ flex: 1, overflowY: 'auto', padding: '24px 32px 60px' }}>
        {editing !== null && (
          <div style={{ marginBottom: 32 }}>
            <HospitalForm hospital={editing} onSave={handleSave} onCancel={() => setEditing(null)} />
          </div>
        )}

        {isLoading && <div style={{ color: 'var(--on-surface-variant)', fontSize: 14 }}>กำลังโหลด...</div>}

        <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {hospitals.map((h, i) => (
            <div key={h.id} style={{
              display: 'flex', alignItems: 'center', gap: 14, padding: '12px 16px',
              background: i % 2 === 0 ? 'var(--surface-container-lowest)' : 'transparent',
              borderRadius: 'var(--r-md)',
            }}>
              {h.img ? (
                <img src={h.img} alt={h.name} style={{ width: 36, height: 36, borderRadius: 8, objectFit: 'cover', flexShrink: 0 }} />
              ) : (
                <div style={{ width: 36, height: 36, borderRadius: 8, background: h.color || 'var(--primary)', flexShrink: 0 }} />
              )}
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontWeight: 600, fontSize: 14 }}>{h.name}</div>
                <div className="t-label-sm" style={{ color: 'var(--on-surface-variant)' }}>{h.sub} · {h.id}</div>
              </div>
              <button onClick={() => setEditing(h)} style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--on-surface-variant)', display: 'flex', padding: '6px' }}>
                <Icon name="edit" size={16} />
              </button>
              {confirmDelete === h.id ? (
                <div style={{ display: 'flex', gap: 6 }}>
                  <button onClick={() => handleDelete(h.id)} style={{ background: 'var(--error)', border: 'none', cursor: 'pointer', color: '#fff', padding: '5px 12px', borderRadius: 'var(--r-md)', fontSize: 12, fontWeight: 600 }}>ยืนยันลบ</button>
                  <button onClick={() => setConfirmDelete(null)} style={{ background: 'var(--surface-container-high)', border: 'none', cursor: 'pointer', color: 'var(--on-surface-variant)', padding: '5px 12px', borderRadius: 'var(--r-md)', fontSize: 12 }}>ยกเลิก</button>
                </div>
              ) : (
                <button onClick={() => setConfirmDelete(h.id)} style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--error)', display: 'flex', padding: '6px' }}>
                  <Icon name="trash" size={16} />
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
