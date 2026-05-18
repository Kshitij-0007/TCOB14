import { useEffect, useState } from 'react'
import {
  Box,
  Container,
  Stack,
  TextField,
  Typography,
  Button,
  Alert
} from '@mui/material'
import NotificationCard from '../components/NotificationCard'
import StatusMessage from '../components/StatusMessage'
import { fetchNotifications } from '../api/notificationApi'
import { getTopPriorityNotifications } from '../utils/priority'

export default function PriorityNotifications() {
  const [notifications, setNotifications] = useState([])
  const [priorityLimit, setPriorityLimit] = useState(10)
  const [viewedIds, setViewedIds] = useState(() => {
    return JSON.parse(localStorage.getItem('viewed_notifications') || '[]')
  })

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function loadNotifications() {
    try {
      setLoading(true)
      setError('')

      const data = await fetchNotifications({ limit: 100, page: 1 })
      setNotifications(data.notifications || [])
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadNotifications()

    const intervalId = setInterval(loadNotifications, 30000)

    return () => clearInterval(intervalId)
  }, [])

  function markAsViewed(id) {
    const updated = [...new Set([...viewedIds, id])]
    setViewedIds(updated)
    localStorage.setItem('viewed_notifications', JSON.stringify(updated))
  }

  const unreadNotifications = notifications.filter(
    (notification) => !viewedIds.includes(notification.ID)
  )

  const priorityNotifications = getTopPriorityNotifications(
    unreadNotifications,
    priorityLimit
  )

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Stack spacing={3}>
        <Box>
          <Typography variant="h4" fontWeight={700}>
            Priority Inbox
          </Typography>

          <Typography color="text.secondary">
            Important unread notifications are ranked by type and recency.
          </Typography>
        </Box>

        <Alert severity="info">
          Priority order: Placement first, then Result, then Event. Newer notifications rank higher within the same type.
        </Alert>

        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
          <TextField
            label="Top N"
            type="number"
            value={priorityLimit}
            onChange={(e) => setPriorityLimit(Number(e.target.value))}
            inputProps={{ min: 1 }}
            fullWidth
          />

          <Button variant="contained" onClick={loadNotifications}>
            Refresh
          </Button>
        </Stack>

        <StatusMessage loading={loading} error={error} />

        <Stack spacing={2}>
          {priorityNotifications.map((notification) => (
            <NotificationCard
              key={notification.ID}
              notification={notification}
              viewed={viewedIds.includes(notification.ID)}
              onMarkViewed={markAsViewed}
            />
          ))}
        </Stack>

        {!loading && priorityNotifications.length === 0 && (
          <Alert severity="success">
            No unread priority notifications right now.
          </Alert>
        )}
      </Stack>
    </Container>
  )
}