import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Icon } from '../components/Icon'
import { useDrugs } from '../hooks/useDrugs'

function Highlight({ text, q }: { text: string; q: string }) {
  if (!q) return <>{text}</>
  const i = text.toLowerCase().indexOf(q.toLowerCase())
  if (i < 0) return <>{text}</>
  return (
    <>
      {text.slice(0, i)}
      <mark style={{ background: 'var(--primary)', color: '#fff', borderRadius: 2, padding: '0 2px' }}>
        {text.slice(i, i + q.length)}
      </mark>
      {text.slice(i + q.length)}
    </>
  )
}

export function Search() {
  const [q, setQ] = useState('')
  const navigate = useNavigate()

  const { data: drugs = [], isLoading } = useDrugs({ search: q.length >= 2 ? q : undefined })

  return (
    <div style={{ width: '100%', height: '100%', background: 'var(--surface)', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      {/* Search bar */}
      <div style={{ padding: '20px 24px', background: 'var(--surface-container-lowest)', borderBottom: '1px solid var(--surface-container-high)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <button onClick={() => navigate(-1)} style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--on-surface-variant)', display: 'flex' }}>
            <Icon name="chevron-left" size={20} />
          </button>
          <div style={{ flex: 1, background: 'var(--surface-container-low)', borderRadius: 'var(--r-full)', padding: '12px 18px', display: 'flex', alignItems: 'center', gap: 10 }}>
            <Icon name="search" size={18} color="var(--primary)" />
            <input
              autoFocus
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search drugs, trade names, indications…"
              style={{ flex: 1, background: 'transparent', border: 'none', outline: 'none', fontSize: 15, fontFamily: 'inherit', color: 'var(--on-surface)' }}
            />
            {q && (
              <button onClick={() => setQ('')} style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--on-surface-variant)', display: 'flex' }}>
                <Icon name="x" size={16} />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="mg-scroll" style={{ flex: 1, overflowY: 'auto', padding: '16px 24px 60px' }}>
        {q.length < 2 && (
          <div style={{ color: 'var(--on-surface-variant)', fontSize: 14, paddingTop: 40, textAlign: 'center' }}>
            พิมพ์อย่างน้อย 2 ตัวอักษรเพื่อค้นหา
          </div>
        )}

        {q.length >= 2 && isLoading && (
          <div style={{ color: 'var(--on-surface-variant)', fontSize: 14, paddingTop: 40 }}>กำลังค้นหา...</div>
        )}

        {q.length >= 2 && !isLoading && drugs.length === 0 && (
          <div style={{ color: 'var(--on-surface-variant)', fontSize: 14, paddingTop: 40, textAlign: 'center' }}>
            ไม่พบยาที่ตรงกับ "{q}"
          </div>
        )}

        {!isLoading && drugs.map((drug, i) => (
          <button key={drug.id} onClick={() => navigate(`/drugs/${drug.id}`)} style={{
            display: 'flex', alignItems: 'center', gap: 16, padding: '14px 16px',
            background: i % 2 === 0 ? 'var(--surface-container-lowest)' : 'transparent',
            border: 'none', cursor: 'pointer', fontFamily: 'inherit', color: 'var(--on-surface)',
            borderRadius: 'var(--r-md)', transition: 'background 0.14s', width: '100%', textAlign: 'left',
          }}>
            <div style={{ width: 40, height: 40, borderRadius: 10, background: drug.color || 'var(--primary)', opacity: 0.85, flexShrink: 0 }} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontWeight: 600, fontSize: 15 }}>
                <Highlight text={drug.generic} q={q} />
              </div>
              <div className="t-label-sm" style={{ color: 'var(--on-surface-variant)' }}>
                <Highlight text={drug.trade || ''} q={q} /> · {drug.class}
              </div>
            </div>
            <div className="t-body-sm" style={{ color: 'var(--on-surface-variant)', maxWidth: 200, textAlign: 'right', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              <Highlight text={drug.indication || ''} q={q} />
            </div>
            <Icon name="chevron-right" size={16} color="var(--on-surface-variant)" />
          </button>
        ))}
      </div>
    </div>
  )
}
