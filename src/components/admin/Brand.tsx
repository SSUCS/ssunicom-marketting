'use client'

import { useEffect, useRef } from 'react'
import { useAuth } from '@payloadcms/ui'
import posthog from 'posthog-js'

import { LogoMark } from '@/components/layout/Logo'

type StaffUser = {
  id?: number | string
  email?: string | null
  name?: string | null
  role?: string | null
}

export function Logo() {
  const { user } = useAuth<StaffUser>()
  const identifiedUserId = useRef<string | null>(null)

  useEffect(() => {
    const userId = user?.id

    if (!user || userId === undefined || userId === null) {
      if (identifiedUserId.current) {
        posthog.reset()
        identifiedUserId.current = null
      }
      return
    }

    const distinctId = String(userId)
    if (identifiedUserId.current === distinctId) return

    if (identifiedUserId.current) posthog.reset()

    posthog.identify(distinctId, {
      email: user.email ?? undefined,
      name: user.name ?? undefined,
      role: user.role ?? undefined,
    })
    identifiedUserId.current = distinctId
  }, [user?.email, user?.id, user?.name, user?.role])

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
      <div style={{ width: 48, display: 'flex' }}>
        <LogoMark className="ssu-admin-mark" />
      </div>
      <span style={{ fontWeight: 700, fontSize: 22, letterSpacing: '-0.01em' }}>SSUCS</span>
    </div>
  )
}

export function Icon() {
  return (
    <div style={{ width: '100%', height: '100%', minWidth: 18, maxWidth: 36, display: 'flex', alignItems: 'center' }}>
      <LogoMark className="ssu-admin-mark" />
    </div>
  )
}
