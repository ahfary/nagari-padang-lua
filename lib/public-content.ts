export type PublicContentDoc = {
  id: string
  judul: string
  kategori:
    | 'Profil'
    | 'UMKM'
    | 'Pertanian'
    | 'Wisata'
    | 'Budaya'
    | 'Berita'
    | 'Pengumuman'
  ringkasan: string
  tanggalPublikasi: string
  gambar?: {
    url: string
    alt?: string
  } | null
}

const publicDocs: PublicContentDoc[] = [
  {
    id: 'musrenbang-2025',
    judul: 'Musrenbang Nagari Padang Lua Tetapkan Prioritas Infrastruktur 2025',
    kategori: 'Berita',
    ringkasan:
      'Pemerintah Nagari bersama Bamus dan tokoh masyarakat menyepakati peningkatan jalan tani serta perbaikan irigasi di empat jorong.',
    tanggalPublikasi: '2025-02-14',
    gambar: {
      url: '/images/padang-lua-hero.png',
      alt: 'Hamparan persawahan Nagari Padang Lua',
    },
  },
  {
    id: 'peta-batas-unand',
    judul: 'Sosialisasi Peta Batas Administrasi & Pendataan Rumah Layak Huni',
    kategori: 'Pengumuman',
    ringkasan:
      'Hasil kolaborasi Pemerintah Nagari dan LPPM Universitas Andalas kini dapat diakses warga secara terbuka melalui laman WebGIS.',
    tanggalPublikasi: '2025-02-08',
    gambar: {
      url: '/images/peta-resmi-padang-lua.webp',
      alt: 'Peta Batas Administrasi Nagari Padang Lua 2024',
    },
  },
  {
    id: 'hortikultura-banuhampu',
    judul: 'Penguatan Rantai Pasok Cabai dan Sayuran Segar Petani Padang Lua',
    kategori: 'Pertanian',
    ringkasan:
      'Kelompok tani di Padang Lua I dan Salimpariak menggelar pelatihan pascapanen untuk menjaga mutu komoditas unggulan dataran tinggi.',
    tanggalPublikasi: '2025-01-29',
    gambar: null,
  },
  {
    id: 'gotong-royong-marawa',
    judul: 'Gotong Royong Massal & Festival Budaya Anak Nagari',
    kategori: 'Budaya',
    ringkasan:
      'Warga dari empat jorong menghidupkan kembali tradisi saiyo sakato melalui aksi bersih surau dan pentas seni tradisi Minangkabau.',
    tanggalPublikasi: '2025-01-19',
    gambar: null,
  },
]

export async function getPublicContent(): Promise<{ docs: PublicContentDoc[] }> {
  return { docs: publicDocs }
}
