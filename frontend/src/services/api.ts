import axios from 'axios'

export const api = axios.create({
    baseURL: '/api',
    withCredentials: true
})

export function getApiErrorMessage(
  err: unknown,
  fallback = 'Something went wrong'
): string {
  if (axios.isAxiosError(err)) {
    return err.response?.data?.message
      || err.message
      || fallback
  }

  return fallback
}