import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Icon } from '../../components/Icon'
import { useDepartments, useCreateDepartment, useUpdateDepartment, useDeleteDepartment } from '../../hooks/useDepartments'
import { useHospitals } from '../../hooks/useHospitals'
import type { Department } from '../../types'

const ICON_OPTIONS = ['heart', 'stethoscope', 'activity', 'brain', 'eye', 'bone', 'kidney', 'liver', 'pulse', 'gland']

const EMPTY = {
  code: '',
  name: '',
  accent: '#00346f',
  icon: 'heart',
  hospital_id: '',
}

function DepartmentForm({ department, onSave, onCancel }: {
  department: Partial<Department>
  onSave: (d: any) => void
  onCancel: () => void
}) {
  const [form, setForm] = useState({ ...EMPTY, ...department })
  const { data: hospitals = [] } = useHospitals()

  const f = (field: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm((prev) => ({ ...prev, [field]: e.target.value }))

  const inputStyle = {
    width: '100%', background: 'var(--surface-container-high)', border: 'none', outline: 'none',
    borderRadius: 'var(--r-md)', padding: '10px 12px', fontSize: 14, fontFamily: 'inherit',
    color: 'var(--on-surface)',
  }

  return (
    <div style={{ padding: '28px 32px', background: 'var(--surface-container-lowest)', borderRadius: 'var(--r-xl)', boxShadow: 'var(--shadow-float)' }}>
      <div className="t-title-lg" style={{ marginBottom: 24 }}>{department.id ? 'แก้ไขแผนก' : 'เพิ่มแผนกใหม่'}</div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        {/* Hospital selector */}
        <div style={{ gridColumn: '1 / -1' }}>
          <label style={{ fontSize: 12, fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--on-surface-variant)', display: 'block', marginBottom: 6 }}>
            Hospital *
          </label>
          <select value={form.hospital_id || ''} onChange={f('hospital_id')} style={{ ...inputStyle, cursor: 'pointer' }}>
            <option value="">— เลือกโรงพยาบาล —</option>
            {hospitals.map((h) => <option key={h.id} value={h.id}>{h.name}</option>)}
          </select>
        </div>

        {[
          { label: 'Code (e.g. CV)', key: 'code' },
          { label: 'ชื่อแผนก *', key: 'name' },
        ].map(({ label, key }) => (
          <div key={key}>
            <label style={{ fontSize: 12, fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--on-surface-variant)', display: 'block', marginBottom: 6 }}>{label}</label>
            <input value={(form as any)[key] || ''} onChange={f(key)} style={inputStyle} />
          </div>
        ))}

        <div>
          <label style={{ fontSize: 12, fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--on-surface-variant)', display: 'block', marginBottom: 6 }}>Icon</label>
          <select value={form.icon} onChange={f('icon')} style={{ ...inputStyle, cursor: 'pointer' }}>
            {ICON_OPTIONS.map((ico) => <option key={ico} value={ico}>{ico}</option>)}
          </select>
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

export function DepartmentAdmin() {
  const navigate = useNavigate()
  const [editing, setEditing] = useState<Partial<Department> | null>(null)
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null)
  const [filterHospital, setFilterHospital] = useState('')

  const { data: hospitals = [] } = useHospitals()
  const { data: departments = [], isLoading } = useDepartments(filterHospital || undefined)
  const createDepartment = useCreateDepartment()
  const updateDepartment = useUpdateDepartment()
  const deleteDepartment = useDeleteDepartment()

  const handleSave = async (form: Department) => {
    if (editing?.id) {
      await updateDepartment.mutateAsync(form)
    } else {
      const base = (form.code || form.name).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 8)
      const id = base + '-' + Date.now().toString(36)
      await createDepartment.mutateAsync({ ...form, id })
    }
    setEditing(null)
  }

  const handleDelete = async (id: string) => {
    await deleteDepartment.mutateAsync(id)
    setConfirmDelete(null)
  }

  const hospitalName = (id?: string) => hospitals.find((h) => h.id === id)?.name || '—'

  return (
    <div style={{ width: '100%', height: '100%', background: 'var(--surface)', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <div className="mg-glass" style={{ padding: '14px 24px', display: 'flex', alignItems: 'center', gap: 14 }}>
        <button onClick={() => navigate('/admin')} style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--on-surface-variant)', display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 500 }}>
          <Icon name="chevron-left" size={16} /> Admin
        </button>
        <div style={{ width: 1, height: 20, background: 'var(--outline-variant)' }} />
        <div className="t-title-md">Departments</div>
        <div style={{ flex: 1 }} />
        <button onClick={() => setEditing({})} className="mg-gradient" style={{ border: 'none', cursor: 'pointer', padding: '9px 18px', borderRadius: 'var(--r-md)', fontFamily: 'inherit', fontSize: 13, fontWeight: 600, color: '#fff', display: 'flex', alignItems: 'center', gap: 8 }}>
          <Icon name="plus" size={15} stroke={2.2} /> เพิ่มแผนก
        </button>
      </div>

      <div className="mg-scroll" style={{ flex: 1, overflowY: 'auto', padding: '24px 32px 60px' }}>
        {editing !== null && (
          <div style={{ marginBottom: 32 }}>
            <DepartmentForm department={editing} onSave={handleSave} onCancel={() => setEditing(null)} />
          </div>
        )}

        {/* Filter by hospital */}
        <div style={{ marginBottom: 16 }}>
          <select
            value={filterHospital}
            onChange={(e) => setFilterHospital(e.target.value)}
            style={{ background: 'var(--surface-container-low)', border: 'none', borderRadius: 'var(--r-md)', padding: '9px 14px', fontSize: 13, fontFamily: 'inherit', color: 'var(--on-surface)', cursor: 'pointer' }}
          >
            <option value="">ทุกโรงพยาบาล</option>
            {hospitals.map((h) => <option key={h.id} value={h.id}>{h.name}</option>)}
          </select>
          <span className="t-label-sm t-num" style={{ color: 'var(--on-surface-variant)', marginLeft: 12 }}>{departments.length} แผนก</span>
        </div>

        {isLoading && <div style={{ color: 'var(--on-surface-variant)', fontSize: 14 }}>กำลังโหลด...</div>}

        <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {departments.map((dept, i) => (
            <div key={dept.id} style={{
              display: 'flex', alignItems: 'center', gap: 14, padding: '12px 16px',
              background: i % 2 === 0 ? 'var(--surface-container-lowest)' : 'transparent',
              borderRadius: 'var(--r-md)',
            }}>
              <div style={{ width: 36, height: 36, borderRadius: 8, background: dept.accent || 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Icon name={dept.icon as any} size={18} color="#fff" />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontWeight: 600, fontSize: 14 }}>{dept.name}</div>
                <div className="t-label-sm" style={{ color: 'var(--on-surface-variant)' }}>
                  {dept.code} · {hospitalName(dept.hospital_id)} · {dept.drug_count ?? 0} ยา
                </div>
              </div>
              <button onClick={() => setEditing(dept)} style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--on-surface-variant)', display: 'flex', padding: '6px' }}>
                <Icon name="edit" size={16} />
              </button>
              {confirmDelete === dept.id ? (
                <div style={{ display: 'flex', gap: 6 }}>
                  <button onClick={() => handleDelete(dept.id)} style={{ background: 'var(--error)', border: 'none', cursor: 'pointer', color: '#fff', padding: '5px 12px', borderRadius: 'var(--r-md)', fontSize: 12, fontWeight: 600 }}>ยืนยันลบ</button>
                  <button onClick={() => setConfirmDelete(null)} style={{ background: 'var(--surface-container-high)', border: 'none', cursor: 'pointer', color: 'var(--on-surface-variant)', padding: '5px 12px', borderRadius: 'var(--r-md)', fontSize: 12 }}>ยกเลิก</button>
                </div>
              ) : (
                <button onClick={() => setConfirmDelete(dept.id)} style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--error)', display: 'flex', padding: '6px' }}>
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
