import axios, { type AxiosInstance, type AxiosRequestConfig, type AxiosResponse, type AxiosError } from 'axios'

interface ApiError {
  message: string
  status?: number
  code?: string
}

class AxiosWrapper {
  private instance: AxiosInstance
  private authToken: string | null = null // In-memory token storage

  constructor(baseURL: string = '', timeout: number = 30000) {
    this.instance = axios.create({
      baseURL: baseURL || import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000',
      timeout,
      headers: {
        'Content-Type': 'application/json'
      },
      withCredentials: true // Enable sending HTTP-only cookies
    })

    this.setupInterceptors()
  }

  private setupInterceptors(): void {
    // Request interceptor
    this.instance.interceptors.request.use(
      (config) => {
        // Add auth token if available (in-memory only, use as fallback)
        if (this.authToken && config.headers) {
          config.headers.Authorization = `Bearer ${this.authToken}`
        }
        return config
      },
      (error) => {
        return Promise.reject(error)
      }
    )

    // Response interceptor
    this.instance.interceptors.response.use(
      (response) => {
        return response
      },
      (error: AxiosError) => {
        const apiError: ApiError = {
          message: 'An error occurred',
          status: error.response?.status,
          code: error.code
        }

        if (error.response) {
          // Server responded with error
          apiError.message = (error.response.data as any)?.message || error.message
          
          // Handle specific status codes
          switch (error.response.status) {
            case 401:
              // Unauthorized - clear token and redirect to login
              this.clearAuthToken()
              window.location.href = '/login'
              break
            case 403:
              apiError.message = 'You do not have permission to perform this action'
              break
            case 404:
              apiError.message = 'Resource not found'
              break
            case 500:
              apiError.message = 'Internal server error'
              break
          }
        } else if (error.request) {
          // Request made but no response
          apiError.message = 'No response from server'
        } else {
          // Error in request setup
          apiError.message = error.message
        }

        return Promise.reject(apiError)
      }
    )
  }

  public async get<T = any>(url: string, config?: AxiosRequestConfig): Promise<T> {
    const response: AxiosResponse<T> = await this.instance.get(url, config)
    return response.data
  }

  public async post<T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> {
    const response: AxiosResponse<T> = await this.instance.post(url, data, config)
    return response.data
  }

  public async put<T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> {
    const response: AxiosResponse<T> = await this.instance.put(url, data, config)
    return response.data
  }

  public async patch<T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> {
    const response: AxiosResponse<T> = await this.instance.patch(url, data, config)
    return response.data
  }

  public async delete<T = any>(url: string, config?: AxiosRequestConfig): Promise<T> {
    const response: AxiosResponse<T> = await this.instance.delete(url, config)
    return response.data
  }

  public getAxiosInstance(): AxiosInstance {
    return this.instance
  }

  /**
   * Set auth token in memory (not persisted, lost on page refresh)
   * Prefer using HTTP-only cookies set by the server instead
   */
  public setAuthToken(token: string): void {
    this.authToken = token
  }

  public clearAuthToken(): void {
    this.authToken = null
  }

  public hasAuthToken(): boolean {
    return this.authToken !== null
  }
}

// Export a singleton instance
export const api = new AxiosWrapper()

// Export the class for creating custom instances
export default AxiosWrapper
