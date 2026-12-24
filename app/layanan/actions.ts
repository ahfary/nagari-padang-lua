'use server'

import { updateTag } from 'next/cache'
import { CMS_CACHE_TAG, updateCmsData } from '@/lib/cms-store'
import type { ReportCategory } from '@/lib/cms-types'
import {
  addApplication,
  findApplication,
  type JenisSurat,
  type JorongName,
} from '@/lib/services-store'

export type ServiceResult = {
  ok: boolean
  message: string
  ticket?: string
  status?: string
}

const allowedLetters: JenisSurat[] = [
  'Surat Keterangan Domisili',
  'SKTM',
  'Surat Keterangan Usaha',
  'Pengantar KTP/KK',
]

const allowedJorong: JorongName[] = [
  'Padang Lua I',
  'Padang Lua II',
  'Salimpariak',
  'Bintuangan',
]

const clean = (value: FormDataEntryValue | null, max = 160) =>
  typeof value === 'string' ? value.trim().slice(0, max) : ''

export async function submitApplication(
  _: ServiceResult,
  formData: FormData,
): Promise<ServiceResult> {
  const nama = clean(formData.get('nama'), 100)
  const nik = clean(formData.get('nik'), 16)
  const jorongName = clean(formData.get('jorong'), 50) as JorongName
  const jenisSurat = clean(formData.get('jenisSurat'), 80) as JenisSurat
  const keperluan = clean(formData.get('keperluan'), 500)

  if (
    nama.length < 3 ||
    !/^\d{16}$/.test(nik) ||
    !allowedJorong.includes(jorongName) ||
    !allowedLetters.includes(jenisSurat) ||
    keperluan.length < 5
  ) {
    return {
      ok: false,
      message:
        'Periksa kembali nama, NIK 16 digit, jorong, jenis surat, dan keperluan.',
    }
  }

  const ticket = `PL-${new Date().getFullYear()}-${crypto.randomUUID().slice(0, 6).toUpperCase()}`

  await addApplication({
    kodeTiket: ticket,
    namaPemohon: nama,
    nik,
    jorong: jorongName,
    jenisSurat,
    keperluan,
    tanggalPengajuan: new Date().toISOString().slice(0, 10),
    status: 'Menunggu',
  })
  updateTag(CMS_CACHE_TAG)

  return {
    ok: true,
    message: 'Permohonan berhasil dikirim. Simpan kode tiket Anda.',
    ticket,
  }
}

export async function trackApplication(
  _: ServiceResult,
  formData: FormData,
): Promise<ServiceResult> {
  const ticket = clean(formData.get('ticket'), 30).toUpperCase()
  const nik = clean(formData.get('nik'), 16)

  if (!/^PL-\d{4}-[A-Z0-9]{6}$/.test(ticket) || !/^\d{16}$/.test(nik)) {
    return { ok: false, message: 'Masukkan kode tiket dan NIK yang valid.' }
  }

  const doc = await findApplication(ticket, nik)
  return doc
    ? {
        ok: true,
        message: `Permohonan ${doc.jenisSurat} ditemukan.`,
        ticket,
        status: doc.status,
      }
    : { ok: false, message: 'Permohonan tidak ditemukan.' }
}

const allowedReportCategories: ReportCategory[] = [
  'Infrastruktur',
  'Pelayanan',
  'Kebersihan & Lingkungan',
  'Sosial',
  'Usulan Pembangunan',
]

export async function submitCitizenReport(
  _: ServiceResult,
  formData: FormData,
): Promise<ServiceResult> {
  const namaPelapor = clean(formData.get('namaPelapor'), 100)
  const jorongName = clean(formData.get('jorong'), 50) as JorongName
  const kategori = clean(formData.get('kategori'), 40) as ReportCategory
  const pesan = clean(formData.get('pesan'), 800)

  if (
    namaPelapor.length < 3 ||
    !allowedJorong.includes(jorongName) ||
    !allowedReportCategories.includes(kategori) ||
    pesan.length < 10
  ) {
    return {
      ok: false,
      message:
        'Lengkapi nama pelapor (min. 3 karakter), jorong, kategori, dan uraian aspirasi (min. 10 karakter).',
    }
  }

  const kodeLaporan = `ASP-${new Date().getFullYear()}-${crypto.randomUUID().slice(0, 6).toUpperCase()}`

  await updateCmsData((data) => {
    data.reports.unshift({
      kodeLaporan,
      namaPelapor,
      jorong: jorongName,
      kategori,
      pesan,
      tanggal: new Date().toISOString().slice(0, 10),
      status: 'Diterima',
    })
  })
  updateTag(CMS_CACHE_TAG)

  return {
    ok: true,
    message:
      'Aspirasi/pengaduan Anda berhasil diterima dan diteruskan ke Pemerintah Nagari Padang Lua.',
    ticket: kodeLaporan,
  }
}
