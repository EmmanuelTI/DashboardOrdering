export const isTokenExpired = () => {
  const expiresAt = localStorage.getItem('expiresAt')
  if (!expiresAt) return true
  return Date.now() > parseInt(expiresAt)
}