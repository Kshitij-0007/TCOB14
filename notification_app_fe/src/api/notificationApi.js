const BASE_URL = import.meta.env.VITE_API_BASE_URL
const ACCESS_TOKEN = import.meta.env.VITE_ACCESS_TOKEN

export async function fetchNotifications({ limit = 10, page = 1, type = '' }) {
  const params = new URLSearchParams()

  params.append('limit', limit)
  params.append('page', page)

  if (type) {
    params.append('notification_type', type)
  }

  const response = await fetch(`${BASE_URL}/notifications?${params.toString()}`, {
    headers: {
      Authorization: `Bearer ${ACCESS_TOKEN}`
    }
  })

  if (!response.ok) {
    throw new Error(`Unable to fetch notifications. Status: ${response.status}`)
  }

  return response.json()
}