import type { ReactNode } from 'react'
import { StatusBar } from './StatusBar'

interface iPadFrameProps {
  children: ReactNode
  width?: number
  height?: number
  bg?: string
}

export function iPadFrame({ children, width = 820, height = 1180, bg = 'var(--surface)' }: iPadFrameProps) {
  return (
    <div style={{
      width, height, background: bg, position: 'relative', overflow: 'hidden',
      fontFamily: 'var(--font-body)', color: 'var(--on-surface)',
    }}>
      <StatusBar device="ipad" />
      <div style={{ position: 'absolute', inset: '32px 0 0 0' }}>{children}</div>
    </div>
  )
}
