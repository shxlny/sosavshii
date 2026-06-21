import { randomUUID } from 'crypto'

// Импортируем библиотеку 3xui-api-client
const ThreeXUI = require('3xui-api-client')

function getBaseUrl() {
  const url = process.env.XUI_BASE_URL
  if (!url) throw new Error('XUI_BASE_URL is not configured')
  const normalized = url.replace(/\/$/, '')
  return /^https?:\/\//i.test(normalized) ? normalized : `https://${normalized}`
}

function getSubscriptionBaseUrl() {
  const url = process.env.XUI_SUB_BASE_URL || process.env.XUI_PUBLIC_BASE_URL
  if (url) {
    const normalized = url.replace(/\/$/, '')
    return /^https?:\/\//i.test(normalized) ? normalized : `https://${normalized}`
  }

  const apiUrl = getBaseUrl()
  return apiUrl.replace(/\/[^/]+$/, '')
}

function buildSubscriptionUrl(subId: string) {
  return `${getSubscriptionBaseUrl()}/sub/${subId}`
}

// Создаем клиент с использованием API токена
const client = new ThreeXUI(getBaseUrl(), {
  token: process.env.XUI_API_TOKEN
})

export async function xuiLogin() {
  try {
    // Библиотека автоматически обрабатывает аутентификацию
    await client.login()
    console.log('Successfully authenticated with API token')
    return { success: true }
  } catch (error) {
    console.error('Login error:', error)
    throw error
  }
}

export async function add3xUiClient({ email, inboundId, expiryTime }) {
  try {
    const clientId = randomUUID()
    const subId = randomUUID().replace(/-/g, '').slice(0, 16)

    const result = await client.addModernClient({
      inboundIds: [parseInt(inboundId)],
      client: {
        id: clientId,
        email,
        expiryTime,
        enable: true,
        limitIp: 0,
        totalGB: 0,
        subId,
        tgId: 0,
        reset: 0,
        flow: 'xtls-rprx-vision',
      }
    })

    if (!result?.success) {
      throw new Error(`Failed to add client: ${result?.msg || 'Unknown error'}`)
    }

    const vpnKey = buildSubscriptionUrl(subId)

    return {
      clientId,
      subId,
      vpnKey,
      raw: result
    }
  } catch (error) {
    console.error('Error in add3xUiClient:', error)
    throw error
  }
}

export async function add3xUiClientToAllInbounds({ email, expiryTime }: { email: string, expiryTime: number }) {
  try {
    const inboundsResponse = await client.getInbounds()
    const inboundsList = inboundsResponse.obj || []
    console.log(`Found ${inboundsList.length} inbounds.`)

    const inboundIds = process.env.XUI_INBOUND_IDS ? JSON.parse(process.env.XUI_INBOUND_IDS) : ['1']
    console.log('Using inbound IDs:', inboundIds)

    const selectedInbounds = inboundsList.filter((i: any) => inboundIds.includes(String(i.id)))

    if (selectedInbounds.length === 0) {
      throw new Error(`No matching inbounds found for XUI_INBOUND_IDS=${JSON.stringify(inboundIds)}`)
    }

    const clientId = randomUUID()
    const subId = randomUUID().replace(/-/g, '').slice(0, 16)

    const result = await client.addModernClient({
      inboundIds: selectedInbounds.map((inbound: any) => inbound.id),
      client: {
        id: clientId,
        email,
        enable: true,
        limitIp: 0,
        totalGB: 0,
        expiryTime,
        subId,
        tgId: 0,
        reset: 0,
        flow: 'xtls-rprx-vision',
      }
    })

    if (!result?.success) {
      throw new Error(`Failed to add client to inbounds: ${result?.msg || 'Unknown error'}`)
    }

    const subscriptionLink = buildSubscriptionUrl(subId)

    const results = selectedInbounds.map((inboundInfo: any) => ({
      inboundId: String(inboundInfo.id),
      clientId,
      subId,
      vpnKey: subscriptionLink,
      raw: result
    }))

    console.log('All clients added successfully:', results)
    return results
  } catch (error) {
    console.error('Error in add3xUiClientToAllInbounds:', error)
    throw error
  }
}