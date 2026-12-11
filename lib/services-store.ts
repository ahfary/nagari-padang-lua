import { readCmsDataUncached, updateCmsData } from './cms-store'
import type {
  ApplicationStatus,
  JenisSurat,
  JorongName,
  ServiceApplication,
} from './cms-types'

export type { ApplicationStatus, JenisSurat, JorongName, ServiceApplication }

export async function listApplications(): Promise<ServiceApplication[]> {
  const data = await readCmsDataUncached()
  return data.applications
}

export async function addApplication(entry: ServiceApplication): Promise<void> {
  await updateCmsData((data) => {
    data.applications.unshift(entry)
  })
}

export async function findApplication(
  ticket: string,
  nik: string,
): Promise<ServiceApplication | undefined> {
  const data = await readCmsDataUncached()
  return data.applications.find(
    (item) => item.kodeTiket === ticket && item.nik === nik,
  )
}

export async function updateApplicationStatus(
  ticket: string,
  status: ApplicationStatus,
): Promise<boolean> {
  return updateCmsData((data) => {
    const target = data.applications.find((item) => item.kodeTiket === ticket)
    if (!target) {
      return false
    }
    target.status = status
    return true
  })
}

export async function deleteApplication(ticket: string): Promise<boolean> {
  return updateCmsData((data) => {
    const initialLength = data.applications.length
    data.applications = data.applications.filter(
      (item) => item.kodeTiket !== ticket,
    )
    return data.applications.length < initialLength
  })
}
