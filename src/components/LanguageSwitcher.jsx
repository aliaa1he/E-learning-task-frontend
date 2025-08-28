import Button from '@mui/material/Button'
import Box from '@mui/material/Box'
import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'

function LanguageSwitcher() {
  const { i18n } = useTranslation()
  const current = i18n.language || 'en'

  useEffect(() => {
    const saved = localStorage.getItem('lang')
    if (saved && saved !== current) {
      i18n.changeLanguage(saved)
      document.documentElement.setAttribute('dir', saved === 'ar' ? 'rtl' : 'ltr')
    } else {
      document.documentElement.setAttribute('dir', current === 'ar' ? 'rtl' : 'ltr')
    }
  }, [])

  const toggle = () => {
    const next = current === 'ar' ? 'en' : 'ar'
    i18n.changeLanguage(next)
    localStorage.setItem('lang', next)
    document.documentElement.setAttribute('dir', next === 'ar' ? 'rtl' : 'ltr')
  }

  return (
    <Box sx={{ position: 'fixed', right: 16, bottom: 16, zIndex: 2000 }}>
      <Button variant="contained" color="secondary" onClick={toggle} sx={{ textTransform: 'none' }}>
        {current === 'ar' ? 'English' : 'العربية'}
      </Button>
    </Box>
  )
}

export default LanguageSwitcher


