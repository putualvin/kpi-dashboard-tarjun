import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import {
  categoryScore,
  fmtPct,
  statusOf,
  topLevelKpis,
  type KPI,
  type Kategori,
} from '@/lib/kpi'
import { CATEGORY_ICON } from '@/lib/icons'
import { STATUS_STYLE } from '@/lib/status-style'
import KpiTile from './KpiTile'

/**
 * Satu baris kategori: header (icon + nama + skor rollup) di kiri, lalu KPI
 * level-1 sebagai tile berderet horizontal (wrap di layar sempit).
 */
export default function KategoriRow({
  kpis,
  kategori,
  monthIndex,
}: {
  kpis: KPI[]
  kategori: Kategori
  monthIndex: number
}) {
  const tiles = topLevelKpis(kpis, kategori)
  const score = categoryScore(kpis, kategori, monthIndex)
  const status = statusOf(score)
  const s = STATUS_STYLE[status]
  const Icon = CATEGORY_ICON[kategori]

  return (
    <section className="flex flex-col gap-3 border-t border-slate-200 py-4 first:border-t-0 lg:flex-row lg:items-stretch">
      {/* Header kategori (klik → halaman detail kategori) */}
      <Link
        href={`/kategori/${encodeURIComponent(kategori)}?m=${monthIndex}`}
        className="group flex w-full items-center gap-3 rounded-lg transition hover:bg-slate-50 lg:w-52 lg:flex-none lg:flex-col lg:items-start lg:justify-center lg:p-2"
      >
        <span className="flex h-10 w-10 flex-none items-center justify-center rounded-lg bg-brand text-brand-fg">
          <Icon className="h-5 w-5" strokeWidth={2} />
        </span>
        <div className="min-w-0 flex-1">
          <h2 className="flex items-center gap-1 truncate text-sm font-semibold text-slate-800">
            {kategori}
            <ChevronRight className="h-3.5 w-3.5 flex-none text-slate-300 transition group-hover:text-slate-500" />
          </h2>
          <p className={`tabular text-xl font-bold ${s.text}`}>
            {fmtPct(score)}
          </p>
        </div>
      </Link>

      {/* Tile KPI */}
      <div className="flex flex-1 flex-wrap gap-2.5 lg:pl-4">
        {tiles.map((k) => (
          <KpiTile key={k.id} kpi={k} monthIndex={monthIndex} />
        ))}
      </div>
    </section>
  )
}
