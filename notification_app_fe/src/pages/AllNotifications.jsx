import { useEffect, useState } from 'react'
import {
  Box,
  Container,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  TextField,
  Typography,
  Button
} from '@mui/material'
import NotificationCard from '../components/NotificationCard'
import StatusMessage from '../components/StatusMessage'
import { fetchNotifications } from '../api/notificationApi'

export default function AllNotifications() {
  const [notifications, setNotifications] = useState([])
  const [viewedIds, setViewedIds] = useState(() => {
    return JSON.parse(localStorage.getItem('viewed_notifications') || '[]')
  })

  const [limit, setLimit] = useState(10)
  const [page, setPage] = useState(1)
  const [type, setType] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function loadNotifications() {
    try {
      setLoading(true)
      setError('')

      const data = await fetchNotifications({ limit, page, type })
      setNotifications(data.notifications || [])
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadNotifications()
  }, [limit, page, type])

  function markAsViewed(id) {
    const updated = [...new Set([...viewedIds, id])]
    setViewedIds(updated)
    localStorage.setItem('viewed_notifications', JSON.stringify(updated))
  }

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Stack spacing={3}>
        <Box>
          <Typography variant="h4" fontWeight={700}>
            All Notifications
          </Typography>

          <Typography color="text.secondary">
            View campus updates for placements, results and events.
          </Typography>
        </Box>

        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
          <TextField
            label="Limit"
            type="number"
            value={limit}
            onChange={(e) => setLimit(Number(e.target.value))}
            inputProps={{ min: 1 }}
            fullWidth
          />

          <TextField
            label="Page"
            type="number"
            value={page}
            onChange={(e) => setPage(Number(e.target.value))}
            inputProps={{ min: 1 }}
            fullWidth
          />

          <FormControl fullWidth>
            <InputLabel>Type</InputLabel>
            <Select
              value={type}
              label="Type"
              onChange={(e) => setType(e.target.value)}
            >
              <MenuItem value="">All</MenuItem>
              <MenuItem value="event">Event</MenuItem>
              <MenuItem value="result">Result</MenuItem>
              <MenuItem value="placement">Placement</MenuItem>
            </Select>
          </FormControl>
        </Stack>

        <Button variant="contained" onClick={loadNotifications}>
          Refresh
        </Button>

        <StatusMessage loading={loading} error={error} />

        <Stack spacing={2}>
          {notifications.map((notification) => (
            <NotificationCard
              key={notification.ID}
              notification={notification}
              viewed={viewedIds.includes(notification.ID)}
              onMarkViewed={markAsViewed}
            />
          ))}
        </Stack>
      </Stack>
    </Container>
  )
}