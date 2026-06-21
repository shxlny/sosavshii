import { NextResponse } from 'next/server'
import { getSession } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { add3xUiClient, add3xUiClientToAllInbounds } from '@/lib/xui'

export async function POST(request: Request) {
  const session = await getSession()
  if (!session?.id || !session.email) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { plan } = await request.json()
  const expiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)

  try {
    // Создаем клиентов во всех инбундах
    const xuiClients = await add3xUiClientToAllInbounds({
      email: session.email,
      expiryTime: expiresAt.getTime(),
    })

    if (!xuiClients.length) {
      return NextResponse.json({ error: 'Не удалось создать клиента ни в одном inbound' }, { status: 502 })
    }

    // Создаем подписку с первым ключом, но храним информацию о всех ключах
    const firstClient = xuiClients[0]
    const allVpnKeys = xuiClients.map(client => client.vpnKey).join('|')
    
    const subscription = await prisma.subscription.create({
      data: {
        userId: session.id,
        plan: plan || 'Pro 30 дней',
        status: 'ACTIVE',
        startedAt: new Date(),
        expiresAt,
        vpnKey: firstClient.vpnKey,
        allVpnKeys, // Сохраняем все ключи
        clientUuid: firstClient.clientId,
        inboundIds: JSON.stringify(xuiClients.map(client => client.inboundId)),
        paymentReference: `mock_${Date.now()}`,
      },
    })

    return NextResponse.json({
      subscription,
      allClients: xuiClients
    })
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: 'Не удалось создать клиента в 3x-ui' }, { status: 500 })
  }
}
