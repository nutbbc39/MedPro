import type { ReactNode } from 'react'
import { StatusBar } from './StatusBar'

interface PhoneFrameProps {
  children: ReactNode
  width?: number
  height?: number
  bg?: string
}

export function PhoneFrame({ children, width = 390, height = 844, bg = 'var(--surface)' }: PhoneFrameProps) {
  return (
    <div style={{
      width, height, background: bg, position: 'relative', overflow: 'hidden',
      fontFamily: 'var(--font-body)', color: 'var(--on-surface)',
    }}>
      <StatusBar device="phone" />
      <div style={{ position: 'absolute', inset: '44px 0 0 0' }}>{children}</div>
    </div>
  )
}
