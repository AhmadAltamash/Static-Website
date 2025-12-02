import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse, AxiosError } from 'axios';

// API Configuration
const AUTH_BASE_URL = process.env.NEXT_PUBLIC_AUTH_BASE_URL || 'http://localhost:8585';
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8081';
const API_TIMEOUT = 30000; // 30 seconds

// HTTP Client Class
class HttpClient {
    private authInstance: AxiosInstance;
    private apiInstance: AxiosInstance;

    constructor() {
        // Auth instance for authentication endpoints
        this.authInstance = axios.create({
            baseURL: AUTH_BASE_URL,
            timeout: API_TIMEOUT,
            headers: {
                'Content-Type': 'application/json',
            },
        });

        // API instance for general API endpoints
        this.apiInstance = axios.create({
            baseURL: API_BASE_URL,
            timeout: API_TIMEOUT,
            headers: {
                'Content-Type': 'application/json',
            },
        });

        this.initializeRequestInterceptor();
        this.initializeResponseInterceptor();
    }

    // Request Interceptor - Add auth token, modify headers, etc.
    private initializeRequestInterceptor() {
        const requestInterceptor = (config: any) => {
            // Get token from localStorage or your auth store
            const token = this.getAuthToken();

            if (token) {
                config.headers.Authorization = `Bearer ${token}`;
            }

            // Log request in development
            if (process.env.NODE_ENV === 'development') {
                console.log('🚀 Request:', config.method?.toUpperCase(), config.url);
            }

            return config;
        };

        const requestError = (error: any) => {
            console.error('❌ Request Error:', error);
            return Promise.reject(error);
        };

        // Apply interceptor to both instances
        this.authInstance.interceptors.request.use(requestInterceptor, requestError);
        this.apiInstance.interceptors.request.use(requestInterceptor, requestError);
    }

    // Response Interceptor - Handle responses and errors globally
    private initializeResponseInterceptor() {
        const responseInterceptor = (response: AxiosResponse) => {
            // Log response in development
            if (process.env.NODE_ENV === 'development') {
                console.log('✅ Response:', response.config.url, response.status);
            }
            return response;
        };

        const responseError = async (error: AxiosError) => {
            return this.handleResponseError(error);
        };

        // Apply interceptor to both instances
        this.authInstance.interceptors.response.use(responseInterceptor, responseError);
        this.apiInstance.interceptors.response.use(responseInterceptor, responseError);
    }

    // Handle Response Errors
    private async handleResponseError(error: AxiosError): Promise<never> {
        if (error.response) {
            const status = error.response.status;
            const data = error.response.data as any;

            // Log error in development
            if (process.env.NODE_ENV === 'development') {
                console.error('❌ Response Error:', status, error.config?.url);
            }

            switch (status) {
                case 401:
                    // Unauthorized - Clear token and redirect to login
                   // this.handleUnauthorized();
                    break;
                case 403:
                    // Forbidden
                    console.error('Access forbidden');
                    break;
                case 404:
                    // Not Found
                    console.error('Resource not found');
                    break;
                case 422:
                    // Validation Error
                    console.error('Validation error:', data);
                    break;
                case 500:
                    // Server Error
                    console.error('Server error');
                    break;
                default:
                    console.error('HTTP Error:', status);
            }

            // Throw formatted error
            throw {
                status,
                message: data?.message || error.message || 'An error occurred',
                errors: data?.errors || null,
                data: data,
            };
        } else if (error.request) {
            // Network Error
            console.error('❌ Network Error:', error.message);
            throw {
                status: 0,
                message: 'Network error. Please check your connection.',
                errors: null,
                data: null,
            };
        } else {
            // Other Errors
            console.error('❌ Error:', error.message);
            throw {
                status: 0,
                message: error.message || 'An unexpected error occurred',
                errors: null,
                data: null,
            };
        }
    }

    // Handle Unauthorized - Clear auth and redirect
    private handleUnauthorized() {
        // Clear token from localStorage
        if (typeof window !== 'undefined') {
            localStorage.removeItem('auth_token');
            localStorage.removeItem('user');

            // Redirect to login page
            window.location.href = '/login';
        }
    }

    // Get Auth Token from localStorage or cookie
    private getAuthToken(): string | null {
        if (typeof window !== 'undefined') {
            return localStorage.getItem('auth_token');
        }
        return null;
    }

    // Set Auth Token
    public setAuthToken(token: string) {
        if (typeof window !== 'undefined') {
            localStorage.setItem('auth_token', token);
        }
    }

    // Clear Auth Token
    public clearAuthToken() {
        if (typeof window !== 'undefined') {
            localStorage.removeItem('auth_token');
            localStorage.removeItem('user');
        }
    }

    // GET Request
    public async get<T = any>(url: string, config?: AxiosRequestConfig, useAuthEndpoint = false): Promise<T> {
        const instance = useAuthEndpoint ? this.authInstance : this.apiInstance;
        const response = await instance.get<T>(url, config);
        return response.data;
    }

    // POST Request
    public async post<T = any>(url: string, data?: any, config?: AxiosRequestConfig, useAuthEndpoint = false): Promise<T> {
        const instance = useAuthEndpoint ? this.authInstance : this.apiInstance;
        const response = await instance.post<T>(url, data, config);
        return response.data;
    }

    // PUT Request
    public async put<T = any>(url: string, data?: any, config?: AxiosRequestConfig, useAuthEndpoint = false): Promise<T> {
        const instance = useAuthEndpoint ? this.authInstance : this.apiInstance;
        const response = await instance.put<T>(url, data, config);
        return response.data;
    }

    // PATCH Request
    public async patch<T = any>(url: string, data?: any, config?: AxiosRequestConfig, useAuthEndpoint = false): Promise<T> {
        const instance = useAuthEndpoint ? this.authInstance : this.apiInstance;
        const response = await instance.patch<T>(url, data, config);
        return response.data;
    }

    // DELETE Request
    public async delete<T = any>(url: string, config?: AxiosRequestConfig, useAuthEndpoint = false): Promise<T> {
        const instance = useAuthEndpoint ? this.authInstance : this.apiInstance;
        const response = await instance.delete<T>(url, config);
        return response.data;
    }

    // Upload File (multipart/form-data)
    public async uploadFile<T = any>(url: string, formData: FormData, onUploadProgress?: (progressEvent: any) => void, useAuthEndpoint = false): Promise<T> {
        const instance = useAuthEndpoint ? this.authInstance : this.apiInstance;
        const token = this.getAuthToken();
        console.log("token",token)
        const response = await instance.post<T>(url, formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
                'Authorization': `Bearer ${token}`,
            },
            onUploadProgress,
        });
        return response.data;
    }

    // Download File
    public async downloadFile(url: string, filename?: string, useAuthEndpoint = false): Promise<void> {
        const instance = useAuthEndpoint ? this.authInstance : this.apiInstance;
        const response = await instance.get(url, {
            responseType: 'blob',
        });

        // Create blob link to download
        const blob = new Blob([response.data]);
        const link = document.createElement('a');
        link.href = window.URL.createObjectURL(blob);
        link.download = filename || 'download';
        link.click();
        window.URL.revokeObjectURL(link.href);
    }

    // Get Auth Instance (for auth endpoints)
    public getAuthInstance(): AxiosInstance {
        return this.authInstance;
    }

    // Get API Instance (for API endpoints)
    public getApiInstance(): AxiosInstance {
        return this.apiInstance;
    }

    // Auth-specific GET Request (convenience method)
    public async authGet<T = any>(url: string, config?: AxiosRequestConfig): Promise<T> {
        return this.get<T>(url, config, true);
    }

    // Auth-specific POST Request (convenience method)
    public async authPost<T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> {
        return this.post<T>(url, data, config, true);
    }

    // Auth-specific PUT Request (convenience method)
    public async authPut<T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> {
        return this.put<T>(url, data, config, true);
    }

    // Auth-specific PATCH Request (convenience method)
    public async authPatch<T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> {
        return this.patch<T>(url, data, config, true);
    }

    // Auth-specific DELETE Request (convenience method)
    public async authDelete<T = any>(url: string, config?: AxiosRequestConfig): Promise<T> {
        return this.delete<T>(url, config, true);
    }
}

// Export singleton instance
export const httpClient = new HttpClient();

// Export class for testing or multiple instances
export default HttpClient;

