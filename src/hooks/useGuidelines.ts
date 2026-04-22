import { useQuery } from '@tanstack/react-query'
import { supabase } from '../lib/supabase'
import type { Guideline } from '../types'

export function useGuidelines(deptId?: string) {
  return useQuery<Guideline[]>({
    queryKey: ['guidelines', deptId],
    queryFn: async () => {
      let q = supabase.from('guidelines').select('*').order('year', { ascending: false })
      if (deptId) q = q.contains('depts', [deptId])
      const { data, error } = await q
      if (error) throw error
      return data as Guideline[]
    },
  })
}
