import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import TrendChart from '@/components/TrendChart'
import StatusBadge from '@/components/StatusBadge'
import {
  achievementAt,
  categoryScore,
  categoryScoreSeries,
  childrenOf,
  fmtNum,
  fmtPct,
  statusOf,
  toTrendPoints,
  parseMonthIndex,
  topLevelKpis,
  MONTH_FULL,
  type Kategori,
} from '@/lib/kpi'
import { CATEGORY_ICON, iconForKpi } from '@/lib/icons'
import { STATUS_STYLE } from '@/lib/status-style'
import { KPIS, CATEGORIES, CURRENT_MONTH_INDEX } from '@/data/kpi'

function isKategori(v: string): v is Kategori {
  return CATEGORIES.some((c) => c.nama === v)
}

export default function KategoriPage({
  params,
  searchParams,
}: {
  params: { nama: string }
  searchParams: { m?: string }
}) {
  const nama = decodeURIComponent(params.nama)
  if (!isKategori(nama)) notFound()

  const monthIndex = parseMonthIndex(searchParams.m, CURRENT_MONTH_INDEX)
  const periode = `${MONTH_FULL[monthIndex]} 2025`
  const bobot = CATEGORIES.find((c) => c.nama === nama)!.bobot

  const score = categoryScore(KPIS, nama, monthIndex)
  const status = statusOf(score)
  const s = STATUS_STYLE[status]
  const Icon = CATEGORY_ICON[nama]
  const trend = toTrendPoints(categoryScoreSeries(KPIS, nama))
  const kpis = topLevelKpis(KPIS, nama)

  return (
    <main className="mx-auto max-w-4xl px-4 py-6 sm:px-6 lg:py-8">
      <Link
        href={`/?m=${monthIndex}`}
        className="mb-5 inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 transition hover:text-slate-800"
      >
        <ArrowLeft className="h-4 w-4" />
        Kembali ke overview
      </Link>

      {/* Header kategori */}
      <div className="flex flex-wrap items-center gap-4">
        <span className="flex h-14 w-14 flex-none items-center justify-center rounded-xl bg-brand text-brand-fg">
          <Icon className="h-7 w-7" strokeWidth={2} />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
            Kategori · bobot {(bobot * 100).toFixed(0)}% · Periode {periode}
          </p>
          <h1 className="text-2xl font-bold text-slate-800">{nama}</h1>
        </div>
        <div className="flex flex-col items-end gap-1">
          <span className={`tabular text-3xl font-bold ${s.text}`}>
            {fmtPct(score)}
          </span>
          <StatusBadge status={status} />
        </div>
      </div>

      {/* Tren skor kategori */}
      <div className="mt-6 rounded-xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
        <div className="mb-2 flex items-baseline justify-between">
          <h2 className="text-sm font-semibold text-slate-800">
            Tren Skor Kategori 12 Bulan
          </h2>
          <span className="text-xs text-slate-400">
            rollup berbobot · {MONTH_FULL[CURRENT_MONTH_INDEX]} asli
          </span>
        </div>
        <TrendChart data={trend} />
      </div>

      {/* Daftar KPI dalam kategori */}
      <div className="mt-6 rounded-xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
        <h2 className="mb-3 text-sm font-semibold text-slate-800">
          KPI dalam kategori ({kpis.length})
        </h2>
        <div className="divide-y divide-slate-100">
          {kpis.map((k) => {
            const kAch = achievementAt(k, monthIndex)
            const kStatus = statusOf(kAch)
            const ks = STATUS_STYLE[kStatus]
            const KIcon = iconForKpi(k.nama)
            const nChild = childrenOf(KPIS, k.id).length
            return (
              <Link
                key={k.id}
                href={`/kpi/${encodeURIComponent(k.id)}?m=${monthIndex}`}
                className="flex items-center gap-3 py-3 transition hover:bg-slate-50"
              >
                <span
                  className={`flex h-9 w-9 flex-none items-center justify-center rounded-md ${ks.bg} ${ks.text}`}
                >
                  <KIcon className="h-5 w-5" strokeWidth={2} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-medium text-slate-700">
                    {k.nama}
                  </span>
                  <span className="text-xs text-slate-400">
                    {k.uom}
                    {nChild > 0 ? ` · ${nChild} rincian` : ''}
                  </span>
                </span>
                <span className="tabular flex items-center gap-4 text-sm">
                  <span className="hidden text-slate-400 sm:inline">
                    {fmtNum(k.monthly[monthIndex].actual)} /{' '}
                    {fmtNum(k.monthly[monthIndex].target)}
                  </span>
                  <span className={`w-16 text-right font-semibold ${ks.text}`}>
                    {fmtPct(kAch)}
                  </span>
                </span>
              </Link>
            )
          })}
        </div>
      </div>
    </main>
  )
}
