export interface Hospital {
  id: string
  name: string
  sub: string
  color: string
  img: string
  created_at?: string
  updated_at?: string
}

export interface Department {
  id: string
  code: string
  name: string
  accent: string
  icon: string
  hospital_id?: string
  drug_count?: number
  created_at?: string
  updated_at?: string
}

export type DrugStatus = 'verified' | 'new' | 'draft'

export interface DosageRowData {
  indication: string
  startDose: string
  titration: string
  maxDose: string
}

export interface DrugBrand {
  name: string
  manufacturer: string
}

export interface Drug {
  id: string
  generic: string
  trade: string
  class: string
  indication: string
  dept_id: string
  strength: string
  color: string
  status: DrugStatus
  guideline: string
  tags: string[]
  half_life: string
  excretion: string
  onset: string
  key_fact: string
  img: string
  dept_ids?: string[]
  // Extended clinical fields
  mechanism?: string
  efficacy_stat?: string
  efficacy_label?: string
  dosage_rows?: DosageRowData[]
  adr_common?: string
  adr_serious?: string
  adr_monitoring?: string
  renal_notes?: string
  hepatic_notes?: string
  cardiac_notes?: string
  cost_generic?: string
  cost_brand?: string
  brands?: DrugBrand[]
  created_at?: string
  updated_at?: string
  created_by?: string
  department?: Department
}

export interface Guideline {
  id: string
  title: string
  org: string
  year: number
  depts: string[]
  created_at?: string
  updated_at?: string
}

export interface KsmNote {
  id: string
  drug_id: string
  pitch: string
  competitors: KsmCompetitor[]
  objections: KsmObjection[]
  updated_by?: string
  updated_at?: string
}

export interface KsmCompetitor {
  name: string
  brand: string
  frequency: string
  selectivity: string
  mortality: string
}

export interface KsmObjection {
  question: string
  answer: string
}

export type UserRole = 'medrep' | 'admin'

export interface Profile {
  id: string
  name: string
  company: string
  role: UserRole
  created_at?: string
}
