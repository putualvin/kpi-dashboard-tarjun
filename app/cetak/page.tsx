import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import BrandMark from '@/components/BrandMark'
import PrintButton from '@/components/PrintButton'
import {
  achievementAt,
  categoryScore,
  fmtPct,
  statusOf,
  statusCounts,
  unitScore,
  topLevelKpis,
  parseMonthIndex,
  STATUS_LABEL,
  MONTH_FULL,
  type Status,
} from '@/lib/kpi'
import { STATUS_STYLE } from '@/lib/status-style'
import { KPIS, CATEGORIES, CURRENT_MONTH_INDEX } from '@/data/kpi'

export default function CetakPage({
  searchParams,
}: {
  searchParams: { m?: string }
}) {
  const monthIndex = parseMonthIndex(searchParams.m, CURRENT_MONTH_INDEX)
  const periode = `${MONTH_FULL[monthIndex]} 2025`
  const uScore = unitScore(KPIS, CATEGORIES, monthIndex)
  const uStatus = statusOf(uScore)
  const us = STATUS_STYLE[uStatus]
  const counts = statusCounts(KPIS, monthIndex)
  const countRows: { key: Status; n: number }[] = [
    { key: 'on-target', n: counts['on-target'] },
    { key: 'waspada', n: counts.waspada },
    { key: 'under', n: counts.under },
    { key: 'na', n: counts.na },
  ]

  return (
    <main className="mx-auto max-w-5xl px-4 py-6 sm:px-6 print:max-w-none print:px-0 print:py-0">
      {/* Toolbar (tidak ikut tercetak) */}
      <div
        className="mb-5 flex items-center justify-between"
        data-print="hide"
      >
        <Link
          href={`/?m=${monthIndex}`}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 transition hover:text-slate-800"
        >
          <ArrowLeft className="h-4 w-4" />
          Kembali ke overview
        </Link>
        <PrintButton />
      </div>

      {/* Kertas laporan */}
      <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-slate-200 print:rounded-none print:p-0 print:shadow-none print:ring-0">
        {/* Kop */}
        <header className="flex items-start justify-between border-b border-slate-200 pb-4">
          <div>
            <BrandMark />
            <h1 className="mt-3 text-xl font-bold text-slate-800">
              Laporan KPI — Unit Tarjun
            </h1>
            <p className="text-sm text-slate-500">Periode {periode}</p>
          </div>
          <div className="text-right">
            <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
              Skor Unit
            </p>
            <p className={`tabular text-4xl font-bold ${us.text}`}>
              {fmtPct(uScore)}
            </p>
            <p className="text-xs text-slate-400">
              {countRows
                .map((r) => `${counts[r.key]} ${STATUS_LABEL[r.key]}`)
                .join(' · ')}
            </p>
          </div>
        </header>

        {/* Grid kategori */}
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {CATEGORIES.map((c) => {
            const cScore = categoryScore(KPIS, c.nama, monthIndex)
            const cStatus = statusOf(cScore)
            const cs = STATUS_STYLE[cStatus]
            const kpis = topLevelKpis(KPIS, c.nama)
            return (
              <section
                key={c.nama}
                className="print-avoid-break rounded-lg ring-1 ring-slate-200"
              >
                <div
                  className={`flex items-center justify-between rounded-t-lg px-3 py-2 ${cs.bg}`}
                >
                  <span className="text-sm font-semibold text-slate-800">
                    {c.nama}
                    <span className="ml-1.5 text-xs font-normal text-slate-400">
                      bobot {(c.bobot * 100).toFixed(0)}%
                    </span>
                  </span>
                  <span className={`tabular text-base font-bold ${cs.text}`}>
                    {fmtPct(cScore)}
                  </span>
                </div>
                <ul className="divide-y divide-slate-100">
                  {kpis.map((k) => {
                    const kAch = achievementAt(k, monthIndex)
                    const ks = STATUS_STYLE[statusOf(kAch)]
                    return (
                      <li
                        key={k.id}
                        className="flex items-center justify-between gap-2 px-3 py-1.5 text-sm"
                      >
                        <span className="flex items-center gap-2 truncate text-slate-600">
                          <span
                            className={`h-1.5 w-1.5 flex-none rounded-full ${ks.dot}`}
                          />
                          <span className="truncate">{k.nama}</span>
                        </span>
                        <span
                          className={`tabular flex-none font-semibold ${ks.text}`}
                        >
                          {fmtPct(kAch)}
                        </span>
                      </li>
                    )
                  })}
                </ul>
              </section>
            )
          })}
        </div>

        {/* Catatan */}
        <p className="mt-4 border-t border-slate-200 pt-3 text-[10px] leading-relaxed text-slate-400">
          Mockup — hanya data {MONTH_FULL[CURRENT_MONTH_INDEX]} 2025 yang asli;
          bulan lain dummy. Bobot kategori/KPI masih asumsi dan perlu
          dikonfirmasi. Achievement dihitung dari target/actual + arah;
          skor kategori & unit adalah rollup berbobot. © 2025 Sinar Mas
          Agribusiness and Food — Internal.
        </p>
      </div>
    </main>
  )
}
