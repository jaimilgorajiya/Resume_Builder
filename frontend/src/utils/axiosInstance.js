import axios from "axios";
import { BASE_URL } from "./apiPaths";

const axiosInstance = axios.create({
    baseURL : BASE_URL,
    timeout: 30000,  // ✅ Increased from 10s to 30s for better reliability
    headers: {
        'Content-Type' : 'application/json',
        Accept: 'application/json',
    }
})

// Request Interceptor
axiosInstance.interceptors.request.use(
    (config) => {
        const accessToken = localStorage.getItem('token')
        if(accessToken){
            config.headers.Authorization = `Bearer ${accessToken}`
        }
        return config;
    },
    (error) => {
        return Promise.reject(error)
    }
)

// Response
axiosInstance.interceptors.response.use(
    (response) => {
        return response;
    },
    (error) => {
        if(error.response){
            if(error.response.status === 401 && !error.config.url.includes('/login')){
                window.location.href = '/'
            }
            else if(error.response.status === 500){
                console.error('Server Error')
            }
            else if(error.code === "ECONNABORTED"){
                console.error('Request timeout')
            }
            return Promise.reject(error)
        }
    }
)

export default axiosInstance;