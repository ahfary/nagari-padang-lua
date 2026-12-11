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

const seedApplications: ServiceApplication[] = [
  {
    kodeTiket: 'PL-2025-A1B2C3',
    namaPemohon: 'Rahmat Hidayat',
    nik: '1306061205900001',
    jorong: 'Padang Lua I',
    jenisSurat: 'Surat Keterangan Domisili',
    keperluan: 'Persyaratan administrasi pendaftaran sekolah anak.',
    tanggalPengajuan: '2025-02-15',
    status: 'Diproses',
  },
  {
    kodeTiket: 'PL-2025-D4E5F6',
    namaPemohon: 'Siti Aminah',
    nik: '1306064508880002',
    jorong: 'Salimpariak',
    jenisSurat: 'Surat Keterangan Usaha',
    keperluan: 'Pengajuan modal UMKM hortikultura di Pasar Padang Lua.',
    tanggalPengajuan: '2025-02-12',
    status: 'Selesai',
  },
  {
    kodeTiket: 'PL-2025-G7H8J9',
    namaPemohon: 'Yusman Dt. Rajo',
    nik: '1306060303750004',
    jorong: 'Bintuangan',
    jenisSurat: 'Pengantar KTP/KK',
    keperluan: 'Pembaruan data Kartu Keluarga.',
    tanggalPengajuan: '2025-02-17',
    status: 'Menunggu',
  },
]

const globalStore = globalThis as typeof globalThis & {
  __nagariApplications?: ServiceApplication[]
}

function getStore(): ServiceApplication[] {
  if (!globalStore.__nagariApplications) {
    globalStore.__nagariApplications = [...seedApplications]
  }
  return globalStore.__nagariApplications
}

export function listApplications(): ServiceApplication[] {
  return getStore()
}

export function addApplication(entry: ServiceApplication): void {
  getStore().unshift(entry)
}

export function findApplication(
  ticket: string,
  nik: string,
): ServiceApplication | undefined {
  return getStore().find(
    (item) => item.kodeTiket === ticket && item.nik === nik,
  )
}
