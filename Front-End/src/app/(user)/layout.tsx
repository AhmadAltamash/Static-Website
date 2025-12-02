'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { GraduationCap, User, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function UserLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex">
              <Link href="/student/elearning" className="flex items-center">
                <GraduationCap className="h-8 w-8 text-blue-600" />
                <span className="ml-2 text-xl font-bold">Student Portal</span>
              </Link>
            </div>
            <div className="flex items-center gap-4">
              <Link
                href="/student/elearning"
                className={`px-3 py-2 rounded-md text-sm font-medium ${
                  pathname === '/student/elearning'
                    ? 'bg-blue-100 text-blue-700'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                My Courses
              </Link>
              <Button variant="ghost" size="icon">
                <User size={20} />
              </Button>
              <Button variant="ghost" size="icon">
                <LogOut size={20} />
              </Button>
            </div>
          </div>
        </div>
      </nav>
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        {children}
      </main>
    </div>
  );
}
