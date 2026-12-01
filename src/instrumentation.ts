/** Runs once when the server starts. Warns in development when PostHog is not configured. */
export function register() {
  if (process.env.NEXT_RUNTIME !== 'nodejs') return

  const token = process.env.NEXT_PUBLIC_POSTHOG_KEY?.trim()
  const host = process.env.NEXT_PUBLIC_POSTHOG_HOST?.trim()

  if ((!token || !host) && process.env.NODE_ENV !== 'production') {
    const missingVariable = token ? 'NEXT_PUBLIC_POSTHOG_HOST' : 'NEXT_PUBLIC_POSTHOG_KEY'
    console.warn(
      `${missingVariable} is not set, so server logs are not sent to PostHog. Add it to .env.local to enable them.`,
    )
  }
}
