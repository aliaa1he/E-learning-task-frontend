import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

function requireAuth(Component) {
  function Protected(props) {
    const navigate = useNavigate()

    useEffect(() => {
      const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true'
      if (!isAuthenticated) {
        navigate('/')
      }
    }, [navigate])

    return <Component {...props} />
  }

  return Protected
}

export default requireAuth


