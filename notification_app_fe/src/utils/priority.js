const priorityWeight = {
  placement: 3,
  result: 2,
  event: 1
}

export function getPriorityScore(notification) {
  const type = notification.Type?.toLowerCase()
  const weight = priorityWeight[type] || 0
  const timestamp = new Date(notification.Timestamp).getTime()

  return weight * 10000000000000 + timestamp
}

export function getTopPriorityNotifications(notifications, limit = 10) {
  return [...notifications]
    .sort((a, b) => getPriorityScore(b) - getPriorityScore(a))
    .slice(0, limit)
}