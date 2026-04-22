import { useNavigate, useLocation } from 'react-router-dom'
import { Icon } from './Icon'
import { useAuth } from '../hooks/useAuth'
import { useProfile } from '../hooks/useProfile'

const NAV_ITEMS = [
  { icon: 'grid', label: 'Dashboard', path: '/dashboard' },
  { icon: 'home', label: 'Hospitals', path: '/hospitals' },
  { icon: 'bookmark', label: 'Drugs', path: '/catalog' },
]

export function Sidebar() {
  const navigate = useNavigate()
  const location = useLocation()
  const { user, signOut } = useAuth()
  const { data: profile } = useProfile(user?.id)

  const isActive = (path: string) => {
    if (path === '/dashboard') return location.pathname === '/dashboard'
    return location.pathname.startsWith(path)
  }

  const navBtn = (path: string, icon: string, label: string, danger = false) => {
    const active = isActive(path)
    return (
      <button
        key={path}
        onClick={() => navigate(path)}
        style={{
          display: 'flex', alignItems: 'center', gap: 10,
          padding: '10px 12px', border: 'none', borderRadius: 'var(--r-md)',
          background: active
            ? danger ? 'var(--error-container)' : 'var(--primary-container)'
            : 'transparent',
          color: active
            ? danger ? 'var(--on-error-container)' : 'var(--on-primary-container)'
            : 'var(--on-surface-variant)',
          cursor: 'pointer', fontFamily: 'inherit', fontSize: 13,
          fontWeight: active ? 600 : 500,
          textAlign: 'left', width: '100%', transition: 'background 0.14s, color 0.14s',
        }}
      >
        <Icon name={icon} size={16} />
        {label}
      </button>
    )
  }

  const initials = (profile?.name || user?.email || 'U').charAt(0).toUpperCase()

  return (
    <div style={{
      width: 220, height: '100%', flexShrink: 0,
      background: 'var(--surface-container-lowest)',
      borderRight: '1px solid var(--surface-container-high)',
      display: 'flex', flexDirection: 'column',
    }}>
      {/* Logo */}
      <div style={{ padding: '20px 20px 14px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div className="mg-gradient" style={{ width: 32, height: 32, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <svg width="15" height="15" viewBox="0 0 18 18">
              <path d="M9 2v14M2 9h14" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" />
            </svg>
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: 14, letterSpacing: '-0.01em', color: 'var(--on-surface)' }}>MedGuide</div>
            <div style={{ fontSize: 10, color: 'var(--on-surface-variant)', fontWeight: 500 }}>Pro · Sales</div>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <nav style={{ padding: '4px 10px', display: 'flex', flexDirection: 'column', gap: 2 }}>
        {NAV_ITEMS.map((item) => navBtn(item.path, item.icon, item.label))}
      </nav>

      {/* Divider + Admin (admin only) */}
      {profile?.role === 'admin' && (
        <div style={{ padding: '8px 10px 0' }}>
          <div style={{ height: 1, background: 'var(--surface-container-high)', marginBottom: 8 }} />
          {navBtn('/admin', 'settings', 'Admin', true)}
        </div>
      )}

      <div style={{ flex: 1 }} />

      {/* User section */}
      <div style={{ padding: '12px 10px', borderTop: '1px solid var(--surface-container-high)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 12px', borderRadius: 'var(--r-md)' }}>
          <div style={{
            width: 30, height: 30, borderRadius: '50%',
            background: 'var(--primary)', display: 'flex', alignItems: 'center',
            justifyContent: 'center', flexShrink: 0,
          }}>
            <span style={{ color: '#fff', fontSize: 12, fontWeight: 700 }}>{initials}</span>
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 12, fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', color: 'var(--on-surface)' }}>
              {profile?.name || 'Sales Rep'}
            </div>
            <div style={{ fontSize: 10, color: 'var(--on-surface-variant)', textTransform: 'capitalize' }}>
              {profile?.role === 'admin' ? 'Admin' : 'Medical Rep'}
            </div>
          </div>
          <button
            onClick={signOut}
            title="Sign out"
            style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--on-surface-variant)', display: 'flex', padding: 4, borderRadius: 6 }}
          >
            <Icon name="log-out" size={15} />
          </button>
        </div>
      </div>
    </div>
  )
}
