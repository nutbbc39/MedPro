import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { Icon } from '../components/Icon'
import { useDrugs } from '../hooks/useDrugs'
import type { Drug } from '../types'

function DrugRow({ drug, alt, onOpen }: { drug: Drug; alt: boolean; onOpen: () => void }) {
  return (
    <button onClick={onOpen} style={{
      display: 'flex', alignItems: 'center', gap: 16, padding: '12px 16px',
      background: alt ? 'var(--surface-container-lowest)' : 'transparent',
      border: 'none', cursor: 'pointer', fontFamily: 'inherit', color: 'var(--on-surface)',
      borderRadius: 'var(--r-md)', transition: 'background 0.14s', width: '100%', textAlign: 'left',
    }}>
      {drug.img ? (
        <img src={drug.img} alt={drug.generic} style={{ width: 40, height: 40, borderRadius: 10, objectFit: 'cover', flexShrink: 0 }} />
      ) : (
        <div style={{ width: 40, height: 40, borderRadius: 10, background: `${drug.color || '#00346f'}18`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke={drug.color || '#00346f'} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <rect x="2" y="9" width="20" height="6" rx="3"/>
            <line x1="12" y1="9" x2="12" y2="15"/>
          </svg>
        </div>
      )}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontWeight: 600, fontSize: 15, letterSpacing: '-0.01em' }}>{drug.generic}</div>
        <div className="t-label-sm" style={{ color: 'var(--on-surface-variant)' }}>{drug.trade} · {drug.class}</div>
      </div>
      <div className="t-label-sm" style={{ color: 'var(--on-surface-variant)', minWidth: 100, textAlign: 'right' }}>{drug.guideline}</div>
      <div className="t-body-sm" style={{ color: 'var(--on-surface-variant)', minWidth: 120, textAlign: 'right' }}>{drug.strength}</div>
      {drug.status === 'verified' && (
        <span className="mg-pill" style={{ background: 'var(--surface-container-high)', color: 'var(--on-surface-variant)', fontSize: 10 }}>
          <Icon name="check" size={10} stroke={2.4} /> Verified
        </span>
      )}
      {drug.status === 'new' && (
        <span className="mg-pill" style={{ background: 'var(--tertiary-container)', color: 'var(--on-tertiary-container)', fontSize: 10 }}>New</span>
      )}
      <Icon name="chevron-right" size={16} color="var(--on-surface-variant)" />
    </button>
  )
}

const FILTER_TAGS = ['All', 'Pillar', 'GDMT', 'Once daily', 'DOAC', 'Beta-blocker', 'Statin', 'SGLT2i']

export function DrugCatalog() {
  const [searchParams] = useSearchParams()
  const [filter, setFilter] = useState('All')
  const navigate = useNavigate()

  const deptId = searchParams.get('dept') || undefined

  const { data: drugs = [], isLoading } = useDrugs({
    deptId,
    tag: filter !== 'All' ? filter : undefined,
  })

  const grouped = drugs.reduce<Record<string, Drug[]>>((acc, d) => {
    ;(acc[d.class] = acc[d.class] || []).push(d)
    return acc
  }, {})

  return (
    <div style={{ width: '100%', height: '100%', background: 'var(--surface)', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      {/* Top bar */}
      <div className="mg-glass" style={{ padding: '14px 24px', display: 'flex', alignItems: 'center', gap: 14 }}>
        <button onClick={() => navigate('/dashboard')} style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--on-surface-variant)', display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 500 }}>
          <Icon name="chevron-left" size={16} /> Dashboard
        </button>
        <div style={{ width: 1, height: 20, background: 'var(--outline-variant)' }} />
        <div className="t-title-md">Drug Catalog</div>
        <div style={{ flex: 1 }} />
        <div className="t-label-sm t-num" style={{ color: 'var(--on-surface-variant)' }}>{drugs.length} drugs</div>
      </div>

      {/* Filter chips */}
      <div style={{ padding: '12px 24px', display: 'flex', gap: 8, overflowX: 'auto', background: 'var(--surface-container-lowest)', borderBottom: '1px solid var(--surface-container-high)' }}>
        {FILTER_TAGS.map((tag) => (
          <button
            key={tag}
            onClick={() => setFilter(tag)}
            className="mg-pill"
            style={{
              border: 'none', cursor: 'pointer', fontFamily: 'inherit', fontSize: 12, fontWeight: 600,
              background: filter === tag ? 'var(--primary)' : 'var(--surface-container-low)',
              color: filter === tag ? '#fff' : 'var(--on-surface-variant)',
              flexShrink: 0, transition: 'all 0.14s',
            }}
          >
            {tag}
          </button>
        ))}
      </div>

      {/* Drug list */}
      <div className="mg-scroll" style={{ flex: 1, overflowY: 'auto', padding: '24px 24px 48px' }}>
        {isLoading && (
          <div style={{ color: 'var(--on-surface-variant)', fontSize: 14, padding: '40px 0' }}>กำลังโหลด...</div>
        )}

        {!isLoading && Object.keys(grouped).length === 0 && (
          <div style={{ color: 'var(--on-surface-variant)', fontSize: 14, padding: '40px 0' }}>ไม่พบยาในหมวดนี้</div>
        )}

        {!isLoading && Object.entries(grouped).map(([cls, list]) => (
          <div key={cls} style={{ marginBottom: 32 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
              <div className="t-title-md">{cls}</div>
              <span className="mg-tag" style={{ background: 'var(--surface-container-high)', color: 'var(--on-surface-variant)' }}>{list.length}</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              {list.map((drug, i) => (
                <DrugRow key={drug.id} drug={drug} alt={i % 2 === 0} onOpen={() => navigate(`/drugs/${drug.id}`)} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
