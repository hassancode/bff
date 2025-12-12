'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/authStore';
import { api } from '@/lib/api';
import Layout from '@/components/Layout';

interface Match {
  user: any;
  compatibilityScore: number;
  explanation: string;
}

export default function DashboardPage() {
  const router = useRouter();
  const { user, token } = useAuthStore();
  const [matches, setMatches] = useState<Match[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!token) {
      router.push('/login');
      return;
    }

    const fetchMatches = async () => {
      try {
        const response = await api.get('/matches');
        setMatches(response.data.data.matches);
      } catch (error) {
        console.error('Failed to fetch matches:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchMatches();
  }, [token, router]);

  if (!user) return null;

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">
          Welcome, {user.firstName}!
        </h1>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold text-gray-700 mb-2">
              Your Matches
            </h3>
            <p className="text-3xl font-bold text-primary-600">
              {matches.length}
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold text-gray-700 mb-2">
              Groups Joined
            </h3>
            <p className="text-3xl font-bold text-primary-600">0</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold text-gray-700 mb-2">
              Upcoming Events
            </h3>
            <p className="text-3xl font-bold text-primary-600">0</p>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Recommended Matches
          </h2>
          {loading ? (
            <p>Loading matches...</p>
          ) : matches.length === 0 ? (
            <p className="text-gray-600">
              No matches yet. Complete your profile to get better matches!
            </p>
          ) : (
            <div className="grid md:grid-cols-2 gap-4">
              {matches.map((match, index) => (
                <div key={index} className="border rounded-lg p-4">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="font-semibold text-lg">
                        {match.user.firstName} {match.user.lastName}
                      </h3>
                      <p className="text-sm text-gray-600">
                        {match.user.location?.city || 'Location not set'}
                      </p>
                    </div>
                    <div className="bg-primary-100 text-primary-700 px-3 py-1 rounded-full text-sm font-semibold">
                      {match.compatibilityScore}% Match
                    </div>
                  </div>
                  <p className="text-gray-600 text-sm mb-3">
                    {match.explanation}
                  </p>
                  <div className="flex gap-2 flex-wrap">
                    {match.user.interests?.slice(0, 3).map((interest: string, i: number) => (
                      <span
                        key={i}
                        className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs"
                      >
                        {interest}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}
