import { AppBar, Toolbar, Typography, Button, Stack } from '@mui/material'
import { Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <AppBar position="sticky">
      <Toolbar sx={{ justifyContent: 'space-between' }}>
        <Typography variant="h6">
          Campus Notifications
        </Typography>

        <Stack direction="row" spacing={1}>
          <Button color="inherit" component={Link} to="/">
            All
          </Button>

          <Button color="inherit" component={Link} to="/priority">
            Priority
          </Button>
        </Stack>
      </Toolbar>
    </AppBar>
  )
}