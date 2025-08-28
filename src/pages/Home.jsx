import Button from '@mui/material/Button'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import Stack from '@mui/material/Stack'
import Grid from '@mui/material/Grid'
import Paper from '@mui/material/Paper'
import Box from '@mui/material/Box'
import StarIcon from '@mui/icons-material/Star'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import heroImg from '../assets/freelancer-working-laptop-her-house.png';

function Home() {
  const navigate = useNavigate()
  const { t } = useTranslation()

  const handleLogin = () => {
    localStorage.setItem('isAuthenticated', 'true')
    navigate('/dashboard')
  }

  return (
    <Container maxWidth={false} sx={{ mt: { xs: 2, md: 3 }, px: { xs: 2, md: 5 } }}>
      <Paper
        elevation={0}
        sx={{
          p: { xs: 3, md: 6 },
          borderRadius: 4,
          background: 'linear-gradient(135deg, rgba(30,111,167,0.10) 0%, rgba(59,182,193,0.10) 100%)',
          border: '1px solid',
          borderColor: 'divider',
          minHeight: { md: '75vh' }
        }}
      >
        <Grid container spacing={{ xs: 4, md: 8 }} alignItems="center" minHeight={{ md: '70vh' }}>
          <Grid item xs={12} md={6} order={{ xs: 2, md: 2 }}>
            <Stack spacing={{ xs: 2.5, md: 4 }}>
              <Box sx={{ display: 'inline-flex', alignItems: 'center', px: 1.5, py: 0.75, borderRadius: 999, bgcolor: 'rgba(30,111,167,0.12)', color: 'primary.main', fontWeight: 700 }}>
                <StarIcon sx={{ fontSize: 18, mr: 1 }} /> {t('home.badge')}
              </Box>
              <Typography variant="h3" component="h1" sx={{ fontWeight: 900, letterSpacing: -0.5 }}>
                <Box component="span" sx={{
                  background: 'linear-gradient(90deg, #1e6fa7, #3bb6c1)',
                  WebkitBackgroundClip: 'text',
                  backgroundClip: 'text',
                  color: 'transparent'
                }}>
                  {t('home.title')}
                </Box>
              </Typography>
              <Typography variant="body1" color="text.secondary">
                {t('home.description')}
              </Typography>
              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} alignItems="flex-start">
                <Button variant="contained" size="large" onClick={handleLogin} endIcon={<ArrowForwardIcon />} sx={{ px: 3 }}>
                  {t('home.login')}
                </Button>
              </Stack>
            </Stack>
          </Grid>
          <Grid item xs={12} md={6} order={{ xs: 1, md: 1 }}>
            <Box
              sx={{
                width: '100%',
                height: { xs: 320, sm: 440, md: 560 },
                border: '1px solid',
                borderColor: 'divider',
                borderRadius: 4,
                overflow: 'hidden',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'text.secondary',
                textAlign: 'center',
                position: 'relative',
                boxShadow: '0 10px 30px rgba(30,111,167,0.12)'
              }}
            >
              <img
                  src={heroImg}
                  alt="Learning Platform"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
              <Box
                sx={{
                  position: 'absolute',
                  left: 16,
                  bottom: 16,
                  px: 1.5,
                  py: 0.75,
                  bgcolor: 'rgba(30,111,167,0.85)',
                  color: '#fff',
                  borderRadius: 1.5,
                  backdropFilter: 'blur(2px)'
                }}
              >
                <Typography variant="caption" sx={{ letterSpacing: 0.2 }}>{t('home.imageBadge')}</Typography>
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Paper>
    </Container>
  )
}

export default Home


