import { redirect } from 'next/navigation'
import { getSession } from '@/lib/auth'
import { LandingPage } from '@/components/landing-page'

export default async function HomePage() {
  const session = await getSession()
  if (session?.id) {
    redirect('/dashboard')
  }

  return <LandingPage />
}
