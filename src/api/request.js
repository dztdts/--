import axios from 'axios'

const request = axios.create({
  baseURL: '/api',
  timeout: 5000
})

request.interceptors.request.use(config => config)
request.interceptors.response.use(
  response => response.data,
  error => Promise.reject(error)
)

export default request
