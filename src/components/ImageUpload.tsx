import { useRef, useState } from 'react'
import { supabase } from '../lib/supabase'
import { Icon } from './Icon'

interface Props {
  value: string
  onChange: (url: string) => void
  bucket?: string
  folder?: string
  label?: string
}

export function ImageUpload({ value, onChange, bucket = 'medpro', folder = 'uploads', label = 'Image' }: Props) {
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState('')
  const fileRef = useRef<HTMLInputElement>(null)

  const inputStyle = {
    flex: 1, background: 'var(--surface-container-high)', border: 'none', outline: 'none',
    borderRadius: 'var(--r-md)', padding: '10px 12px', fontSize: 13, fontFamily: 'inherit',
    color: 'var(--on-surface)',
  }
  const labelStyle: React.CSSProperties = {
    fontSize: 12, fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase',
    color: 'var(--on-surface-variant)', display: 'block', marginBottom: 6,
  }

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    if (file.size > 5 * 1024 * 1024) {
      setError('ไฟล์ต้องไม่เกิน 5 MB')
      return
    }
    setUploading(true)
    setError('')
    try {
      const ext = file.name.split('.').pop() || 'jpg'
      const path = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`
      const { error: uploadError } = await supabase.storage
        .from(bucket)
        .upload(path, file, { upsert: true })
      if (uploadError) throw uploadError
      const { data } = supabase.storage.from(bucket).getPublicUrl(path)
      onChange(data.publicUrl)
    } catch (err: any) {
      setError(err.message || 'อัพโหลดไม่สำเร็จ')
    } finally {
      setUploading(false)
      if (fileRef.current) fileRef.current.value = ''
    }
  }

  return (
    <div>
      <label style={labelStyle}>{label}</label>

      {/* Preview */}
      {value && (
        <div style={{
          marginBottom: 10, borderRadius: 10, overflow: 'hidden',
          height: 130, background: 'var(--surface-container)',
          position: 'relative', flexShrink: 0,
        }}>
          <img
            src={value}
            alt=""
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            onError={e => { (e.currentTarget as HTMLImageElement).style.display = 'none' }}
          />
          <button
            type="button"
            onClick={() => onChange('')}
            style={{
              position: 'absolute', top: 6, right: 6,
              background: 'rgba(0,0,0,0.55)', border: 'none',
              borderRadius: '50%', width: 26, height: 26,
              cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}
          >
            <Icon name="x" size={13} color="#fff" stroke={2.2} />
          </button>
        </div>
      )}

      {/* Upload row */}
      <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
        <input ref={fileRef} type="file" accept="image/*" onChange={handleFile} style={{ display: 'none' }} />
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          disabled={uploading}
          style={{
            background: uploading ? 'var(--surface-container-high)' : 'var(--primary)',
            color: uploading ? 'var(--on-surface-variant)' : '#fff',
            border: 'none', borderRadius: 'var(--r-md)', padding: '9px 14px',
            fontFamily: 'inherit', fontSize: 12, fontWeight: 600, flexShrink: 0,
            cursor: uploading ? 'not-allowed' : 'pointer',
            display: 'flex', alignItems: 'center', gap: 7,
            transition: 'background 0.15s, opacity 0.15s',
            opacity: uploading ? 0.7 : 1,
          }}
        >
          <Icon name={uploading ? 'refresh' : 'upload'} size={13} color={uploading ? 'var(--on-surface-variant)' : '#fff'} />
          {uploading ? 'กำลังอัพโหลด…' : 'อัพโหลดรูป'}
        </button>

        <input
          value={value}
          onChange={e => onChange(e.target.value)}
          placeholder="หรือวาง URL รูปภาพ"
          style={inputStyle}
        />
      </div>

      {error && (
        <div style={{ fontSize: 11, color: 'var(--error)', marginTop: 6, display: 'flex', alignItems: 'center', gap: 4 }}>
          <Icon name="warning" size={12} color="var(--error)" />
          {error}
        </div>
      )}
    </div>
  )
}
