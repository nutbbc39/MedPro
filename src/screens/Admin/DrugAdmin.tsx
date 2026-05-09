import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Icon } from '../../components/Icon'
import { ImageUpload } from '../../components/ImageUpload'
import { useDrugs, useCreateDrug, useUpdateDrug, useDeleteDrug } from '../../hooks/useDrugs'
import { useDepartments } from '../../hooks/useDepartments'
import { useHospitals } from '../../hooks/useHospitals'
import type { Drug, DosageRowData, DrugBrand } from '../../types'

const EMPTY_DRUG: Omit<Drug, 'created_at' | 'updated_at' | 'department'> = {
  id: '',
  generic: '',
  trade: '',
  class: '',
  indication: '',
  dept_id: '',
  dept_ids: [],
  strength: '',
  color: '#00346f',
  status: 'new',
  guideline: '',
  tags: [],
  half_life: '',
  excretion: '',
  onset: '',
  key_fact: '',
  img: '',
  mechanism: '',
  efficacy_stat: '',
  efficacy_label: '',
  dosage_rows: [],
  adr_common: '',
  adr_serious: '',
  adr_monitoring: '',
  renal_notes: '',
  hepatic_notes: '',
  cardiac_notes: '',
  cost_generic: '',
  cost_brand: '',
  brands: [],
}

function parseDosageRows(raw: string): DosageRowData[] {
  return raw.split('\n')
    .map(line => {
      const [indication = '', startDose = '', titration = '', maxDose = ''] = line.split('|').map(s => s.trim())
      return { indication, startDose, titration, maxDose }
    })
    .filter(r => r.indication)
}

function parseBrands(raw: string): DrugBrand[] {
  return raw.split('\n')
    .map(line => {
      const [name = '', manufacturer = ''] = line.split('|').map(s => s.trim())
      return { name, manufacturer }
    })
    .filter(b => b.name)
}

function SectionHeader({ title }: { title: string }) {
  return (
    <div style={{
      gridColumn: '1 / -1', marginTop: 12, marginBottom: -4,
      paddingBottom: 10, borderBottom: '1px solid var(--surface-container-high)',
    }}>
      <span style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--primary)' }}>
        {title}
      </span>
    </div>
  )
}

function DrugForm({ drug, onSave, onCancel }: {
  drug: Partial<Drug>
  onSave: (d: any) => void
  onCancel: () => void
}) {
  const [form, setForm] = useState({
    ...EMPTY_DRUG,
    ...drug,
    dept_ids: drug.dept_ids?.length ? drug.dept_ids : (drug.dept_id ? [drug.dept_id] : []),
  })
  const [dosageRaw, setDosageRaw] = useState(() => {
    const rows = drug.dosage_rows
    return rows?.map(r => `${r.indication}|${r.startDose}|${r.titration}|${r.maxDose}`).join('\n') || ''
  })
  const [brandsRaw, setBrandsRaw] = useState(() => {
    const b = drug.brands
    return b?.map(br => `${br.name}|${br.manufacturer}`).join('\n') || ''
  })

  const { data: hospitals = [] } = useHospitals()
  const { data: allDepartments = [] } = useDepartments()

  const f = (field: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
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
  const hintStyle: React.CSSProperties = {
    fontSize: 11, color: 'var(--on-surface-variant)', marginBottom: 8, lineHeight: 1.5,
  }

  const handleSave = () => {
    const dosage_rows = parseDosageRows(dosageRaw)
    const brands = parseBrands(brandsRaw)
    const dept_id = (form.dept_ids || [])[0] || form.dept_id || ''
    onSave({ ...form, dosage_rows, brands, dept_id })
  }

  return (
    <div style={{ padding: '28px 32px', background: 'var(--surface-container-lowest)', borderRadius: 'var(--r-xl)', boxShadow: 'var(--shadow-float)' }}>
      <div className="t-title-lg" style={{ marginBottom: 24 }}>{drug.id ? 'แก้ไขยา' : 'เพิ่มยาใหม่'}</div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>

        <SectionHeader title="Basic Information" />

        {([
          { label: 'Generic name *', key: 'generic' },
          { label: 'Trade name', key: 'trade' },
          { label: 'Drug class *', key: 'class' },
          { label: 'Strength', key: 'strength' },
          { label: 'Guideline reference', key: 'guideline' },
          { label: 'Half-life', key: 'half_life' },
          { label: 'Onset', key: 'onset' },
          { label: 'Excretion', key: 'excretion' },
          { label: 'Accent color (hex)', key: 'color' },
        ] as const).map(({ label, key }) => (
          <div key={key}>
            <label style={labelStyle}>{label}</label>
            <input value={(form as any)[key] || ''} onChange={f(key)} style={inputStyle} />
          </div>
        ))}

        <div style={{ gridColumn: '1 / -1' }}>
          <ImageUpload
            label="Drug Image"
            value={form.img || ''}
            onChange={url => setForm(prev => ({ ...prev, img: url }))}
            bucket="medpro"
            folder="drugs"
          />
        </div>

        {/* Multi-select Departments */}
        <div style={{ gridColumn: '1 / -1' }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginBottom: 6 }}>
            <label style={labelStyle}>Departments</label>
            <span style={{ fontSize: 11, color: 'var(--on-surface-variant)', fontWeight: 400 }}>เลือกได้หลายแผนก / หลายโรงพยาบาล</span>
          </div>
          <div style={{
            border: '1px solid var(--surface-container-high)', borderRadius: 'var(--r-md)',
            maxHeight: 260, overflowY: 'auto', background: 'var(--surface-container-high)',
          }}>
            {hospitals.map(hospital => {
              const depts = allDepartments.filter(d => d.hospital_id === hospital.id)
              if (depts.length === 0) return null
              return (
                <div key={hospital.id} style={{ padding: '10px 14px 8px' }}>
                  <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--primary)', marginBottom: 6 }}>
                    {hospital.name}
                  </div>
                  {depts.map(dept => {
                    const checked = (form.dept_ids || []).includes(dept.id)
                    return (
                      <label key={dept.id} style={{
                        display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer',
                        padding: '7px 8px', borderRadius: 8, marginBottom: 2,
                        background: checked ? 'rgba(0,52,111,0.08)' : 'transparent',
                        transition: 'background 0.12s',
                      }}>
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={(e) => {
                            const cur = form.dept_ids || []
                            const next = e.target.checked ? [...cur, dept.id] : cur.filter(id => id !== dept.id)
                            setForm(prev => ({ ...prev, dept_ids: next }))
                          }}
                          style={{ width: 15, height: 15, accentColor: 'var(--primary)', cursor: 'pointer', flexShrink: 0 }}
                        />
                        <div style={{ width: 24, height: 24, borderRadius: 6, background: dept.accent || 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                          <Icon name={dept.icon as any} size={13} color="#fff" />
                        </div>
                        <span style={{ fontSize: 13, color: 'var(--on-surface)', fontWeight: checked ? 600 : 400, flex: 1 }}>{dept.name}</span>
                        <span style={{ fontSize: 11, color: 'var(--on-surface-variant)' }}>{dept.code}</span>
                      </label>
                    )
                  })}
                </div>
              )
            })}
            {allDepartments.length === 0 && (
              <div style={{ padding: '16px 14px', color: 'var(--on-surface-variant)', fontSize: 13 }}>ยังไม่มีแผนก — เพิ่มได้ที่ Admin → Departments</div>
            )}
          </div>
          {(form.dept_ids || []).length > 0 && (
            <div style={{ fontSize: 11, color: 'var(--primary)', marginTop: 6, fontWeight: 600 }}>
              เลือกแล้ว {(form.dept_ids || []).length} แผนก
            </div>
          )}
        </div>

        <div>
          <label style={labelStyle}>Status</label>
          <select value={form.status} onChange={f('status')} style={{ ...inputStyle, cursor: 'pointer' }}>
            <option value="new">New</option>
            <option value="verified">Verified</option>
            <option value="draft">Draft</option>
          </select>
        </div>
        <div />

        <SectionHeader title="Clinical Information" />

        <div style={{ gridColumn: '1 / -1' }}>
          <label style={labelStyle}>Indication</label>
          <textarea value={form.indication} onChange={f('indication')} rows={2} style={{ ...inputStyle, resize: 'vertical' }} />
        </div>

        <div style={{ gridColumn: '1 / -1' }}>
          <label style={labelStyle}>Mechanism of Action</label>
          <textarea
            value={form.mechanism || ''}
            onChange={f('mechanism')}
            rows={3}
            style={{ ...inputStyle, resize: 'vertical' }}
            placeholder="e.g. Selective, competitive inhibitor of HMG-CoA reductase..."
          />
        </div>

        <div style={{ gridColumn: '1 / -1' }}>
          <label style={labelStyle}>Key Clinical Fact / Pitch</label>
          <textarea value={form.key_fact} onChange={f('key_fact')} rows={3} style={{ ...inputStyle, resize: 'vertical' }} />
        </div>

        <SectionHeader title="Efficacy Highlight" />

        <div>
          <label style={labelStyle}>Efficacy Stat</label>
          <input value={form.efficacy_stat || ''} onChange={f('efficacy_stat')} style={inputStyle} placeholder="60%" />
        </div>
        <div>
          <label style={labelStyle}>Efficacy Label</label>
          <input value={form.efficacy_label || ''} onChange={f('efficacy_label')} style={inputStyle} placeholder="TYPICAL LDL-C REDUCTION" />
        </div>

        <SectionHeader title="Dosage" />

        <div style={{ gridColumn: '1 / -1' }}>
          <label style={labelStyle}>Dosage Rows</label>
          <p style={hintStyle}>แต่ละบรรทัด: <strong>Indication | Starting Dose | Titration | Max Dose</strong></p>
          <textarea
            value={dosageRaw}
            onChange={(e) => setDosageRaw(e.target.value)}
            rows={5}
            style={{ ...inputStyle, resize: 'vertical', fontFamily: 'monospace', fontSize: 12 }}
            placeholder={'Primary Prevention|10–20 mg/day|Titrate q4wk|80 mg/day\nSecondary Prevention|40 mg/day|Titrate q4wk|80 mg/day\nIntense LDL Lowering|40 mg/day|Start at target|80 mg/day'}
          />
        </div>

        <SectionHeader title="Adverse Drug Reactions" />

        <div>
          <label style={labelStyle}>Common ADR (&gt;10%)</label>
          <input value={form.adr_common || ''} onChange={f('adr_common')} style={inputStyle} placeholder="Arthralgia, dyspepsia, nasopharyngitis" />
        </div>
        <div>
          <label style={labelStyle}>Serious ADR (&lt;1%)</label>
          <input value={form.adr_serious || ''} onChange={f('adr_serious')} style={inputStyle} placeholder="Rhabdomyolysis, hepatotoxicity" />
        </div>
        <div style={{ gridColumn: '1 / -1' }}>
          <label style={labelStyle}>Monitoring Notes</label>
          <textarea value={form.adr_monitoring || ''} onChange={f('adr_monitoring')} rows={2} style={{ ...inputStyle, resize: 'vertical' }} placeholder="Baseline LFTs and repeat if clinically indicated. Creatinine kinase for muscle symptoms." />
        </div>

        <SectionHeader title="Dosage Adjustments" />

        <div>
          <label style={labelStyle}>Renal Impairment</label>
          <textarea value={form.renal_notes || ''} onChange={f('renal_notes')} rows={4} style={{ ...inputStyle, resize: 'vertical' }} placeholder="No adjustment required for CrCl >30 mL/min. Use caution if CrCl <30 mL/min. Monitor renal function regularly." />
        </div>
        <div>
          <label style={labelStyle}>Hepatic Impairment</label>
          <textarea value={form.hepatic_notes || ''} onChange={f('hepatic_notes')} rows={4} style={{ ...inputStyle, resize: 'vertical' }} placeholder="Contraindicated in active liver disease or unexplained transaminase elevations. Child-Pugh A/B: significant increase in Cmax and AUC." />
        </div>
        <div>
          <label style={labelStyle}>Cardiac &amp; Drug Interactions</label>
          <textarea value={form.cardiac_notes || ''} onChange={f('cardiac_notes')} rows={4} style={{ ...inputStyle, resize: 'vertical' }} placeholder="Monitor hemodynamics in heart failure. Adjust per clinical response and tolerability." />
        </div>
        <div />

        <SectionHeader title="Cost &amp; Brands" />

        <div>
          <label style={labelStyle}>Cost — Generic</label>
          <input value={form.cost_generic || ''} onChange={f('cost_generic')} style={inputStyle} placeholder="$4–$30/month" />
        </div>
        <div>
          <label style={labelStyle}>Cost — Brand</label>
          <input value={form.cost_brand || ''} onChange={f('cost_brand')} style={inputStyle} placeholder="$150–$300/month" />
        </div>

        <div style={{ gridColumn: '1 / -1' }}>
          <label style={labelStyle}>Trade Brands (with Manufacturer)</label>
          <p style={hintStyle}>แต่ละบรรทัด: <strong>Brand Name | Manufacturer</strong></p>
          <textarea
            value={brandsRaw}
            onChange={(e) => setBrandsRaw(e.target.value)}
            rows={4}
            style={{ ...inputStyle, resize: 'vertical', fontFamily: 'monospace', fontSize: 12 }}
            placeholder={'Lipitor|Viatris / Pfizer\nTorvast|Pfizer\nAtorvast|Torrent'}
          />
        </div>

        <SectionHeader title="Tags" />

        <div style={{ gridColumn: '1 / -1' }}>
          <label style={labelStyle}>Tags (comma-separated)</label>
          <input
            value={(form.tags ?? []).join(', ')}
            onChange={(e) => setForm((prev) => ({ ...prev, tags: e.target.value.split(',').map((t) => t.trim()).filter(Boolean) }))}
            style={inputStyle}
            placeholder="Hypertension, DHP-CCB, Once daily"
          />
        </div>
      </div>

      <div style={{ display: 'flex', gap: 12, marginTop: 24, justifyContent: 'flex-end' }}>
        <button onClick={onCancel} style={{ background: 'var(--surface-container-high)', border: 'none', cursor: 'pointer', padding: '11px 22px', borderRadius: 'var(--r-md)', fontFamily: 'inherit', fontSize: 14, fontWeight: 600, color: 'var(--on-surface-variant)' }}>
          ยกเลิก
        </button>
        <button onClick={handleSave} className="mg-gradient" style={{ border: 'none', cursor: 'pointer', padding: '11px 22px', borderRadius: 'var(--r-md)', fontFamily: 'inherit', fontSize: 14, fontWeight: 600, color: '#fff', display: 'flex', alignItems: 'center', gap: 8 }}>
          <Icon name="check" size={15} stroke={2.4} /> บันทึก
        </button>
      </div>
    </div>
  )
}

export function DrugAdmin() {
  const navigate = useNavigate()
  const [editing, setEditing] = useState<Partial<Drug> | null>(null)
  const [search, setSearch] = useState('')
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null)

  const { data: drugs = [], isLoading } = useDrugs({ search: search.length >= 2 ? search : undefined })
  const createDrug = useCreateDrug()
  const updateDrug = useUpdateDrug()
  const deleteDrug = useDeleteDrug()

  const handleSave = async (form: Drug) => {
    if (form.id) {
      await updateDrug.mutateAsync(form)
    } else {
      const id = form.generic.toLowerCase().replace(/\s+/g, '-').slice(0, 12) + '-' + Date.now().toString(36)
      await createDrug.mutateAsync({ ...form, id })
    }
    setEditing(null)
  }

  const handleDelete = async (id: string) => {
    await deleteDrug.mutateAsync(id)
    setConfirmDelete(null)
  }

  return (
    <div style={{ width: '100%', height: '100%', background: 'var(--surface)', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <div className="mg-glass" style={{ padding: '14px 24px', display: 'flex', alignItems: 'center', gap: 14 }}>
        <button onClick={() => navigate('/admin')} style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--on-surface-variant)', display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 500 }}>
          <Icon name="chevron-left" size={16} /> Admin
        </button>
        <div style={{ width: 1, height: 20, background: 'var(--outline-variant)' }} />
        <div className="t-title-md">Drugs</div>
        <div style={{ flex: 1 }} />
        <button onClick={() => setEditing({})} className="mg-gradient" style={{ border: 'none', cursor: 'pointer', padding: '9px 18px', borderRadius: 'var(--r-md)', fontFamily: 'inherit', fontSize: 13, fontWeight: 600, color: '#fff', display: 'flex', alignItems: 'center', gap: 8 }}>
          <Icon name="plus" size={15} stroke={2.2} /> เพิ่มยาใหม่
        </button>
      </div>

      <div className="mg-scroll" style={{ flex: 1, overflowY: 'auto', padding: '24px 32px 60px' }}>
        {editing !== null && (
          <div style={{ marginBottom: 32 }}>
            <DrugForm drug={editing} onSave={handleSave} onCancel={() => setEditing(null)} />
          </div>
        )}

        <div style={{ background: 'var(--surface-container-low)', borderRadius: 'var(--r-full)', padding: '10px 18px', display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
          <Icon name="search" size={16} color="var(--primary)" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="ค้นหายา…" style={{ flex: 1, background: 'transparent', border: 'none', outline: 'none', fontSize: 14, fontFamily: 'inherit', color: 'var(--on-surface)' }} />
          <span className="t-label-sm t-num" style={{ color: 'var(--on-surface-variant)' }}>{drugs.length} รายการ</span>
        </div>

        {isLoading && <div style={{ color: 'var(--on-surface-variant)', fontSize: 14 }}>กำลังโหลด...</div>}

        <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {drugs.map((drug, i) => (
            <div key={drug.id} style={{
              display: 'flex', alignItems: 'center', gap: 14, padding: '12px 16px',
              background: i % 2 === 0 ? 'var(--surface-container-lowest)' : 'transparent',
              borderRadius: 'var(--r-md)',
            }}>
              <div style={{ width: 36, height: 36, borderRadius: 8, background: drug.color, flexShrink: 0 }} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontWeight: 600, fontSize: 14 }}>{drug.generic}</div>
                <div className="t-label-sm" style={{ color: 'var(--on-surface-variant)' }}>{drug.trade} · {drug.class}</div>
              </div>
              <span className="mg-pill" style={{
                background: drug.status === 'verified' ? 'var(--tertiary-container)' : drug.status === 'new' ? 'var(--secondary-container)' : 'var(--surface-container-high)',
                color: drug.status === 'verified' ? 'var(--on-tertiary-container)' : drug.status === 'new' ? 'var(--on-secondary-container)' : 'var(--on-surface-variant)',
                fontSize: 10,
              }}>
                {drug.status}
              </span>
              <button onClick={() => setEditing(drug)} style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--on-surface-variant)', display: 'flex', padding: '6px' }}>
                <Icon name="edit" size={16} />
              </button>
              {confirmDelete === drug.id ? (
                <div style={{ display: 'flex', gap: 6 }}>
                  <button onClick={() => handleDelete(drug.id)} style={{ background: 'var(--error)', border: 'none', cursor: 'pointer', color: '#fff', padding: '5px 12px', borderRadius: 'var(--r-md)', fontSize: 12, fontWeight: 600 }}>ยืนยันลบ</button>
                  <button onClick={() => setConfirmDelete(null)} style={{ background: 'var(--surface-container-high)', border: 'none', cursor: 'pointer', color: 'var(--on-surface-variant)', padding: '5px 12px', borderRadius: 'var(--r-md)', fontSize: 12 }}>ยกเลิก</button>
                </div>
              ) : (
                <button onClick={() => setConfirmDelete(drug.id)} style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--error)', display: 'flex', padding: '6px' }}>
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
