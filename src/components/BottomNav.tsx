import { useNavigate, useLocation } from 'react-router-dom'
import { Icon } from './Icon'
import { useAuth } from '../hooks/useAuth'
import { useProfile } from '../hooks/useProfile'

export function BottomNav() {
  const navigate = useNavigate()
  const location = useLocation()
  const { user } = useAuth()
  const { data: profile } = useProfile(user?.id)

  const isActive = (path: string) => {
    if (path === '/dashboard') return location.pathname === '/dashboard'
    return location.pathname.startsWith(path)
  }

  const baseItems = [
    { icon: 'grid', label: 'Dashboard', path: '/dashboard' },
    { icon: 'home', label: 'Hospitals', path: '/hospitals' },
    { icon: 'bookmark', label: 'Drugs', path: '/catalog' },
  ]

  const items = profile?.role === 'admin'
    ? [...baseItems, { icon: 'settings', label: 'Admin', path: '/admin' }]
    : baseItems

  return (
    <div style={{
      display: 'flex',
      borderTop: '1px solid var(--surface-container-high)',
      background: 'var(--surface-container-lowest)',
      flexShrink: 0,
      height: 60,
      paddingBottom: 'env(safe-area-inset-bottom)',
    }}>
      {items.map((item) => {
        const active = isActive(item.path)
        return (
          <button
            key={item.path}
            onClick={() => navigate(item.path)}
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 4,
              border: 'none',
              background: 'transparent',
              cursor: 'pointer',
              padding: '8px 4px',
              color: active ? 'var(--primary)' : 'var(--on-surface-variant)',
              transition: 'color 0.14s',
            }}
          >
            <Icon
              name={item.icon}
              size={22}
              color={active ? 'var(--primary)' : 'var(--on-surface-variant)'}
              stroke={active ? 2 : 1.6}
            />
            <span style={{
              fontSize: 10,
              fontWeight: active ? 700 : 500,
              letterSpacing: '0.01em',
              color: active ? 'var(--primary)' : 'var(--on-surface-variant)',
            }}>
              {item.label}
            </span>
          </button>
        )
      })}
    </div>
  )
}
