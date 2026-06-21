import { redirect } from 'next/navigation'
import { getSession } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { DashboardClient } from '@/components/dashboard-client'

export default async function DashboardPage() {
  const session = await getSession()
  if (!session?.id) {
    redirect('/auth/sign-in')
  }

  const subscription = await prisma.subscription.findFirst({
    where: { userId: session.id },
    orderBy: { createdAt: 'desc' },
  })

  return <DashboardClient email={session.email} subscription={subscription} />
}
