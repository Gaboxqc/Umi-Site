import axios from 'axios'

// The one Axios instance for gabox-api. Services use it; components never do.
// gabox-api runs on Vercel functions, so a first request can be slow: the
// timeout leaves room for a cold start, and the forms say so while they wait.
export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 30_000,
})
