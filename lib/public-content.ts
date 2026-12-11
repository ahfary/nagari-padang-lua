import { getPublicCmsData } from './cms-store'
import type { PublicContentDoc } from './cms-types'

export type { PublicContentDoc, PublicContentCategory } from './cms-types'

export async function getPublicContent(): Promise<{ docs: PublicContentDoc[] }> {
  const { berita } = await getPublicCmsData()
  return { docs: berita }
}
