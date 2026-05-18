import {
  Card,
  CardContent,
  Typography,
  Chip,
  Stack,
  Button
} from '@mui/material'

function getChipColor(type) {
  const value = type?.toLowerCase()

  if (value === 'placement') return 'success'
  if (value === 'result') return 'primary'
  if (value === 'event') return 'warning'

  return 'default'
}

export default function NotificationCard({ notification, viewed, onMarkViewed }) {
  return (
    <Card
      variant="outlined"
      sx={{
        borderRadius: 3,
        borderColor: viewed ? 'divider' : 'primary.main',
        backgroundColor: viewed ? 'background.paper' : '#f4f8ff'
      }}
    >
      <CardContent>
        <Stack spacing={1.5}>
          <Stack direction="row" justifyContent="space-between" alignItems="center">
            <Chip
              label={notification.Type}
              color={getChipColor(notification.Type)}
              size="small"
            />

            <Chip
              label={viewed ? 'Viewed' : 'New'}
              color={viewed ? 'default' : 'error'}
              size="small"
              variant={viewed ? 'outlined' : 'filled'}
            />
          </Stack>

          <Typography variant="h6">
            {notification.Message}
          </Typography>

          <Typography variant="body2" color="text.secondary">
            {new Date(notification.Timestamp).toLocaleString()}
          </Typography>

          {!viewed && (
            <Button
              size="small"
              variant="outlined"
              onClick={() => onMarkViewed(notification.ID)}
            >
              Mark as viewed
            </Button>
          )}
        </Stack>
      </CardContent>
    </Card>
  )
}