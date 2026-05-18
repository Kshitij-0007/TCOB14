import { Alert, CircularProgress, Stack } from '@mui/material'

export default function StatusMessage({ loading, error }) {
  if (loading) {
    return (
      <Stack alignItems="center" sx={{ mt: 5 }}>
        <CircularProgress />
      </Stack>
    )
  }

  if (error) {
    return (
      <Alert severity="error" sx={{ mt: 3 }}>
        {error}
      </Alert>
    )
  }

  return null
}