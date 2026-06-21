import { randomUUID } from 'crypto'
import https from 'https'

type LoginResponse = {
  success?: boolean
  msg?: string
}

type AddClientArgs = {
  email: string
  inboundId: string
  expiryTime: number
}

function getBaseUrl() {
  const url = process.env.XUI_BASE_URL
  if (!url) throw new Error('XUI_BASE_URL is not configured')
  return url.replace(/\/$/, '')
}

export async function xuiLogin() {
  try {
    const username = process.env.XUI_USERNAME
    const password = process.env.XUI_PASSWORD
    
    console.log('Attempting login with:', {
      baseUrl: getBaseUrl(),
      username,
      password: '***' // Не выводим пароль в логи
    })
    
    // Создаем кастомный fetch для работы с самоподписанными сертификатами
    const { default: fetch } = require('node-fetch')
    
    // Добавляем https:// к URL
    const url = `https://${getBaseUrl()}/login`
    
    // Создаем данные в формате application/x-www-form-urlencoded
    const formData = new URLSearchParams()
    formData.append('username', username)
    formData.append('password', password)
    
    console.log('Attempting to login to:', url)
    console.log('With credentials:', { username, password })
    
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
        'Authorization': `Bearer ${process.env.XUI_API_TOKEN}`
      },
      body: JSON.stringify({
        username,
        password
      }),
      // Добавляем опции для работы с HTTPS и самоподписанными сертификатами
      agent: new https.Agent({
        rejectUnauthorized: false,
        secureOptions: require('constants').SSL_OP_NO_TLSv1_2
      }),
      // Добавляем дополнительные опции для обхода проверки SSL
      timeout: 30000,
      compress: false
    })

    if (!response.ok) {
      const errorData = await response.text()
      console.error(`Login failed with status ${response.status}:`, errorData)
      throw new Error(`3x-ui login failed with status ${response.status}: ${errorData}`)
    }

    const data = (await response.json()) as LoginResponse
    const cookie = response.headers.get('set-cookie')

    if (!data.success) {
      throw new Error(`Login failed: ${data.msg || 'Unknown error'}`)
    }

    if (!cookie) {
      throw new Error('No auth cookie received')
    }

    return { data, cookie }
  } catch (error) {
    console.error('Login error:', error)
    throw error
  }
}

export async function add3xUiClient({ email, inboundId, expiryTime }: AddClientArgs) {
  try {
    const { cookie } = await xuiLogin()
    if (!cookie) throw new Error('3x-ui auth cookie missing')

    const clientId = randomUUID()
    const payload = {
      id: inboundId,
      settings: JSON.stringify({
        clients: [
          {
            id: clientId,
            email,
            enable: true,
            expiryTime,
            flow: 'xtls-rprx-vision',
            limitIp: 0,
            totalGB: 0,
            subId: randomUUID().replace(/-/g, '').slice(0, 16),
            tgId: '',
            reset: 0,
          },
        ],
      }),
    }

    console.log('Adding client payload:', payload)

    // Добавляем https:// к URL
    const url = `https://${getBaseUrl()}/panel/api/inbounds/addClient`
    
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Cookie: cookie,
      },
      body: JSON.stringify(payload),
      // Добавляем опции для работы с HTTPS и самоподписанными сертификатами
      agent: new https.Agent({
        rejectUnauthorized: false,
        secureOptions: require('constants').SSL_OP_NO_TLSv1_2
      }),
      // Добавляем дополнительные опции для обхода проверки SSL
      timeout: 30000,
      compress: false
    })

    if (!response.ok) {
      const errorData = await response.text()
      console.error(`Add client failed with status ${response.status}:`, errorData)
      throw new Error(`3x-ui addClient failed with status ${response.status}: ${errorData}`)
    }

    const responseData = await response.json()
    console.log('Client added successfully:', responseData)

    const vpnKey = `vless://${clientId}@your-server:443?encryption=none&security=reality&type=tcp#${encodeURIComponent(email)}`

    return {
      clientId,
      vpnKey,
      raw: responseData,
    }
  } catch (error) {
    console.error('Error in add3xUiClient:', error)
    throw error
  }
}

export async function add3xUiClientToAllInbounds({ email, expiryTime }: { email: string; expiryTime: number }) {
  try {
    const { cookie } = await xuiLogin()
    if (!cookie) throw new Error('3x-ui auth cookie missing')

    // Получаем список всех инбундов
    console.log('Fetching inbounds list...')
    // Добавляем https:// к URL
    const inboundsUrl = `https://${getBaseUrl()}/panel/api/inbounds/list`
    
    const inboundsResponse = await fetch(inboundsUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Cookie: cookie,
      },
      body: JSON.stringify({}),
      // Добавляем опции для работы с HTTPS и самоподписанными сертификатами
      agent: new https.Agent({
        rejectUnauthorized: false,
        secureOptions: require('constants').SSL_OP_NO_TLSv1_2
      }),
      // Добавляем дополнительные опции для обхода проверки SSL
      timeout: 30000,
      compress: false
    })

    if (!inboundsResponse.ok) {
      const errorData = await inboundsResponse.text()
      console.error(`Get inbounds failed with status ${inboundsResponse.status}:`, errorData)
      throw new Error(`3x-ui getInbounds failed with status ${inboundsResponse.status}: ${errorData}`)
    }

    const inboundsData = await inboundsResponse.json()
    console.log('Inbounds data:', inboundsData)

    const inboundIds = process.env.XUI_INBOUND_IDS ? JSON.parse(process.env.XUI_INBOUND_IDS) : ['1']
    console.log('Using inbound IDs:', inboundIds)

    const results = []

    for (const inboundId of inboundIds) {
      try {
        console.log(`Adding client to inbound ${inboundId}...`)
        const clientId = randomUUID()
        const payload = {
          id: inboundId,
          settings: JSON.stringify({
            clients: [
              {
                id: clientId,
                email,
                enable: true,
                expiryTime,
                flow: 'xtls-rprx-vision',
                limitIp: 0,
                totalGB: 0,
                subId: randomUUID().replace(/-/g, '').slice(0, 16),
                tgId: '',
                reset: 0,
              },
            ],
          }),
        }

        console.log('Payload:', payload)

        // Добавляем https:// к URL
        const url = `https://${getBaseUrl()}/panel/api/inbounds/addClient`
        
        const response = await fetch(url, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Cookie: cookie,
          },
          body: JSON.stringify(payload),
        })

        if (!response.ok) {
          const errorData = await response.text()
          console.error(`Add client failed with status ${response.status} for inbound ${inboundId}:`, errorData)
          throw new Error(`3x-ui addClient failed for inbound ${inboundId} with status ${response.status}: ${errorData}`)
        }

        const responseData = await response.json()
        console.log(`Client added successfully to inbound ${inboundId}:`, responseData)

        const vpnKey = `vless://${clientId}@your-server:443?encryption=none&security=reality&type=tcp#${encodeURIComponent(email)}`
        console.log(`Generated VPN key for inbound ${inboundId}:`, vpnKey)

        results.push({
          inboundId,
          clientId,
          vpnKey,
          raw: responseData,
        })
      } catch (error) {
        console.error(`Error adding client to inbound ${inboundId}:`, error)
        throw error
      }
    }

    console.log('All clients added successfully:', results)
    return results
  } catch (error) {
    console.error('Error in add3xUiClientToAllInbounds:', error)
    throw error
  }
}
