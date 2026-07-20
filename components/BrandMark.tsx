/**
 * Logo mark ringkas Sinar Mas Agri. Placeholder berbasis inisial "SM" dalam
 * kotak brand — ganti dengan aset logo resmi (SVG/PNG) bila tersedia.
 */
export default function BrandMark({
  size = 'md',
  showText = true,
}: {
  size?: 'sm' | 'md'
  showText?: boolean
}) {
  const box = size === 'sm' ? 'h-7 w-7 text-xs' : 'h-9 w-9 text-sm'
  return (
    <span className="inline-flex items-center gap-2">
      <span
        className={`flex ${box} flex-none items-center justify-center rounded-lg bg-brand font-extrabold tracking-tight text-brand-fg shadow-sm`}
        aria-hidden="true"
      >
        SM
      </span>
      {showText && (
        <span className="leading-tight">
          <span className="block text-sm font-bold text-brand">
            Sinar Mas Agri
          </span>
          <span className="block text-[10px] font-medium uppercase tracking-wide text-slate-400">
            Agribusiness & Food
          </span>
        </span>
      )}
    </span>
  )
}
