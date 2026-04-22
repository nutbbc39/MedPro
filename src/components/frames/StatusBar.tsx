import { Icon } from '../Icon'

interface StatusBarProps {
  device?: 'ipad' | 'phone'
}

export function StatusBar({ device = 'ipad' }: StatusBarProps) {
  const h = device === 'phone' ? 44 : 32
  const px = device === 'phone' ? 22 : 24
  return (
    <div style={{
      position: 'absolute', top: 0, left: 0, right: 0, height: h,
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: `0 ${px}px`, color: 'var(--on-surface)', zIndex: 50,
      fontSize: device === 'phone' ? 15 : 14, fontWeight: 600,
    }}>
      <span className="t-num">9:41</span>
      {device === 'phone' && (
        <div style={{
          position: 'absolute', left: '50%', top: 11, transform: 'translateX(-50%)',
          width: 120, height: 30, background: '#000', borderRadius: 18,
        }} />
      )}
      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        <Icon name="wifi" size={15} />
        <Icon name="battery" size={22} />
      </div>
    </div>
  )
}
