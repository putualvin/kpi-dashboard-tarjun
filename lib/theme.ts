/**
 * Token warna terpusat. Ubah nilai di sini (atau CSS variable padanannya di
 * app/globals.css) untuk menyesuaikan palet brand — komponen tidak perlu
 * disentuh.
 */
export const theme = {
  brand: '#D32F2F', // Merah Sinar Mas
  brandDark: '#B71C1C',
  status: {
    onTarget: '#059669', // emerald-600
    waspada: '#D97706', // amber-600
    under: '#E11D48', // rose-600
    na: '#94A3B8', // slate-400
  },
} as const

export type StatusColorKey = keyof typeof theme.status
