'use server'

import crypto from 'node:crypto'
import { revalidatePath, updateTag } from 'next/cache'
import { redirect } from 'next/navigation'
import {
  authenticateAdmin,
  clearAdminSession,
  createAdminSession,
  getAdminSession,
} from '@/lib/auth'
import {
  CMS_CACHE_TAG,
  hashPassword,
  updateCmsData,
  verifyPassword,
} from '@/lib/cms-store'
import type {
  AdminRole,
  ApplicationStatus,
  PublicContentCategory,
  ReportStatus,
} from '@/lib/cms-types'
import { deleteApplication, updateApplicationStatus } from '@/lib/services-store'

export type ActionState = {
  ok: boolean
  message: string
  timestamp?: number
}

const allowedStatuses: ApplicationStatus[] = ['Menunggu', 'Diproses', 'Selesai']
const allowedCategories: PublicContentCategory[] = [
  'Berita',
  'Pengumuman',
  'Profil',
  'UMKM',
  'Pertanian',
  'Wisata',
  'Budaya',
]
const allowedRoles: AdminRole[] = ['Super Admin', 'Operator']

const cleanText = (value: FormDataEntryValue | null, max = 500) =>
  typeof value === 'string' ? value.trim().slice(0, max) : ''

const parseNonNegativeInt = (value: FormDataEntryValue | null, fallback = 0) => {
  const n = Number(value)
  if (!Number.isFinite(n) || n < 0) return fallback
  return Math.round(n)
}

function refreshAllCaches() {
  updateTag(CMS_CACHE_TAG)
  revalidatePath('/admin')
}

export async function loginAdminAction(
  _: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const username = cleanText(formData.get('username'), 60)
  const password = typeof formData.get('password') === 'string'
    ? String(formData.get('password')).slice(0, 128)
    : ''

  if (!username || !password) {
    return {
      ok: false,
      message: 'Masukkan username dan kata sandi admin.',
      timestamp: Date.now(),
    }
  }

  const account = await authenticateAdmin(username, password)
  if (!account) {
    return {
      ok: false,
      message: 'Username atau kata sandi tidak valid.',
      timestamp: Date.now(),
    }
  }

  await createAdminSession({
    id: account.id,
    username: account.username,
    name: account.name,
    role: account.role,
  })

  redirect('/admin')
}

export async function logoutAdminAction(): Promise<void> {
  await clearAdminSession()
  redirect('/admin/login')
}

export async function updateApplicationStatusAction(
  formData: FormData,
): Promise<ActionState> {
  const session = await getAdminSession()
  if (!session) {
    redirect('/admin/login')
  }

  const ticket = cleanText(formData.get('kodeTiket'), 40)
  const status = cleanText(formData.get('status'), 20) as ApplicationStatus

  if (!ticket || !allowedStatuses.includes(status)) {
    return {
      ok: false,
      message: 'Status atau kode tiket tidak valid.',
      timestamp: Date.now(),
    }
  }

  const updated = await updateApplicationStatus(ticket, status)
  if (!updated) {
    return {
      ok: false,
      message: `Tiket ${ticket} tidak ditemukan.`,
      timestamp: Date.now(),
    }
  }

  refreshAllCaches()
  return {
    ok: true,
    message: `Status permohonan ${ticket} diperbarui menjadi ${status}.`,
    timestamp: Date.now(),
  }
}

export async function deleteApplicationAction(
  formData: FormData,
): Promise<ActionState> {
  const session = await getAdminSession()
  if (!session) {
    redirect('/admin/login')
  }

  const ticket = cleanText(formData.get('kodeTiket'), 40)
  if (!ticket) {
    return {
      ok: false,
      message: 'Kode tiket tidak valid.',
      timestamp: Date.now(),
    }
  }

  const removed = await deleteApplication(ticket)
  if (!removed) {
    return {
      ok: false,
      message: 'Permohonan tidak ditemukan.',
      timestamp: Date.now(),
    }
  }

  refreshAllCaches()
  return {
    ok: true,
    message: `Permohonan ${ticket} telah dihapus.`,
    timestamp: Date.now(),
  }
}

const allowedReportStatuses: ReportStatus[] = [
  'Diterima',
  'Ditindaklanjuti',
  'Selesai',
]

export async function updateReportStatusAction(
  formData: FormData,
): Promise<ActionState> {
  const session = await getAdminSession()
  if (!session) {
    redirect('/admin/login')
  }

  const kodeLaporan = cleanText(formData.get('kodeLaporan'), 40)
  const status = cleanText(formData.get('status'), 24) as ReportStatus

  if (!kodeLaporan || !allowedReportStatuses.includes(status)) {
    return {
      ok: false,
      message: 'Kode laporan atau status tidak valid.',
      timestamp: Date.now(),
    }
  }

  const updated = await updateCmsData((data) => {
    const target = data.reports.find((r) => r.kodeLaporan === kodeLaporan)
    if (!target) return false
    target.status = status
    return true
  })

  if (!updated) {
    return {
      ok: false,
      message: `Laporan ${kodeLaporan} tidak ditemukan.`,
      timestamp: Date.now(),
    }
  }

  refreshAllCaches()
  return {
    ok: true,
    message: `Status laporan ${kodeLaporan} diperbarui menjadi ${status}.`,
    timestamp: Date.now(),
  }
}

export async function deleteReportAction(
  formData: FormData,
): Promise<ActionState> {
  const session = await getAdminSession()
  if (!session) {
    redirect('/admin/login')
  }

  const kodeLaporan = cleanText(formData.get('kodeLaporan'), 40)
  const removed = await updateCmsData((data) => {
    const before = data.reports.length
    data.reports = data.reports.filter((r) => r.kodeLaporan !== kodeLaporan)
    return data.reports.length < before
  })

  if (!removed) {
    return {
      ok: false,
      message: 'Laporan tidak ditemukan.',
      timestamp: Date.now(),
    }
  }

  refreshAllCaches()
  return {
    ok: true,
    message: `Laporan ${kodeLaporan} berhasil dihapus.`,
    timestamp: Date.now(),
  }
}

export async function saveBeritaAction(
  _: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const session = await getAdminSession()
  if (!session) {
    redirect('/admin/login')
  }

  const existingId = cleanText(formData.get('id'), 80)
  const judul = cleanText(formData.get('judul'), 180)
  const kategori = cleanText(
    formData.get('kategori'),
    30,
  ) as PublicContentCategory
  const ringkasan = cleanText(formData.get('ringkasan'), 800)
  const tanggalPublikasi =
    cleanText(formData.get('tanggalPublikasi'), 20) ||
    new Date().toISOString().slice(0, 10)
  const gambarUrl = cleanText(formData.get('gambarUrl'), 300)
  const gambarAlt = cleanText(formData.get('gambarAlt'), 160)

  if (judul.length < 4 || ringkasan.length < 10 || !allowedCategories.includes(kategori)) {
    return {
      ok: false,
      message: 'Judul (min. 4 karakter), kategori, dan ringkasan (min. 10 karakter) wajib diisi.',
      timestamp: Date.now(),
    }
  }

  if (
    gambarUrl &&
    !gambarUrl.startsWith('/') &&
    !gambarUrl.startsWith('https://') &&
    !gambarUrl.startsWith('http://')
  ) {
    return {
      ok: false,
      message: 'URL gambar harus diawali "/" (aset lokal) atau "https://".',
      timestamp: Date.now(),
    }
  }

  const gambar = gambarUrl
    ? { url: gambarUrl, alt: gambarAlt || judul }
    : null

  await updateCmsData((data) => {
    if (existingId) {
      const idx = data.berita.findIndex((item) => item.id === existingId)
      if (idx !== -1) {
        data.berita[idx] = {
          ...data.berita[idx],
          judul,
          kategori,
          ringkasan,
          tanggalPublikasi,
          gambar,
        }
        return
      }
    }

    const slugBase = judul
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')
      .slice(0, 42)
    const id = `${slugBase || 'berita'}-${crypto.randomUUID().slice(0, 6)}`
    data.berita.unshift({
      id,
      judul,
      kategori,
      ringkasan,
      tanggalPublikasi,
      gambar,
    })
  })

  refreshAllCaches()
  return {
    ok: true,
    message: existingId
      ? 'Publikasi berita berhasil diperbarui.'
      : 'Publikasi berita baru berhasil diterbitkan.',
    timestamp: Date.now(),
  }
}

export async function deleteBeritaAction(
  formData: FormData,
): Promise<ActionState> {
  const session = await getAdminSession()
  if (!session) {
    redirect('/admin/login')
  }

  const id = cleanText(formData.get('id'), 80)
  if (!id) {
    return { ok: false, message: 'ID berita tidak valid.', timestamp: Date.now() }
  }

  const removed = await updateCmsData((data) => {
    const before = data.berita.length
    data.berita = data.berita.filter((item) => item.id !== id)
    return data.berita.length < before
  })

  if (!removed) {
    return { ok: false, message: 'Berita tidak ditemukan.', timestamp: Date.now() }
  }

  refreshAllCaches()
  return {
    ok: true,
    message: 'Berita berhasil dihapus.',
    timestamp: Date.now(),
  }
}

export async function saveProfileAction(
  _: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const session = await getAdminSession()
  if (!session) {
    redirect('/admin/login')
  }

  const namaNagari = cleanText(formData.get('namaNagari'), 100)
  const kecamatan = cleanText(formData.get('kecamatan'), 100)
  const kabupaten = cleanText(formData.get('kabupaten'), 100)
  const luasWilayah = cleanText(formData.get('luasWilayah'), 40)
  const kepalaKeluarga = parseNonNegativeInt(formData.get('kepalaKeluarga'), 0)
  const heroTagline = cleanText(formData.get('heroTagline'), 160)
  const heroDeskripsi = cleanText(formData.get('heroDeskripsi'), 400)
  const sambutanJudul = cleanText(formData.get('sambutanJudul'), 160)
  const sambutanTeks = cleanText(formData.get('sambutanTeks'), 1000)
  const waliNagari = cleanText(formData.get('waliNagari'), 120)
  const fotoWaliNagari = cleanText(formData.get('fotoWaliNagari'), 300)
  const sekretarisNagari = cleanText(formData.get('sekretarisNagari'), 120)
  const fotoSekretarisNagari = cleanText(formData.get('fotoSekretarisNagari'), 300)
  const ketuaBamus = cleanText(formData.get('ketuaBamus'), 120)
  const fotoKetuaBamus = cleanText(formData.get('fotoKetuaBamus'), 300)
  const sejarahParagraf1 = cleanText(formData.get('sejarahParagraf1'), 1000)
  const sejarahParagraf2 = cleanText(formData.get('sejarahParagraf2'), 1000)
  const visi = cleanText(formData.get('visi'), 500)
  const misiRaw = cleanText(formData.get('misi'), 1500)
  const misi = misiRaw
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
  const alamat = cleanText(formData.get('kontakAlamat'), 200)
  const telepon = cleanText(formData.get('kontakTelepon'), 60)
  const email = cleanText(formData.get('kontakEmail'), 120)

  if (!namaNagari || !waliNagari || !visi || misi.length === 0) {
    return {
      ok: false,
      message: 'Nama nagari, Wali Nagari, Visi, dan minimal satu poin Misi wajib diisi.',
      timestamp: Date.now(),
    }
  }

  await updateCmsData((data) => {
    data.profile = {
      namaNagari,
      kecamatan: kecamatan || data.profile.kecamatan,
      kabupaten: kabupaten || data.profile.kabupaten,
      luasWilayah: luasWilayah || data.profile.luasWilayah,
      kepalaKeluarga,
      heroTagline: heroTagline || data.profile.heroTagline,
      heroDeskripsi: heroDeskripsi || data.profile.heroDeskripsi,
      sambutanJudul: sambutanJudul || data.profile.sambutanJudul,
      sambutanTeks: sambutanTeks || data.profile.sambutanTeks,
      waliNagari,
      fotoWaliNagari,
      sekretarisNagari: sekretarisNagari || data.profile.sekretarisNagari,
      fotoSekretarisNagari,
      ketuaBamus: ketuaBamus || data.profile.ketuaBamus,
      fotoKetuaBamus,
      sejarahParagraf1: sejarahParagraf1 || data.profile.sejarahParagraf1,
      sejarahParagraf2: sejarahParagraf2 || data.profile.sejarahParagraf2,
      visi,
      misi,
      kontak: {
        alamat: alamat || data.profile.kontak.alamat,
        telepon: telepon || data.profile.kontak.telepon,
        email: email || data.profile.kontak.email,
      },
    }
  })

  refreshAllCaches()
  return {
    ok: true,
    message: 'Profil, struktur pemerintahan, dan kontak Nagari berhasil disimpan.',
    timestamp: Date.now(),
  }
}

export async function saveJorongAction(
  _: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const session = await getAdminSession()
  if (!session) {
    redirect('/admin/login')
  }

  const id = cleanText(formData.get('id'), 80)
  const nama = cleanText(formData.get('nama'), 80)
  const kepalaJorong = cleanText(formData.get('kepalaJorong'), 100)
  const lakiLaki = parseNonNegativeInt(formData.get('lakiLaki'), 0)
  const perempuan = parseNonNegativeInt(formData.get('perempuan'), 0)
  const rlh = parseNonNegativeInt(formData.get('rlh'), 0)
  const rtlh = parseNonNegativeInt(formData.get('rtlh'), 0)
  const pkh = parseNonNegativeInt(formData.get('pkh'), 0)

  if (nama.length < 2 || kepalaJorong.length < 2) {
    return {
      ok: false,
      message: 'Nama jorong dan nama Kepala Jorong wajib diisi.',
      timestamp: Date.now(),
    }
  }

  await updateCmsData((data) => {
    if (id) {
      const idx = data.jorong.findIndex((item) => item.id === id)
      if (idx !== -1) {
        data.jorong[idx] = {
          id,
          nama,
          kepalaJorong,
          lakiLaki,
          perempuan,
          rlh,
          rtlh,
          pkh,
        }
        return
      }
    }

    const newId =
      nama
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '') || `jorong-${crypto.randomUUID().slice(0, 6)}`
    data.jorong.push({
      id: data.jorong.some((j) => j.id === newId)
        ? `${newId}-${crypto.randomUUID().slice(0, 4)}`
        : newId,
      nama,
      kepalaJorong,
      lakiLaki,
      perempuan,
      rlh,
      rtlh,
      pkh,
    })
  })

  refreshAllCaches()
  return {
    ok: true,
    message: `Data Jorong ${nama} berhasil diperbarui.`,
    timestamp: Date.now(),
  }
}

export async function deleteJorongAction(
  formData: FormData,
): Promise<ActionState> {
  const session = await getAdminSession()
  if (!session) {
    redirect('/admin/login')
  }

  const id = cleanText(formData.get('id'), 80)
  const result = await updateCmsData((data) => {
    if (data.jorong.length <= 1) {
      return { ok: false, message: 'Minimal satu jorong harus dipertahankan.' }
    }
    const before = data.jorong.length
    data.jorong = data.jorong.filter((j) => j.id !== id)
    return data.jorong.length < before
      ? { ok: true, message: 'Data jorong berhasil dihapus.' }
      : { ok: false, message: 'Jorong tidak ditemukan.' }
  })

  if (result.ok) {
    refreshAllCaches()
  }
  return { ...result, timestamp: Date.now() }
}

export async function saveApbNagariAction(
  _: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const session = await getAdminSession()
  if (!session) {
    redirect('/admin/login')
  }

  const tahun = parseNonNegativeInt(formData.get('tahun'), 2025)
  const totalBelanjaLabel = cleanText(formData.get('totalBelanjaLabel'), 80)
  const deskripsi = cleanText(formData.get('deskripsi'), 400)
  const alokasiRaw = cleanText(formData.get('alokasiJson'), 4000)

  if (!totalBelanjaLabel || tahun < 2000 || tahun > 2100) {
    return {
      ok: false,
      message: 'Tahun anggaran dan total belanja wajib diisi dengan benar.',
      timestamp: Date.now(),
    }
  }

  let parsedAlokasi: { id: string; bidang: string; persentase: number }[] = []
  try {
    const raw = JSON.parse(alokasiRaw) as unknown[]
    if (!Array.isArray(raw) || raw.length === 0) {
      throw new Error('empty')
    }
    parsedAlokasi = raw.map((item, idx) => {
      const obj = item as Record<string, unknown>
      const bidang = String(obj.bidang ?? '').trim().slice(0, 100)
      const persentase = Math.min(
        100,
        Math.max(0, Math.round(Number(obj.persentase) || 0)),
      )
      const id =
        String(obj.id ?? '').trim().slice(0, 60) || `alokasi-${idx + 1}`
      if (!bidang) {
        throw new Error('invalid bidang')
      }
      return { id, bidang, persentase }
    })
  } catch {
    return {
      ok: false,
      message: 'Format alokasi APBNagari tidak valid. Pastikan setiap bidang memiliki nama.',
      timestamp: Date.now(),
    }
  }

  await updateCmsData((data) => {
    data.apbNagari = {
      tahun,
      totalBelanjaLabel,
      deskripsi: deskripsi || data.apbNagari.deskripsi,
      alokasi: parsedAlokasi,
    }
  })

  refreshAllCaches()
  return {
    ok: true,
    message: `Data APBNagari ${tahun} berhasil disimpan.`,
    timestamp: Date.now(),
  }
}

export async function saveSdgsAction(
  _: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const session = await getAdminSession()
  if (!session) {
    redirect('/admin/login')
  }

  const skorUtama = Number(formData.get('skorUtama'))
  const itemsRaw = cleanText(formData.get('sdgsJson'), 6000)

  if (!Number.isFinite(skorUtama) || skorUtama < 0 || skorUtama > 100) {
    return {
      ok: false,
      message: 'Skor utama SDGs harus berada di antara 0 sampai 100.',
      timestamp: Date.now(),
    }
  }

  let parsedItems: { id: string; nama: string; skor: number }[] = []
  try {
    const raw = JSON.parse(itemsRaw) as unknown[]
    if (!Array.isArray(raw) || raw.length === 0) {
      throw new Error('empty')
    }
    parsedItems = raw.map((item, idx) => {
      const obj = item as Record<string, unknown>
      const nama = String(obj.nama ?? '').trim().slice(0, 120)
      const skor = Math.min(100, Math.max(0, Math.round(Number(obj.skor) || 0)))
      const id = String(obj.id ?? '').trim().slice(0, 60) || `sdg-${idx + 1}`
      if (!nama) throw new Error('invalid')
      return { id, nama, skor }
    })
  } catch {
    return {
      ok: false,
      message: 'Format daftar capaian SDGs tidak valid.',
      timestamp: Date.now(),
    }
  }

  await updateCmsData((data) => {
    data.sdgs = {
      skorUtama: Number(skorUtama.toFixed(1)),
      items: parsedItems,
    }
  })

  refreshAllCaches()
  return {
    ok: true,
    message: 'Data capaian SDGs Nagari berhasil disimpan.',
    timestamp: Date.now(),
  }
}

export async function changePasswordAction(
  _: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const session = await getAdminSession()
  if (!session) {
    redirect('/admin/login')
  }

  const currentPassword = String(formData.get('currentPassword') ?? '')
  const newPassword = String(formData.get('newPassword') ?? '')
  const confirmPassword = String(formData.get('confirmPassword') ?? '')

  if (newPassword.length < 6) {
    return {
      ok: false,
      message: 'Kata sandi baru minimal 6 karakter.',
      timestamp: Date.now(),
    }
  }
  if (newPassword !== confirmPassword) {
    return {
      ok: false,
      message: 'Konfirmasi kata sandi baru tidak cocok.',
      timestamp: Date.now(),
    }
  }

  const result = await updateCmsData((data) => {
    const account = data.admins.find((a) => a.id === session.userId)
    if (!account) {
      return { ok: false, message: 'Akun admin tidak ditemukan.' }
    }
    const valid = verifyPassword(
      currentPassword,
      account.passwordSalt,
      account.passwordHash,
    )
    if (!valid) {
      return { ok: false, message: 'Kata sandi saat ini salah.' }
    }
    const { salt, hash } = hashPassword(newPassword)
    account.passwordSalt = salt
    account.passwordHash = hash
    return { ok: true, message: 'Kata sandi berhasil diperbarui.' }
  })

  return { ...result, timestamp: Date.now() }
}

export async function createAdminAccountAction(
  _: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const session = await getAdminSession()
  if (!session) {
    redirect('/admin/login')
  }
  if (session.role !== 'Super Admin') {
    return {
      ok: false,
      message: 'Hanya Super Admin yang dapat menambah akun operator.',
      timestamp: Date.now(),
    }
  }

  const name = cleanText(formData.get('name'), 100)
  const username = cleanText(formData.get('username'), 40).toLowerCase()
  const role = cleanText(formData.get('role'), 20) as AdminRole
  const password = String(formData.get('password') ?? '')

  if (
    name.length < 3 ||
    !/^[a-z0-9._-]{3,32}$/.test(username) ||
    !allowedRoles.includes(role) ||
    password.length < 6
  ) {
    return {
      ok: false,
      message:
        'Periksa nama (min. 3 karakter), username (huruf kecil/angka/._-, 3-32 karakter), peran, dan kata sandi (min. 6 karakter).',
      timestamp: Date.now(),
    }
  }

  const result = await updateCmsData((data) => {
    if (data.admins.some((a) => a.username.toLowerCase() === username)) {
      return { ok: false, message: `Username "${username}" sudah digunakan.` }
    }
    const { salt, hash } = hashPassword(password)
    data.admins.push({
      id: `admin-${crypto.randomUUID().slice(0, 8)}`,
      username,
      name,
      role,
      passwordSalt: salt,
      passwordHash: hash,
      createdAt: new Date().toISOString().slice(0, 10),
    })
    return { ok: true, message: `Akun ${username} berhasil ditambahkan.` }
  })

  if (result.ok) {
    revalidatePath('/admin')
  }
  return { ...result, timestamp: Date.now() }
}

export async function deleteAdminAccountAction(
  formData: FormData,
): Promise<ActionState> {
  const session = await getAdminSession()
  if (!session) {
    redirect('/admin/login')
  }
  if (session.role !== 'Super Admin') {
    return {
      ok: false,
      message: 'Hanya Super Admin yang dapat menghapus akun operator.',
      timestamp: Date.now(),
    }
  }

  const targetId = cleanText(formData.get('id'), 80)
  if (targetId === session.userId) {
    return {
      ok: false,
      message: 'Anda tidak dapat menghapus akun yang sedang digunakan.',
      timestamp: Date.now(),
    }
  }

  const result = await updateCmsData((data) => {
    const target = data.admins.find((a) => a.id === targetId)
    if (!target) {
      return { ok: false, message: 'Akun tidak ditemukan.' }
    }
    if (
      target.role === 'Super Admin' &&
      data.admins.filter((a) => a.role === 'Super Admin').length <= 1
    ) {
      return {
        ok: false,
        message: 'Minimal satu Super Admin harus tetap aktif.',
      }
    }
    data.admins = data.admins.filter((a) => a.id !== targetId)
    return { ok: true, message: `Akun ${target.username} telah dihapus.` }
  })

  if (result.ok) {
    revalidatePath('/admin')
  }
  return { ...result, timestamp: Date.now() }
}
