export type PublicContentCategory =
  | 'Profil'
  | 'UMKM'
  | 'Pertanian'
  | 'Wisata'
  | 'Budaya'
  | 'Berita'
  | 'Pengumuman'

export type PublicContentDoc = {
  id: string
  judul: string
  kategori: PublicContentCategory
  ringkasan: string
  tanggalPublikasi: string
  gambar?: {
    url: string
    alt?: string
  } | null
}

export type JenisSurat =
  | 'Surat Keterangan Domisili'
  | 'SKTM'
  | 'Surat Keterangan Usaha'
  | 'Pengantar KTP/KK'

export type JorongName =
  | 'Padang Lua I'
  | 'Padang Lua II'
  | 'Salimpariak'
  | 'Bintuangan'

export type ApplicationStatus = 'Menunggu' | 'Diproses' | 'Selesai'

export type ServiceApplication = {
  kodeTiket: string
  namaPemohon: string
  nik: string
  jorong: JorongName
  jenisSurat: JenisSurat
  keperluan: string
  tanggalPengajuan: string
  status: ApplicationStatus
}

export type NagariProfile = {
  namaNagari: string
  kecamatan: string
  kabupaten: string
  luasWilayah: string
  kepalaKeluarga: number
  heroTagline: string
  heroDeskripsi: string
  sambutanJudul: string
  sambutanTeks: string
  waliNagari: string
  fotoWaliNagari?: string
  sekretarisNagari: string
  fotoSekretarisNagari?: string
  ketuaBamus: string
  fotoKetuaBamus?: string
  sejarahParagraf1: string
  sejarahParagraf2: string
  visi: string
  misi: string[]
  kontak: {
    alamat: string
    telepon: string
    email: string
  }
}

export type JorongRecord = {
  id: string
  nama: string
  kepalaJorong: string
  lakiLaki: number
  perempuan: number
  rlh: number
  rtlh: number
  pkh: number
}

export type BudgetAllocation = {
  id: string
  bidang: string
  persentase: number
}

export type ApbNagariData = {
  tahun: number
  totalBelanjaLabel: string
  deskripsi: string
  alokasi: BudgetAllocation[]
}

export type SdgItem = {
  id: string
  nama: string
  skor: number
}

export type SdgsData = {
  skorUtama: number
  items: SdgItem[]
}

export type AdminRole = 'Super Admin' | 'Operator'

export type AdminAccountRecord = {
  id: string
  username: string
  name: string
  role: AdminRole
  passwordSalt: string
  passwordHash: string
  createdAt: string
}

export type PublicAdminAccount = {
  id: string
  username: string
  name: string
  role: AdminRole
  createdAt: string
}

export type ReportCategory =
  | 'Infrastruktur'
  | 'Pelayanan'
  | 'Kebersihan & Lingkungan'
  | 'Sosial'
  | 'Usulan Pembangunan'

export type ReportStatus = 'Diterima' | 'Ditindaklanjuti' | 'Selesai'

export type CitizenReport = {
  kodeLaporan: string
  namaPelapor: string
  jorong: JorongName
  kategori: ReportCategory
  pesan: string
  tanggal: string
  status: ReportStatus
}

export type NagariCmsData = {
  updatedAt: string
  profile: NagariProfile
  jorong: JorongRecord[]
  apbNagari: ApbNagariData
  sdgs: SdgsData
  berita: PublicContentDoc[]
  applications: ServiceApplication[]
  reports: CitizenReport[]
  admins: AdminAccountRecord[]
}

export type NagariPublicCmsData = Omit<NagariCmsData, 'admins'>

export type AdminDashboardData = NagariPublicCmsData & {
  admins: PublicAdminAccount[]
}

export function computeJorongTotals(jorongList: JorongRecord[]) {
  return jorongList.reduce(
    (acc, item) => {
      const penduduk = item.lakiLaki + item.perempuan
      acc.penduduk += penduduk
      acc.lakiLaki += item.lakiLaki
      acc.perempuan += item.perempuan
      acc.rlh += item.rlh
      acc.rtlh += item.rtlh
      acc.pkh += item.pkh
      return acc
    },
    { penduduk: 0, lakiLaki: 0, perempuan: 0, rlh: 0, rtlh: 0, pkh: 0 },
  )
}
