import { ThemeToggleClient } from "@/components/layout/theme-toggle-client";
import { AuthProvider } from "@/lib/context/auth-context";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthProvider>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 relative">
          <ThemeToggleClient />
          {children}
      </div>
  </AuthProvider>
  );
}
