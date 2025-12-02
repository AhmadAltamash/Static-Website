import { httpClient } from '../http/http-client';

// API Response Wrapper
export interface ApiResponse<T = any> {
    message: string;
    data: T;
    success: boolean;
    timestamp: string | null;
    requestId: string | null;
}

// User Types
export interface User {
    id: string;
    username: string;
    email: string;
    firstName: string;
    lastName: string;
    phone: string | null;
    enabled: boolean;
    emailVerified: boolean;
    phoneVerified: boolean;
    roles: string[];
    groups: string[];
    permissions: string[];
    password: string | null;
    temporaryPassword: boolean;
    phoneLoginEnabled: boolean;
    emailLoginEnabled: boolean;
    createdBy: string | null;
    updatedBy: string | null;
    createdAt: string | null;
    updatedAt: string | null;
    loginIdentifier: string;
}

// Role Type
export interface Role {
    name: string;
    roleType: string;
    displayName: string;
    description: string;
    users: string[];
    clients: string[] | null;
    rolePermissionList: any[];
    createdAt: string | null;
    updatedAt: string | null;
    createdBy: string | null;
    updatedBy: string | null;
}

// Login Request
export interface LoginRequest {
    identifier: string;
    password: string;
    realm: string;
}

export interface LogoutRequest {
    refreshToken: string;
    userId: string;
    realm: string;
}

// Login Response Data
export interface LoginResponseData {
    accessToken: string;
    refreshToken: string;
    tokenType: string;
    expiresIn: number;
    userId: string | null;
    email: string | null;
    user: User;
    roles: Role[];
    permissions: string[];
}

// Login Response (wrapped in ApiResponse)
export type LoginResponse = ApiResponse<LoginResponseData>;

// Register Request
export interface RegisterRequest {
    name: string;
    email: string;
    password: string;
    password_confirmation: string;
}

// Get User Response
export type GetUserResponse = ApiResponse<User>;

// Auth Service
export class AuthService {
    private basePath = '/api/auth';

    // Login
    async login(credentials: LoginRequest): Promise<LoginResponse> {
        const response = await httpClient.authPost<LoginResponse>(
            `${this.basePath}/login`,
            credentials
        );

        // Save tokens after successful login
        if (response.success && response.data) {
            // Store access token
            httpClient.setAuthToken(response.data.accessToken);

            // Store refresh token
            if (typeof window !== 'undefined') {
                localStorage.setItem('refresh_token', response.data.refreshToken);

                // Store user data
                localStorage.setItem('user', JSON.stringify(response.data.user));

                // Store token expiry
                const expiresAt = Date.now() + (response.data.expiresIn * 1000);
                localStorage.setItem('token_expires_at', expiresAt.toString());

                // Also store in cookie for middleware access
                document.cookie = `authToken=${response.data.accessToken}; path=/; max-age=${response.data.expiresIn}; SameSite=Strict`;

                // Store user roles in cookie for middleware role checking
                const userRoles = response.data.user.roles.join(',');
                document.cookie = `userRoles=${userRoles}; path=/; max-age=${response.data.expiresIn}; SameSite=Strict`;
            }
        }

        return response;
    }

    // Register
    async register(data: RegisterRequest): Promise<LoginResponse> {
        const response = await httpClient.authPost<LoginResponse>(
            `${this.basePath}/register`,
            data
        );

        // Save tokens after successful registration
        if (response.success && response.data) {
            httpClient.setAuthToken(response.data.accessToken);

            if (typeof window !== 'undefined') {
                localStorage.setItem('refresh_token', response.data.refreshToken);
                localStorage.setItem('user', JSON.stringify(response.data.user));

                const expiresAt = Date.now() + (response.data.expiresIn * 1000);
                localStorage.setItem('token_expires_at', expiresAt.toString());

                // Also store in cookie for middleware access
                document.cookie = `authToken=${response.data.accessToken}; path=/; max-age=${response.data.expiresIn}; SameSite=Strict`;

                // Store user roles in cookie for middleware role checking
                const userRoles = response.data.user.roles.join(',');
                document.cookie = `userRoles=${userRoles}; path=/; max-age=${response.data.expiresIn}; SameSite=Strict`;
            }
        }

        return response;
    }

    // Logout
    async logout(): Promise<void> {
        try {
            await httpClient.authPost(`${this.basePath}/logout`);
        } finally {
            // Clear all tokens and user data even if request fails
            httpClient.clearAuthToken();

            if (typeof window !== 'undefined') {
                localStorage.removeItem('refresh_token');
                localStorage.removeItem('user');
                localStorage.removeItem('token_expires_at');

                // Clear auth cookie
                document.cookie = 'authToken=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Strict';

                // Clear user roles cookie
                document.cookie = 'userRoles=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Strict';
            }
        }
    }

    // Get Current User from API
    async getCurrentUser(userId:string): Promise<GetUserResponse> {
        const response = await httpClient.authGet<GetUserResponse>(`/api/users/${userId}`);

        // Update stored user data
        if (response.success && response.data && typeof window !== 'undefined') {
            localStorage.setItem('user', JSON.stringify(response.data));
        }

        return response;
    }

    // Get Stored User (from localStorage)
    getStoredUser(): User | null {
        if (typeof window !== 'undefined') {
            const userStr = localStorage.getItem('user');
            if (userStr) {
                try {
                    return JSON.parse(userStr) as User;
                } catch (error) {
                    console.error('Failed to parse stored user:', error);
                    return null;
                }
            }
        }
        return null;
    }

    // Refresh Token
    async refreshToken(): Promise<ApiResponse<{ accessToken: string; refreshToken: string }>> {
        const refreshToken = typeof window !== 'undefined'
            ? localStorage.getItem('refresh_token')
            : null;

        if (!refreshToken) {
            throw new Error('No refresh token available');
        }

        const response = await httpClient.authPost<ApiResponse<{ accessToken: string; refreshToken: string }>>(
            `${this.basePath}/refresh`,
            { refreshToken }
        );

        if (response.success && response.data) {
            // Update tokens
            httpClient.setAuthToken(response.data.accessToken);

            if (typeof window !== 'undefined') {
                localStorage.setItem('refresh_token', response.data.refreshToken);

                // Update cookie with new token (default to 1 hour if no expiry info)
                const maxAge = 3600; // 1 hour default
                document.cookie = `authToken=${response.data.accessToken}; path=/; max-age=${maxAge}; SameSite=Strict`;
            }
        }

        return response;
    }

    // Check if token is expired
    isTokenExpired(): boolean {
        if (typeof window !== 'undefined') {
            const expiresAt = localStorage.getItem('token_expires_at');
            if (expiresAt) {
                return Date.now() >= parseInt(expiresAt);
            }
        }
        return true;
    }

    // Forgot Password
    async forgotPassword(email: string): Promise<ApiResponse<{ message: string }>> {
        return httpClient.authPost(`${this.basePath}/forgot-password`, { email });
    }

    // Reset Password
    async resetPassword(token: string, password: string, passwordConfirmation: string): Promise<ApiResponse<{ message: string }>> {
        return httpClient.authPost(`${this.basePath}/reset-password`, {
            token,
            password,
            password_confirmation: passwordConfirmation,
        });
    }

    // Check if user has permission
    hasPermission(permission: string): boolean {
        const user = this.getStoredUser();
        return user?.permissions.includes(permission) || false;
    }

    // Check if user has role
    hasRole(role: string): boolean {
        const user = this.getStoredUser();
        return user?.roles.includes(role) || false;
    }

    // Check if user is super admin
    isSuperAdmin(): boolean {
        return this.hasRole('SUPER_ADMIN');
    }
}

// Export singleton instance
export const authService = new AuthService();

