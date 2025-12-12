'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/authStore';

export default function Layout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { user, logout } = useAuthStore();

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center space-x-8">
              <Link href="/dashboard" className="text-2xl font-bold text-primary-600">
                BFF
              </Link>
              <div className="hidden md:flex space-x-4">
                <Link
                  href="/dashboard"
                  className="text-gray-700 hover:text-primary-600 font-medium"
                >
                  Dashboard
                </Link>
                <Link
                  href="/matches"
                  className="text-gray-700 hover:text-primary-600 font-medium"
                >
                  Matches
                </Link>
                <Link
                  href="/groups"
                  className="text-gray-700 hover:text-primary-600 font-medium"
                >
                  Groups
                </Link>
                <Link
                  href="/events"
                  className="text-gray-700 hover:text-primary-600 font-medium"
                >
                  Events
                </Link>
                <Link
                  href="/messages"
                  className="text-gray-700 hover:text-primary-600 font-medium"
                >
                  Messages
                </Link>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              {user && (
                <>
                  <Link
                    href="/profile"
                    className="text-gray-700 hover:text-primary-600"
                  >
                    {user.firstName}
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="text-gray-700 hover:text-red-600"
                  >
                    Logout
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      <main>{children}</main>
    </div>
  );
}
