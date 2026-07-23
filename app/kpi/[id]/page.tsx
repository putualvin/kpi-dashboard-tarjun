import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ChevronRight } from 'lucide-react'
import TrendChart from '@/components/TrendChart'
import StatusBadge from '@/components/StatusBadge'
import {
  achievementAt,
  achievementSeries,
  childrenOf,
  fmtNum,
  fmtPct,
  statusOf,
  toTrendPoints,
  parseMonthIndex,
  MONTH_FULL,
} from '@/lib/kpi'
import { iconForKpi } from '@/lib/icons'
import { STATUS_STYLE } from '@/lib/status-style'
import { KPIS, getKpiById, CURRENT_MONTH_INDEX } from '@/data/kpi'

export default function KpiDetailPage({
  params,
  searchParams,
}: {
  params: { id: string }
  searchParams: { m?: string }
}) {
  const id = decodeURIComponent(params.id)
  const kpi = getKpiById(id)
  if (!kpi) notFound()

  const monthIndex = parseMonthIndex(searchParams.m, CURRENT_MONTH_INDEX)
  const periode = `${MONTH_FULL[monthIndex]} 2025`
  const month = kpi.monthly[monthIndex]
  const ach = achievementAt(kpi, monthIndex)
  const status = statusOf(ach)
  const s = STATUS_STYLE[status]
  const Icon = iconForKpi(kpi.nama)
  const trend = toTrendPoints(achievementSeries(kpi))
  const kids = childrenOf(KPIS, kpi.id)

  const cards = [
    { label: 'Target', value: fmtNum(month.target) },
    { label: 'Actual', value: fmtNum(month.actual) },
    { label: 'Achievement', value: fmtPct(ach), highlight: true },
    { label: 'UoM', value: kpi.uom },
  ]

  return (
    <main className="mx-auto max-w-4xl px-4 py-6 sm:px-6 lg:py-8">
      <Link
        href={`/?m=${monthIndex}`}
        className="mb-5 inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 transition hover:text-slate-800"
      >
        <ArrowLeft className="h-4 w-4" />
        Kembali ke overview
      </Link>

      {/* Header KPI */}
      <div className="flex flex-wrap items-center gap-4">
        <span
          className={`flex h-14 w-14 flex-none items-center justify-center rounded-xl ${s.bg} ${s.text}`}
        >
          <Icon className="h-7 w-7" strokeWidth={2} />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
            {kpi.kategori}
            {kpi.arah === 'lower' ? ' · target: makin kecil makin baik' : ''}
          </p>
          <h1 className="text-2xl font-bold text-slate-800">{kpi.nama}</h1>
        </div>
        <StatusBadge status={status} />
      </div>

      {/* Kartu Target/Actual/Achievement/UoM */}
      <div className="mt-4 flex items-center gap-2 text-xs text-slate-500">
        <span className="rounded-full bg-slate-100 px-2.5 py-1 font-medium">
          Periode {periode}
          {monthIndex !== CURRENT_MONTH_INDEX && (
            <span className="ml-1 text-amber-600">· dummy</span>
          )}
        </span>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {cards.map((c) => (
          <div
            key={c.label}
            className={`rounded-xl bg-white p-4 shadow-sm ring-1 ring-slate-200 ${
              c.highlight ? 'ring-2 ' + s.ring : ''
            }`}
          >
            <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
              {c.label}
            </p>
            <p
              className={`tabular mt-1 text-xl font-bold ${
                c.highlight ? s.text : 'text-slate-800'
              }`}
            >
              {c.value}
            </p>
          </div>
        ))}
      </div>

      {/* Sub-KPI / level pabrik (jika ada) — kartu drilldown, di atas grafik */}
      {kids.length > 0 && (
        <section className="mt-6">
          <h2 className="mb-3 text-sm font-semibold text-slate-800">
            Rincian ({kids.length})
          </h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {kids.map((c) => {
              const cAch = achievementAt(c, monthIndex)
              const cs = STATUS_STYLE[statusOf(cAch)]
              const CIcon = iconForKpi(c.nama)
              const nGrand = childrenOf(KPIS, c.id).length
              return (
                <Link
                  key={c.id}
                  href={`/kpi/${encodeURIComponent(c.id)}?m=${monthIndex}`}
                  className="group relative flex flex-col gap-3 overflow-hidden rounded-xl bg-white p-4 shadow-sm ring-1 ring-slate-200 transition hover:shadow-md hover:ring-slate-300"
                >
                  <span className={`absolute inset-y-0 left-0 w-1 ${cs.accent}`} />
                  <div className="flex items-start justify-between">
                    <span
                      className={`flex h-9 w-9 items-center justify-center rounded-md ${cs.bg} ${cs.text}`}
                    >
                      <CIcon className="h-5 w-5" strokeWidth={2} />
                    </span>
                    <ChevronRight className="h-4 w-4 text-slate-300 transition group-hover:text-slate-500" />
                  </div>
                  <div>
                    <p className="truncate text-sm font-medium text-slate-700">
                      {c.nama}
                    </p>
                    <p className={`tabular text-2xl font-bold ${cs.text}`}>
                      {fmtPct(cAch)}
                    </p>
                  </div>
                  <div className="flex items-center justify-between gap-2 border-t border-slate-100 pt-2 text-xs text-slate-400">
                    <span className="tabular truncate">
                      {fmtNum(c.monthly[monthIndex].actual)} /{' '}
                      {fmtNum(c.monthly[monthIndex].target)}
                    </span>
                    {nGrand > 0 && (
                      <span className="flex-none">{nGrand} rincian</span>
                    )}
                  </div>
                </Link>
              )
            })}
          </div>
        </section>
      )}

      {/* Grafik tren */}
      <div className="mt-6 rounded-xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
        <div className="mb-2 flex items-baseline justify-between">
          <h2 className="text-sm font-semibold text-slate-800">
            Tren Achievement 12 Bulan
          </h2>
          <span className="text-xs text-slate-400">
            {MONTH_FULL[CURRENT_MONTH_INDEX]} asli · sisanya dummy
          </span>
        </div>
        <TrendChart data={trend} />
      </div>
    </main>
  )
}
