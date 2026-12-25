import crypto from 'node:crypto'
import fs from 'node:fs/promises'
import path from 'node:path'
import { cacheLife, cacheTag } from 'next/cache'
import type {
  AdminAccountRecord,
  AdminDashboardData,
  CitizenReport,
  NagariCmsData,
  NagariPublicCmsData,
  PublicAdminAccount,
} from './cms-types'

export const CMS_CACHE_TAG = 'nagari-cms'

const DATA_DIR = path.join(process.cwd(), 'data')
const CMS_FILE_PATH = path.join(DATA_DIR, 'nagari-cms.json')

let writeQueue: Promise<unknown> = Promise.resolve()

export function hashPassword(password: string, salt?: string) {
  const actualSalt = salt ?? crypto.randomBytes(16).toString('hex')
  const derived = crypto
    .scryptSync(password, actualSalt, 64)
    .toString('hex')
  return { salt: actualSalt, hash: derived }
}

export function verifyPassword(
  password: string,
  salt: string,
  expectedHash: string,
): boolean {
  const { hash } = hashPassword(password, salt)
  const hashBuf = Buffer.from(hash, 'hex')
  const expectedBuf = Buffer.from(expectedHash, 'hex')
  if (hashBuf.length !== expectedBuf.length) {
    return false
  }
  return crypto.timingSafeEqual(hashBuf, expectedBuf)
}

function createInitialAdmin(): AdminAccountRecord {
  const defaultPassword = process.env.ADMIN_INITIAL_PASSWORD || 'padanglua2025'
  const { salt, hash } = hashPassword(defaultPassword)
  return {
    id: 'admin-utama',
    username: 'admin',
    name: 'Operator Utama Nagari',
    role: 'Super Admin',
    passwordSalt: salt,
    passwordHash: hash,
    createdAt: '2025-02-01',
  }
}

const seedReports: CitizenReport[] = [
  {
    kodeLaporan: 'ASP-2025-R1K2M3',
    namaPelapor: 'Hendra Saputra',
    jorong: 'Padang Lua I',
    kategori: 'Infrastruktur',
    pesan: 'Usulan perbaikan saluran irigasi sawah di dekat jalur tani menuju Pasar Padang Lua.',
    tanggal: '2025-02-16',
    status: 'Ditindaklanjuti',
  },
  {
    kodeLaporan: 'ASP-2025-B4N5P6',
    namaPelapor: 'Desmawati',
    jorong: 'Salimpariak',
    kategori: 'Pelayanan',
    pesan: 'Terima kasih atas layanan pengajuan surat online, sangat membantu warga yang bekerja pagi.',
    tanggal: '2025-02-14',
    status: 'Selesai',
  },
]

function createSeedData(): NagariCmsData {
  return {
    updatedAt: new Date().toISOString(),
    profile: {
      namaNagari: 'Nagari Padang Lua',
      kecamatan: 'Kecamatan Banuhampu',
      kabupaten: 'Kabupaten Agam',
      luasWilayah: '7,42 km²',
      kepalaKeluarga: 1927,
      heroTagline: 'Nagari yang tumbuh bersama.',
      heroDeskripsi:
        'Akses informasi, data pembangunan, layanan administrasi, dan peta wilayah nagari secara terbuka dalam satu pintu.',
      sambutanJudul: 'Melayani dengan data, membangun dengan kebersamaan.',
      sambutanTeks:
        "Assalamu'alaikum Warahmatullahi Wabarakatuh. Portal ini menjadi ikhtiar kami menghadirkan pemerintahan nagari yang terbuka dan mudah dijangkau. Mari bersama menjaga semangat gotong royong serta mendorong kemajuan di Padang Lua.",
      waliNagari: 'H. Yusrizal, S.Ag.',
      fotoWaliNagari: '',
      sekretarisNagari: 'Rina Fitriani, S.AP.',
      fotoSekretarisNagari: '',
      ketuaBamus: 'H. Masril Dt. Rajo',
      fotoKetuaBamus: '',
      sejarahParagraf1:
        'Padang Lua tumbuh sebagai kawasan permukiman dan perdagangan penting di Banuhampu. Kedekatannya dengan Bukittinggi, lahan pertanian yang subur, dan kekuatan adat Minangkabau membentuk karakter nagari yang terbuka namun tetap berakar.',
      sejarahParagraf2:
        'Empat jorong bergerak dalam satu pemerintahan nagari untuk mengelola pelayanan, pembangunan, pemberdayaan, dan perlindungan sosial secara gotong royong.',
      visi: 'Terwujudnya Nagari Padang Lua yang maju, mandiri, beradat, sejahtera, dan transparan.',
      misi: [
        'Meningkatkan kualitas pelayanan publik.',
        'Menguatkan ekonomi berbasis potensi lokal.',
        'Mewujudkan tata kelola yang partisipatif.',
        'Melestarikan adat dan lingkungan nagari.',
      ],
      kontak: {
        alamat: 'Padang Lua, Banuhampu, Agam',
        telepon: '(0752) 000-000',
        email: 'kantor@padanglua.desa.id',
      },
    },
    jorong: [
      {
        id: 'padang-lua-1',
        nama: 'Padang Lua I',
        kepalaJorong: 'Rinaldi Dt. Marajo',
        lakiLaki: 991,
        perempuan: 993,
        rlh: 482,
        rtlh: 54,
        pkh: 83,
      },
      {
        id: 'padang-lua-2',
        nama: 'Padang Lua II',
        kepalaJorong: 'Zulkifli Sutan Mudo',
        lakiLaki: 874,
        perempuan: 889,
        rlh: 441,
        rtlh: 61,
        pkh: 76,
      },
      {
        id: 'salimpariak',
        nama: 'Salimpariak',
        kepalaJorong: 'Armen Dt. Bandaro',
        lakiLaki: 796,
        perempuan: 791,
        rlh: 402,
        rtlh: 48,
        pkh: 69,
      },
      {
        id: 'bintuangan',
        nama: 'Bintuangan',
        kepalaJorong: 'M. Irwan Dt. Rajo',
        lakiLaki: 750,
        perempuan: 758,
        rlh: 379,
        rtlh: 60,
        pkh: 72,
      },
    ],
    apbNagari: {
      tahun: 2025,
      totalBelanjaLabel: 'Rp 2,84 Miliar',
      deskripsi:
        'Total belanja nagari untuk pelayanan, pembangunan, pembinaan, dan pemberdayaan masyarakat.',
      alokasi: [
        { id: 'pembangunan', bidang: 'Pembangunan Nagari', persentase: 42 },
        {
          id: 'pemerintahan',
          bidang: 'Penyelenggaraan Pemerintahan',
          persentase: 28,
        },
        {
          id: 'pemberdayaan',
          bidang: 'Pemberdayaan Masyarakat',
          persentase: 18,
        },
        {
          id: 'pembinaan',
          bidang: 'Pembinaan Kemasyarakatan',
          persentase: 12,
        },
      ],
    },
    sdgs: {
      skorUtama: 76.4,
      items: [
        { id: 'sdg-1', nama: 'Desa Tanpa Kemiskinan', skor: 72 },
        { id: 'sdg-2', nama: 'Desa Sehat dan Sejahtera', skor: 84 },
        { id: 'sdg-3', nama: 'Pendidikan Desa Berkualitas', skor: 79 },
        {
          id: 'sdg-4',
          nama: 'Konsumsi dan Produksi Sadar Lingkungan',
          skor: 68,
        },
        { id: 'sdg-5', nama: 'Desa Berjejaring', skor: 81 },
        { id: 'sdg-6', nama: 'Kelembagaan Desa Dinamis', skor: 75 },
      ],
    },
    berita: [
      {
        id: 'musrenbang-2025',
        judul:
          'Musrenbang Nagari Padang Lua Tetapkan Prioritas Infrastruktur 2025',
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
        judul:
          'Sosialisasi Peta Batas Administrasi & Pendataan Rumah Layak Huni',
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
        judul:
          'Penguatan Rantai Pasok Cabai dan Sayuran Segar Petani Padang Lua',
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
    ],
    applications: [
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
    ],
    reports: [...seedReports],
    admins: [createInitialAdmin()],
  }
}

async function ensureCmsFile(): Promise<NagariCmsData> {
  await fs.mkdir(DATA_DIR, { recursive: true })
  try {
    const raw = await fs.readFile(CMS_FILE_PATH, 'utf8')
    const parsed = JSON.parse(raw) as NagariCmsData
    let mutated = false
    if (!parsed.admins || parsed.admins.length === 0) {
      parsed.admins = [createInitialAdmin()]
      mutated = true
    }
    if (!Array.isArray(parsed.reports)) {
      parsed.reports = [...seedReports]
      mutated = true
    }
    if (mutated) {
      await fs.writeFile(CMS_FILE_PATH, JSON.stringify(parsed, null, 2), 'utf8')
    }
    return parsed
  } catch (err) {
    const code = (err as NodeJS.ErrnoException).code
    if (code !== 'ENOENT') {
      throw err
    }
    const seed = createSeedData()
    await fs.writeFile(CMS_FILE_PATH, JSON.stringify(seed, null, 2), 'utf8')
    return seed
  }
}

export async function readCmsDataUncached(): Promise<NagariCmsData> {
  return ensureCmsFile()
}

export async function updateCmsData<T>(
  mutator: (data: NagariCmsData) => T | Promise<T>,
): Promise<T> {
  const run = async () => {
    const data = await ensureCmsFile()
    const result = await mutator(data)
    data.updatedAt = new Date().toISOString()
    const tempPath = `${CMS_FILE_PATH}.tmp`
    await fs.writeFile(tempPath, JSON.stringify(data, null, 2), 'utf8')
    await fs.rename(tempPath, CMS_FILE_PATH)
    return result
  }

  const next = writeQueue.then(run, run)
  writeQueue = next.catch(() => undefined)
  return next
}

export function sanitizeAdminAccount(
  admin: AdminAccountRecord,
): PublicAdminAccount {
  return {
    id: admin.id,
    username: admin.username,
    name: admin.name,
    role: admin.role,
    createdAt: admin.createdAt,
  }
}

export async function getPublicCmsData(): Promise<NagariPublicCmsData> {
  'use cache'
  cacheTag(CMS_CACHE_TAG)
  cacheLife('max')

  const data = await ensureCmsFile()
  return {
    updatedAt: data.updatedAt,
    profile: data.profile,
    jorong: data.jorong,
    apbNagari: data.apbNagari,
    sdgs: data.sdgs,
    berita: data.berita,
    applications: data.applications,
    reports: data.reports,
  }
}

export async function getAdminDashboardData(): Promise<AdminDashboardData> {
  const data = await ensureCmsFile()
  return {
    updatedAt: data.updatedAt,
    profile: data.profile,
    jorong: data.jorong,
    apbNagari: data.apbNagari,
    sdgs: data.sdgs,
    berita: data.berita,
    applications: data.applications,
    reports: data.reports,
    admins: data.admins.map(sanitizeAdminAccount),
  }
}
