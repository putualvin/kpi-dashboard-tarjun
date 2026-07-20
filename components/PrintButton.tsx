'use client'

import { Printer } from 'lucide-react'

/** Tombol untuk memicu dialog cetak/simpan-PDF browser. */
export default function PrintButton({
  label = 'Cetak / PDF',
}: {
  label?: string
}) {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      data-print="hide"
      className="inline-flex items-center gap-2 rounded-lg bg-brand px-3 py-2 text-sm font-semibold text-brand-fg shadow-sm transition hover:bg-[var(--brand-dark)]"
    >
      <Printer className="h-4 w-4" />
      {label}
    </button>
  )
}
