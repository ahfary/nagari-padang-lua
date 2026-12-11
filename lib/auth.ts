import crypto from 'node:crypto'
import fs from 'node:fs/promises'
import path from 'node:path'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { readCmsDataUncached, verifyPassword } from './cms-store'
import type { AdminRole } from './cms-types'

const SESSION_COOKIE_NAME = 'nagari_admin_session'
const SESSION_TTL_SECONDS = 60 * 60 * 24 // 24 hours
const DATA_DIR = path.join(process.cwd(), 'data')
const SECRET_FILE_PATH = path.join(DATA_DIR, '.session-secret')

export type AdminSession = {
  userId: string
  username: string
  name: string
  role: AdminRole
  exp: number
}

let cachedSecret: string | null = null

async function getSessionSecret(): Promise<string> {
  if (process.env.ADMIN_SESSION_SECRET) {
    return process.env.ADMIN_SESSION_SECRET
  }
  if (cachedSecret) {
    return cachedSecret
  }
  await fs.mkdir(DATA_DIR, { recursive: true })
  try {
    const existing = (await fs.readFile(SECRET_FILE_PATH, 'utf8')).trim()
    if (existing.length >= 32) {
      cachedSecret = existing
      return existing
    }
  } catch {
    // Will generate below
  }
  const generated = crypto.randomBytes(32).toString('hex')
  await fs.writeFile(SECRET_FILE_PATH, generated, 'utf8')
  cachedSecret = generated
  return generated
}

function signPayload(encodedPayload: string, secret: string): string {
  return crypto
    .createHmac('sha256', secret)
    .update(encodedPayload)
    .digest('base64url')
}

async function encodeSession(session: AdminSession): Promise<string> {
  const secret = await getSessionSecret()
  const payload = Buffer.from(JSON.stringify(session), 'utf8').toString(
    'base64url',
  )
  const signature = signPayload(payload, secret)
  return `${payload}.${signature}`
}

async function decodeSession(token: string): Promise<AdminSession | null> {
  const parts = token.split('.')
  if (parts.length !== 2) {
    return null
  }
  const [payload, signature] = parts
  if (!payload || !signature) {
    return null
  }
  const secret = await getSessionSecret()
  const expectedSig = signPayload(payload, secret)
  const sigBuf = Buffer.from(signature, 'utf8')
  const expBuf = Buffer.from(expectedSig, 'utf8')
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return null
  }

  try {
    const parsed = JSON.parse(
      Buffer.from(payload, 'base64url').toString('utf8'),
    ) as AdminSession
    if (
      !parsed.userId ||
      !parsed.username ||
      typeof parsed.exp !== 'number' ||
      parsed.exp < Date.now()
    ) {
      return null
    }
    return parsed
  } catch {
    return null
  }
}

export async function authenticateAdmin(username: string, password: string) {
  const normalized = username.trim().toLowerCase()
  const data = await readCmsDataUncached()
  const account = data.admins.find(
    (item) => item.username.toLowerCase() === normalized,
  )
  if (!account) {
    return null
  }
  const ok = verifyPassword(password, account.passwordSalt, account.passwordHash)
  if (!ok) {
    return null
  }
  return account
}

export async function createAdminSession(account: {
  id: string
  username: string
  name: string
  role: AdminRole
}): Promise<void> {
  const session: AdminSession = {
    userId: account.id,
    username: account.username,
    name: account.name,
    role: account.role,
    exp: Date.now() + SESSION_TTL_SECONDS * 1000,
  }
  const token = await encodeSession(session)
  const cookieStore = await cookies()
  cookieStore.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.ADMIN_COOKIE_SECURE === 'true',
    path: '/',
    maxAge: SESSION_TTL_SECONDS,
  })
}

export async function clearAdminSession(): Promise<void> {
  const cookieStore = await cookies()
  cookieStore.delete(SESSION_COOKIE_NAME)
}

export async function getAdminSession(): Promise<AdminSession | null> {
  const cookieStore = await cookies()
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value
  if (!token) {
    return null
  }
  const session = await decodeSession(token)
  if (!session) {
    return null
  }
  const data = await readCmsDataUncached()
  const account = data.admins.find((item) => item.id === session.userId)
  if (!account) {
    return null
  }
  return {
    userId: account.id,
    username: account.username,
    name: account.name,
    role: account.role,
    exp: session.exp,
  }
}

export async function requireAdminSession(): Promise<AdminSession> {
  const session = await getAdminSession()
  if (!session) {
    redirect('/admin/login')
  }
  return session
}
