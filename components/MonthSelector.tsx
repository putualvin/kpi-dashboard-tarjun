'use client'

import { useRouter, usePathname, useSearchParams } from 'next/navigation'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { MONTH_FULL } from '@/lib/kpi'

/**
 * Pemilih bulan (0..11) via search param `?m=`. Mengubah URL sehingga halaman
 * (server component) me-render ulang untuk bulan terpilih. Menjaga param lain.
 */
export default function MonthSelector({ month }: { month: number }) {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  function goTo(m: number) {
    const clamped = Math.max(0, Math.min(11, m))
    const params = new URLSearchParams(searchParams.toString())
    params.set('m', String(clamped))
    router.push(`${pathname}?${params.toString()}`, { scroll: false })
  }

  return (
    <div
      className="inline-flex items-center gap-1 rounded-lg bg-white p-1 shadow-sm ring-1 ring-slate-200"
      data-print="hide"
    >
      <button
        type="button"
        onClick={() => goTo(month - 1)}
        disabled={month <= 0}
        aria-label="Bulan sebelumnya"
        className="flex h-8 w-8 items-center justify-center rounded-md text-slate-500 transition hover:bg-slate-100 disabled:opacity-30"
      >
        <ChevronLeft className="h-4 w-4" />
      </button>
      <label className="sr-only" htmlFor="month-select">
        Pilih bulan
      </label>
      <select
        id="month-select"
        value={month}
        onChange={(e) => goTo(Number(e.target.value))}
        className="tabular cursor-pointer rounded-md bg-transparent px-2 py-1 text-sm font-semibold text-slate-700 outline-none"
      >
        {MONTH_FULL.map((label, i) => (
          <option key={label} value={i}>
            {label} 2025
          </option>
        ))}
      </select>
      <button
        type="button"
        onClick={() => goTo(month + 1)}
        disabled={month >= 11}
        aria-label="Bulan berikutnya"
        className="flex h-8 w-8 items-center justify-center rounded-md text-slate-500 transition hover:bg-slate-100 disabled:opacity-30"
      >
        <ChevronRight className="h-4 w-4" />
      </button>
    </div>
  )
}
