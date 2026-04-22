import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Icon } from '../components/Icon'
import { useAuth } from '../hooks/useAuth'

function Field({ label, value, onChange, type = 'text' }: {
  label: string
  value: string
  onChange: (v: string) => void
  type?: string
}) {
  const [focused, setFocused] = useState(false)
  return (
    <div style={{ marginBottom: 18 }}>
      <div className="t-label-sm" style={{ color: 'var(--on-surface-variant)', marginBottom: 8 }}>{label}</div>
      <div style={{
        background: focused ? 'var(--surface-container-lowest)' : 'var(--surface-container-high)',
        borderRadius: 'var(--r-md)', padding: '12px 14px',
        borderBottom: focused ? '2px solid var(--primary)' : '2px solid transparent',
        transition: 'all 0.18s',
      }}>
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          style={{
            background: 'transparent', border: 'none', outline: 'none', width: '100%',
            fontSize: 15, fontFamily: 'inherit', color: 'var(--on-surface)',
          }}
        />
      </div>
    </div>
  )
}

export function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { signIn } = useAuth()
  const navigate = useNavigate()

  const handleSignIn = async () => {
    if (!email || !password) {
      setError('กรุณากรอก Email และ Password')
      return
    }
    setLoading(true)
    setError('')
    const { error: err } = await signIn(email, password)
    setLoading(false)
    if (err) {
      setError('Email หรือ Password ไม่ถูกต้อง')
    } else {
      navigate('/dashboard')
    }
  }

  return (
    <div style={{ width: '100%', height: '100%', display: 'grid', gridTemplateColumns: '1fr 1fr', background: 'var(--surface)' }}>
      {/* Left — brand */}
      <div className="mg-gradient" style={{ position: 'relative', padding: '64px 56px', color: '#fff', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', overflow: 'hidden' }}>
        <svg viewBox="0 0 400 400" style={{ position: 'absolute', right: -60, top: -40, width: 460, opacity: 0.09 }}>
          <circle cx="200" cy="200" r="180" fill="none" stroke="#fff" strokeWidth="1" />
          <circle cx="200" cy="200" r="140" fill="none" stroke="#fff" strokeWidth="1" />
          <circle cx="200" cy="200" r="100" fill="none" stroke="#fff" strokeWidth="1" />
          <circle cx="200" cy="200" r="60" fill="none" stroke="#fff" strokeWidth="1" />
          <path d="M20 200 L380 200 M200 20 L200 380" stroke="#fff" strokeWidth="0.5" />
        </svg>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 40 }}>
            <div style={{ width: 32, height: 32, borderRadius: 6, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg width="18" height="18" viewBox="0 0 18 18"><path d="M9 2v14M2 9h14" stroke="var(--primary)" strokeWidth="2.4" strokeLinecap="round" /></svg>
            </div>
            <span style={{ fontSize: 17, fontWeight: 600, letterSpacing: '-0.01em' }}>MedGuide Pro</span>
          </div>
          <div className="t-label-md" style={{ opacity: 0.7, marginBottom: 24 }}>Cardiovascular Reference</div>
          <div className="t-display-md" style={{ marginBottom: 20, maxWidth: 440 }}>
            The clinical companion for the modern medical representative.
          </div>
          <div className="t-body-lg" style={{ opacity: 0.82, maxWidth: 420 }}>
            Department-indexed. Guideline-anchored. Built for the moment before, during, and after every physician call.
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'end', justifyContent: 'space-between', fontSize: 12, opacity: 0.6, letterSpacing: '0.06em', textTransform: 'uppercase' }}>
          <span>A Scientific Partner</span>
          <span>APR · 2026</span>
        </div>
      </div>

      {/* Right — form */}
      <div style={{ padding: '96px 72px 64px', display: 'flex', flexDirection: 'column', justifyContent: 'center', background: 'var(--surface)' }}>
        <div style={{ maxWidth: 380 }}>
          <div className="t-label-md" style={{ color: 'var(--primary)', marginBottom: 16 }}>Sign in · Medical Representative</div>
          <div className="t-headline-lg" style={{ marginBottom: 36 }}>Welcome back.</div>

          <Field label="Corporate email" value={email} onChange={setEmail} />
          <Field label="Password" value={password} onChange={setPassword} type="password" />

          {error && (
            <div style={{ color: 'var(--error)', fontSize: 13, marginBottom: 12, display: 'flex', alignItems: 'center', gap: 6 }}>
              <Icon name="warning" size={14} color="var(--error)" />
              {error}
            </div>
          )}

          <button
            onClick={handleSignIn}
            disabled={loading}
            className="mg-gradient"
            style={{
              width: '100%', border: 'none', color: '#fff', padding: '14px 20px', borderRadius: 'var(--r-md)',
              fontSize: 15, fontWeight: 600, cursor: loading ? 'not-allowed' : 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
              boxShadow: 'var(--shadow-glow)', opacity: loading ? 0.7 : 1,
            }}
          >
            {loading ? 'กำลังเข้าสู่ระบบ...' : <>เข้าสู่ระบบ <Icon name="arrow-right" size={17} stroke={2} /></>}
          </button>

          <div style={{ marginTop: 40, paddingTop: 28, display: 'flex', alignItems: 'center', gap: 14, color: 'var(--on-surface-variant)' }}>
            <Icon name="shield" size={18} color="var(--tertiary)" />
            <div className="t-body-sm" style={{ color: 'var(--on-surface-variant)' }}>
              Content licensed for healthcare professional use only. Data references ESC, ACC/AHA, ESH & KDIGO.
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
