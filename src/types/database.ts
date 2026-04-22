export type Json = string | number | boolean | null | { [key: string]: Json } | Json[]

export interface Database {
  public: {
    Tables: {
      hospitals: {
        Row: {
          id: string
          name: string
          sub: string | null
          color: string | null
          img: string | null
          created_at: string
          updated_at: string
        }
        Insert: Omit<Database['public']['Tables']['hospitals']['Row'], 'created_at' | 'updated_at'>
        Update: Partial<Database['public']['Tables']['hospitals']['Insert']>
      }
      departments: {
        Row: {
          id: string
          code: string
          name: string
          accent: string | null
          icon: string | null
          hospital_id: string | null
          created_at: string
          updated_at: string
        }
        Insert: Omit<Database['public']['Tables']['departments']['Row'], 'created_at' | 'updated_at'>
        Update: Partial<Database['public']['Tables']['departments']['Insert']>
      }
      drugs: {
        Row: {
          id: string
          generic: string
          trade: string | null
          class: string
          indication: string | null
          dept_id: string | null
          strength: string | null
          color: string | null
          status: string
          guideline: string | null
          tags: string[] | null
          half_life: string | null
          excretion: string | null
          onset: string | null
          key_fact: string | null
          img: string | null
          created_at: string
          updated_at: string
          created_by: string | null
        }
        Insert: Omit<Database['public']['Tables']['drugs']['Row'], 'created_at' | 'updated_at'>
        Update: Partial<Database['public']['Tables']['drugs']['Insert']>
      }
      guidelines: {
        Row: {
          id: string
          title: string
          org: string | null
          year: number | null
          depts: string[] | null
          created_at: string
          updated_at: string
        }
        Insert: Omit<Database['public']['Tables']['guidelines']['Row'], 'created_at' | 'updated_at'>
        Update: Partial<Database['public']['Tables']['guidelines']['Insert']>
      }
      drug_guidelines: {
        Row: { drug_id: string; guideline_id: string }
        Insert: { drug_id: string; guideline_id: string }
        Update: { drug_id?: string; guideline_id?: string }
      }
      ksm_notes: {
        Row: {
          id: string
          drug_id: string
          pitch: string | null
          competitors: Json | null
          objections: Json | null
          updated_by: string | null
          updated_at: string
        }
        Insert: Omit<Database['public']['Tables']['ksm_notes']['Row'], 'id' | 'updated_at'>
        Update: Partial<Database['public']['Tables']['ksm_notes']['Insert']>
      }
      profiles: {
        Row: {
          id: string
          name: string | null
          company: string | null
          role: string
          created_at: string
        }
        Insert: Omit<Database['public']['Tables']['profiles']['Row'], 'created_at'>
        Update: Partial<Database['public']['Tables']['profiles']['Insert']>
      }
    }
  }
}
