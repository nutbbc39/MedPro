import { useQuery } from '@tanstack/react-query'

export interface FdaRecall {
  id: string
  productName: string
  reason: string
  firm: string
  date: Date
  classification: 'Class I' | 'Class II' | 'Class III' | string
  status: string
}

function parseDate(raw: string): Date {
  // openFDA format: YYYYMMDD
  if (!raw || raw.length < 8) return new Date()
  return new Date(`${raw.slice(0, 4)}-${raw.slice(4, 6)}-${raw.slice(6, 8)}`)
}

async function fetchFdaRecalls(): Promise<FdaRecall[]> {
  const res = await fetch(
    'https://api.fda.gov/drug/enforcement.json?limit=6&sort=report_date:desc'
  )
  if (!res.ok) throw new Error(`FDA API ${res.status}`)
  const data = await res.json()
  return (data.results ?? []).map((r: any, i: number) => ({
    id: r.recall_number || String(i),
    productName: (r.product_description as string)?.split(',')[0]?.trim() || 'Unknown Product',
    reason: (r.reason_for_recall as string) || '',
    firm: (r.recalling_firm as string) || '',
    date: parseDate(r.report_date || r.recall_initiation_date || ''),
    classification: (r.classification as string) || '',
    status: (r.status as string) || '',
  }))
}

export function useFdaRecalls() {
  return useQuery<FdaRecall[]>({
    queryKey: ['fda-recalls'],
    queryFn: fetchFdaRecalls,
    staleTime: 1000 * 60 * 30,
    retry: 1,
  })
}
