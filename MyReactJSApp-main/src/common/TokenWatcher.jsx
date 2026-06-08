/* eslint-disable prettier/prettier */
import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { logout } from '../auth'


const TokenWatcher = () => {
    const navigate = useNavigate()

    useEffect(() => {
        const interval = setInterval(() => {
            const expiry = localStorage.getItem('tokenExpiry')

            if (expiry && Date.now() > Number(expiry)) {
                logout()
                navigate('/login')
            }
        }, 1000)

        return () => clearInterval(interval)
    }, [navigate])

    return null
}

export default TokenWatcher
