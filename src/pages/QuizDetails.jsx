import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import Paper from '@mui/material/Paper'
import Stack from '@mui/material/Stack'
import Button from '@mui/material/Button'
import Divider from '@mui/material/Divider'
import Chip from '@mui/material/Chip'
import Skeleton from '@mui/material/Skeleton'
import Box from '@mui/material/Box'

function QuizDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch(`http://localhost:3000/api/quizzes/getQuizById/${id}`)
        if (!res.ok) throw new Error('Failed to load quiz')
        const json = await res.json()
        setData(json)
      } catch {
        setError('Unable to load quiz.')
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [id])

  if (loading) {
    return (
      <Container maxWidth="md" sx={{ py: 6 }}>
        <Paper elevation={0} sx={{ p: { xs: 2, md: 3 }, borderRadius: 3 }}>
          <Stack spacing={2}>
            <Skeleton variant="text" height={40} />
            <Skeleton variant="text" width="60%" />
            <Skeleton variant="rectangular" height={180} />
          </Stack>
        </Paper>
      </Container>
    )
  }

  if (error) {
    return (
      <Container maxWidth="md" sx={{ py: 6 }}>
        <Typography color="error">{error}</Typography>
        <Button sx={{ mt: 2 }} onClick={() => navigate(-1)}>Go back</Button>
      </Container>
    )
  }

  return (
    <Container maxWidth="md" sx={{ py: 6 }}>
      <Paper elevation={0} sx={{ p: { xs: 3, md: 4 }, borderRadius: 3, border: '1px solid', borderColor: 'divider' }}>
        <Stack spacing={2}>
          <Stack direction="row" spacing={1} alignItems="center">
            <Box sx={{ width: 6, height: 28, bgcolor: 'secondary.main', borderRadius: 1 }} />
            <Typography variant="h5" sx={{ color: 'secondary.main', fontWeight: 700 }}>Quiz</Typography>
          </Stack>
          <Typography variant="h4" sx={{ fontWeight: 800, letterSpacing: -0.3 }}>
            {data?.title || 'Quiz'}
          </Typography>
          <Stack direction="row" spacing={1} alignItems="center" sx={{ flexWrap: 'wrap' }}>
            {data?.type && <Chip label={`Type: ${data.type}`} variant="outlined" />}
            {data?.date && <Chip label={`Date: ${new Date(data.date).toLocaleString()}`} variant="outlined" />}
            {Array.isArray(data?.questions) && <Chip label={`${data.questions.length} questions`} variant="outlined" />}
          </Stack>
          <Divider />
          {Array.isArray(data?.questions) && data.questions.length > 0 && (
            <Stack spacing={1.5}>
              <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>Questions</Typography>
              <ul style={{ margin: 0, paddingLeft: 18 }}>
                {data.questions.map((q, idx) => (
                  <li key={idx} style={{ marginBottom: 6 }}>{q}</li>
                ))}
              </ul>
            </Stack>
          )}
          <Stack direction="row" spacing={2} sx={{ pt: 1 }}>
            <Button variant="contained" color="primary" onClick={() => navigate(-1)}>Back</Button>
            <Button variant="outlined" onClick={() => navigate('/dashboard')}>Dashboard</Button>
          </Stack>
        </Stack>
      </Paper>
    </Container>
  )
}

export default QuizDetails


