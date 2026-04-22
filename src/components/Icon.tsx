import type { SVGProps } from 'react'

interface IconProps extends Omit<SVGProps<SVGSVGElement>, 'stroke'> {
  name: string
  size?: number
  color?: string
  stroke?: number
}

export function Icon({ name, size = 20, color = 'currentColor', stroke = 1.6, ...rest }: IconProps) {
  const s = size
  const common: SVGProps<SVGSVGElement> = {
    width: s, height: s, viewBox: '0 0 24 24', fill: 'none',
    stroke: color, strokeWidth: stroke,
    strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const,
    ...rest,
  }
  switch (name) {
    case 'heart':
      return <svg {...common}><path d="M12 20s-7-4.5-9-9.5C1.5 6.5 4 3.5 7.5 3.5c2 0 3.5 1 4.5 2.5 1-1.5 2.5-2.5 4.5-2.5 3.5 0 6 3 5.5 7-2 5-9 9.5-9 9.5z"/></svg>
    case 'stethoscope':
      return <svg {...common}><path d="M6 3v6a4 4 0 0 0 8 0V3"/><path d="M10 13v3a5 5 0 0 0 10 0v-2"/><circle cx="20" cy="12" r="2"/></svg>
    case 'pulse':
      return <svg {...common}><path d="M3 12h3l2-6 4 12 2-6 2 3h5"/></svg>
    case 'scalpel':
      return <svg {...common}><path d="M14 4l6 6-9 9H6l-2-2v-5z"/><path d="M11 11l4 4"/></svg>
    case 'cells':
      return <svg {...common}><circle cx="8" cy="8" r="3"/><circle cx="16" cy="8" r="3"/><circle cx="12" cy="16" r="3"/></svg>
    case 'gland':
      return <svg {...common}><path d="M12 3a5 5 0 0 0-5 5v2a5 5 0 0 1-2 4 3 3 0 0 0 2 5h10a3 3 0 0 0 2-5 5 5 0 0 1-2-4V8a5 5 0 0 0-5-5z"/></svg>
    case 'brain':
      return <svg {...common}><path d="M8 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 3 3V4z"/><path d="M16 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-3 3V4z"/></svg>
    case 'ob':
      return <svg {...common}><circle cx="12" cy="8" r="4"/><path d="M12 12v10"/><path d="M8 18h8"/></svg>
    case 'search':
      return <svg {...common}><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
    case 'chevron-right':
      return <svg {...common}><path d="m9 6 6 6-6 6"/></svg>
    case 'chevron-left':
      return <svg {...common}><path d="m15 6-6 6 6 6"/></svg>
    case 'chevron-down':
      return <svg {...common}><path d="m6 9 6 6 6-6"/></svg>
    case 'arrow-right':
      return <svg {...common}><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
    case 'bell':
      return <svg {...common}><path d="M6 8a6 6 0 0 1 12 0c0 5 2 6 2 6H4s2-1 2-6"/><path d="M10 20a2 2 0 0 0 4 0"/></svg>
    case 'user':
      return <svg {...common}><circle cx="12" cy="8" r="4"/><path d="M4 20a8 8 0 0 1 16 0"/></svg>
    case 'filter':
      return <svg {...common}><path d="M3 5h18l-7 9v6l-4-2v-4z"/></svg>
    case 'share':
      return <svg {...common}><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="m8 11 8-4"/><path d="m8 13 8 4"/></svg>
    case 'download':
      return <svg {...common}><path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M4 20h16"/></svg>
    case 'bookmark':
      return <svg {...common}><path d="M6 3h12v18l-6-4-6 4z"/></svg>
    case 'bookmark-fill':
      return <svg {...common} fill={color}><path d="M6 3h12v18l-6-4-6 4z" stroke={color}/></svg>
    case 'copy':
      return <svg {...common}><rect x="8" y="8" width="12" height="12" rx="1.5"/><path d="M4 16V5a1 1 0 0 1 1-1h11"/></svg>
    case 'calc':
      return <svg {...common}><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 7h8"/><circle cx="8" cy="13" r=".5"/><circle cx="12" cy="13" r=".5"/><circle cx="16" cy="13" r=".5"/><circle cx="8" cy="17" r=".5"/><circle cx="12" cy="17" r=".5"/><circle cx="16" cy="17" r=".5"/></svg>
    case 'kidney':
      return <svg {...common}><path d="M8 4c-3 0-5 3-5 8s2 8 5 8 4-2 5-4c1 2 2 4 5 4s5-3 5-8-2-8-5-8-4 2-5 4c-1-2-2-4-5-4z"/></svg>
    case 'liver':
      return <svg {...common}><path d="M3 10c0-3 2-5 5-5h10c2 0 3 1 3 3v4c0 4-3 7-7 7H9c-3 0-6-2-6-5z"/><path d="M10 10v4"/></svg>
    case 'warning':
      return <svg {...common}><path d="M12 3 2 20h20z"/><path d="M12 10v5"/><circle cx="12" cy="18" r=".5" fill={color}/></svg>
    case 'check':
      return <svg {...common}><path d="m5 12 5 5 10-10"/></svg>
    case 'check-circle':
      return <svg {...common}><circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/></svg>
    case 'x':
      return <svg {...common}><path d="m6 6 12 12"/><path d="m6 18 12-12"/></svg>
    case 'plus':
      return <svg {...common}><path d="M12 5v14"/><path d="M5 12h14"/></svg>
    case 'shield':
      return <svg {...common}><path d="M12 3 4 6v6c0 4.5 3.5 8 8 9 4.5-1 8-4.5 8-9V6z"/></svg>
    case 'lock':
      return <svg {...common}><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>
    case 'sparkle':
      return <svg {...common}><path d="M12 3v6M12 15v6M3 12h6M15 12h6M5.5 5.5l4 4M14.5 14.5l4 4M5.5 18.5l4-4M14.5 9.5l4-4"/></svg>
    case 'offline':
      return <svg {...common}><path d="M3 3l18 18"/><path d="M8 14a5 5 0 0 1 7-1"/><path d="M4 11a10 10 0 0 1 6-2.8"/><path d="M14 5a10 10 0 0 1 6 3"/><circle cx="12" cy="18" r=".5" fill={color}/></svg>
    case 'clock':
      return <svg {...common}><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>
    case 'book':
      return <svg {...common}><path d="M5 4a2 2 0 0 1 2-2h12v18H7a2 2 0 0 0-2 2z"/><path d="M5 20V4"/></svg>
    case 'grid':
      return <svg {...common}><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>
    case 'list':
      return <svg {...common}><path d="M8 6h13M8 12h13M8 18h13"/><circle cx="4" cy="6" r=".8" fill={color}/><circle cx="4" cy="12" r=".8" fill={color}/><circle cx="4" cy="18" r=".8" fill={color}/></svg>
    case 'menu':
      return <svg {...common}><path d="M4 6h16M4 12h16M4 18h16"/></svg>
    case 'home':
      return <svg {...common}><path d="M4 11 12 4l8 7"/><path d="M6 10v10h12V10"/></svg>
    case 'settings':
      return <svg {...common}><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>
    case 'star':
      return <svg {...common}><path d="m12 3 2.9 6 6.6 1-4.8 4.6 1.1 6.6L12 18l-5.8 3.2 1.1-6.6L2.5 10l6.6-1z"/></svg>
    case 'wifi':
      return <svg {...common}><path d="M2 8.8a16 16 0 0 1 20 0"/><path d="M5 12.6a11 11 0 0 1 14 0"/><path d="M8.5 16a6 6 0 0 1 7 0"/><circle cx="12" cy="19" r=".5" fill={color}/></svg>
    case 'battery':
      return <svg {...common}><rect x="2" y="8" width="18" height="9" rx="2"/><path d="M22 11v3"/><rect x="4" y="10" width="13" height="5" fill={color} stroke="none"/></svg>
    case 'sun':
      return <svg {...common}><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>
    case 'moon':
      return <svg {...common}><path d="M20 14A8 8 0 0 1 10 4a8 8 0 1 0 10 10z"/></svg>
    case 'refresh':
      return <svg {...common}><path d="M3 12a9 9 0 0 1 15-6.7L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-15 6.7L3 16"/><path d="M3 21v-5h5"/></svg>
    case 'edit':
      return <svg {...common}><path d="M4 20h4l10-10-4-4L4 16z"/><path d="m14 6 4 4"/></svg>
    case 'trash':
      return <svg {...common}><path d="M4 7h16"/><path d="M9 7V4h6v3"/><path d="M6 7v13a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V7"/><path d="M10 11v7M14 11v7"/></svg>
    case 'image':
      return <svg {...common}><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m4 20 6-6 4 4 3-3 7 7"/></svg>
    case 'upload':
      return <svg {...common}><path d="M12 3v12"/><path d="m7 8 5-5 5 5"/><path d="M4 20h16"/></svg>
    case 'log-out':
      return <svg {...common}><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/></svg>
    case 'building':
      return <svg {...common}><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 3v18"/><path d="M3 9h6"/><path d="M3 15h6"/><path d="M15 9h3"/><path d="M15 15h3"/></svg>
    default:
      return <svg {...common}><circle cx="12" cy="12" r="8"/></svg>
  }
}
