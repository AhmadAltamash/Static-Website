'use client';

import { ThemeToggle } from './theme-toggle';

export function ThemeToggleClient() {
    return (
        <div className="fixed bottom-6 right-6 z-50 -translate-y-1/2">
            <ThemeToggle />
        </div>
    );
}