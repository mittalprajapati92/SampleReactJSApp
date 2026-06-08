/* eslint-disable prettier/prettier */

export const login = (user) => {
  const token = `fake-jwt-token-${Date.now()}`

  const expiry = Date.now() + 60 * 60 * 1000

  localStorage.setItem('token', token)
  localStorage.setItem('tokenExpiry', expiry)
  localStorage.setItem('user', JSON.stringify(user))
}

export const isTokenValid = () => {
  const expiry = localStorage.getItem('tokenExpiry')

  if (!expiry) {
    return false
  }

  return Date.now() < Number(expiry)
}

export const getUser = () => {
  const user = localStorage.getItem('user')
  return user ? JSON.parse(user) : null
}


export const isLoggedIn = () => {
  return getUser() !== null && isTokenValid()
}

export const getRole = () => {
  const user = getUser()
  return user ? user.role : null
}

export const logout = () => {
  localStorage.removeItem('user')
  localStorage.removeItem('token')
  localStorage.removeItem('tokenExpiry')
}

