import { z } from 'zod';

/**
 * Login Form Schema
 * Validates username (can be email) and password
 */
export const loginSchema = z.object({
    username: z
        .string()
        .min(1, 'Username is required'),
    password: z
        .string()
        .min(1, 'Password is required')
        .min(6, 'Password must be at least 6 characters'),
});

/**
 * Type inference from schema
 */
export type LoginFormData = z.infer<typeof loginSchema>;

/**
 * Alternative schema if username can be either email or plain username
 */
export const loginSchemaFlexible = z.object({
    username: z
        .string()
        .min(1, 'Username is required')
        .min(3, 'Username must be at least 3 characters')
        .refine(
            (value) => {
                // Check if it's an email or a valid username
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                const usernameRegex = /^[a-zA-Z0-9_-]{3,}$/;
                return emailRegex.test(value) || usernameRegex.test(value);
            },
            {
                message: 'Please enter a valid email address or username',
            }
        ),
    password: z
        .string()
        .min(1, 'Password is required')
        .min(6, 'Password must be at least 6 characters')
        .max(100, 'Password must not exceed 100 characters'),
});

export type LoginFormDataFlexible = z.infer<typeof loginSchemaFlexible>;

