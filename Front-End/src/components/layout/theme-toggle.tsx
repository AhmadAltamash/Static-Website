'use client';

import { Moon, Sun, Monitor } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useEffect } from 'react';
import { useThemeStore } from '@/lib/stores/theme-store';

export function ThemeToggle() {
    const { theme, setTheme, setResolvedTheme } = useThemeStore();

    useEffect(() => {
        const root = window.document.documentElement;

        // Remove all theme classes
        root.classList.remove('light', 'dark');

        if (theme === 'system') {
            const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
            root.classList.add(systemTheme);
            setResolvedTheme(systemTheme);
        } else {
            root.classList.add(theme);
            setResolvedTheme(theme);
        }
    }, [theme, setResolvedTheme]);

    // Listen for system theme changes
    useEffect(() => {
        const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

        const handleChange = () => {
            if (theme === 'system') {
                const systemTheme = mediaQuery.matches ? 'dark' : 'light';
                document.documentElement.classList.remove('light', 'dark');
                document.documentElement.classList.add(systemTheme);
                setResolvedTheme(systemTheme);
            }
        };

        mediaQuery.addEventListener('change', handleChange);
        return () => mediaQuery.removeEventListener('change', handleChange);
    }, [theme, setResolvedTheme]);

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button
                    variant="outline"
                    size="icon"
                    // make this a positioned container so the absolutely-positioned Moon can overlay the Sun
                    className="theme-toggle-button relative h-10 w-10 rounded-full bg-background/80 backdrop-blur-sm border-border/50 shadow-sm hover:bg-background/90 transition-all duration-200"
                >
                    {/* Sun: ensure visible in light mode */}
                    <Sun className="h-4 w-4 theme-toggle-sun rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
                    {/* center the moon icon absolutely so it sits on top of the sun; color provided by global CSS */}
                    <Moon className="absolute inset-0 m-auto h-4 w-4 dark:text-white theme-toggle-moon rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
                    <span className="sr-only">Toggle theme</span>
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuItem
                    onClick={() => setTheme('light')}
                    className="flex items-center gap-2 cursor-pointer"
                >
                    <Sun className="h-4 w-4" />
                    <span>Light</span>
                    {theme === 'light' && (
                        <span className="ml-auto text-xs text-primary">✓</span>
                    )}
                </DropdownMenuItem>
                <DropdownMenuItem
                    onClick={() => setTheme('dark')}
                    className="flex items-center gap-2 cursor-pointer"
                >
                    <Moon className="h-4 w-4" />
                    <span>Dark</span>
                    {theme === 'dark' && (
                        <span className="ml-auto text-xs text-primary">✓</span>
                    )}
                </DropdownMenuItem>
                <DropdownMenuItem
                    onClick={() => setTheme('system')}
                    className="flex items-center gap-2 cursor-pointer"
                >
                    <Monitor className="h-4 w-4" />
                    <span>System</span>
                    {theme === 'system' && (
                        <span className="ml-auto text-xs text-primary">✓</span>
                    )}
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}