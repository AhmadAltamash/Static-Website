import Link from 'next/link';
import { ShieldAlert } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function ForbiddenPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <ShieldAlert className="mx-auto h-24 w-24 text-red-500" />
        <h1 className="mt-6 text-4xl font-bold text-gray-900">403</h1>
        <p className="mt-2 text-lg text-gray-600">Access Forbidden</p>
        <p className="mt-2 text-sm text-gray-500">
          You don't have permission to access this resource.
        </p>
        <div className="mt-6">
          <Link href="/">
            <Button>Go back home</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
