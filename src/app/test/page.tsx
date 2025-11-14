'use client';

import { useState } from 'react';
import { useGetMentorList } from '@/api/mentor/client';
import { useGetUniversitySearchByText } from '@/api/university/client';
import { usePostLogin } from '@/api/auth/client';
import { useGetPostList } from '@/api/boards/client';

export default function TestPage() {
  const [keyword, setKeyword] = useState('서울');

  // Test hooks
  const { data: mentors, isLoading: mentorsLoading } = useGetMentorList({
    page: 1,
    limit: 10,
    region: 'ASIA',
  });

  const { data: universities, isLoading: universitiesLoading } =
    useGetUniversitySearchByText({
      keyword,
      region: 'ASIA',
      page: 1,
      limit: 10,
    });

  const { data: posts, isLoading: postsLoading } = useGetPostList({
    page: 1,
    limit: 10,
    boardCode: 'FREE',
  });

  const { mutate: login, isPending: loginPending } = usePostLogin();

  const handleLogin = () => {
    login(
      { email: 'test@example.com', password: 'password123' },
      {
        onSuccess: (data) => {
          console.log('Login success:', data);
          alert('Login successful!');
        },
        onError: (error) => {
          console.error('Login error:', error);
          alert('Login failed - this is expected as we do not have a real API');
        },
      }
    );
  };

  return (
    <div className="min-h-screen p-8">
      <h1 className="text-4xl font-bold mb-8">API Hooks Test Page</h1>

      {/* Login Test */}
      <section className="mb-8 p-6 border rounded-lg">
        <h2 className="text-2xl font-bold mb-4">Login Test</h2>
        <button
          onClick={handleLogin}
          disabled={loginPending}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:bg-gray-400"
        >
          {loginPending ? 'Logging in...' : 'Test Login'}
        </button>
        <p className="mt-2 text-sm text-gray-600">
          Note: This will fail as there is no real API server
        </p>
      </section>

      {/* Mentors Test */}
      <section className="mb-8 p-6 border rounded-lg">
        <h2 className="text-2xl font-bold mb-4">Mentors List</h2>
        {mentorsLoading ? (
          <p>Loading mentors...</p>
        ) : (
          <div>
            <p className="text-sm text-gray-600">
              Expected {mentors?.mentors?.length || 0} mentors (will be 0 without API)
            </p>
            <pre className="mt-2 p-4 bg-gray-100 rounded text-xs overflow-auto">
              {JSON.stringify(mentors, null, 2)}
            </pre>
          </div>
        )}
      </section>

      {/* Universities Test */}
      <section className="mb-8 p-6 border rounded-lg">
        <h2 className="text-2xl font-bold mb-4">Universities Search</h2>
        <input
          type="text"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          placeholder="Search universities..."
          className="px-4 py-2 border rounded mb-4 w-full"
        />
        {universitiesLoading ? (
          <p>Loading universities...</p>
        ) : (
          <div>
            <p className="text-sm text-gray-600">
              Expected {universities?.universities?.length || 0} universities (will be 0
              without API)
            </p>
            <pre className="mt-2 p-4 bg-gray-100 rounded text-xs overflow-auto">
              {JSON.stringify(universities, null, 2)}
            </pre>
          </div>
        )}
      </section>

      {/* Posts Test */}
      <section className="mb-8 p-6 border rounded-lg">
        <h2 className="text-2xl font-bold mb-4">Posts List</h2>
        {postsLoading ? (
          <p>Loading posts...</p>
        ) : (
          <div>
            <p className="text-sm text-gray-600">
              Expected {posts?.posts?.length || 0} posts (will be 0 without API)
            </p>
            <pre className="mt-2 p-4 bg-gray-100 rounded text-xs overflow-auto">
              {JSON.stringify(posts, null, 2)}
            </pre>
          </div>
        )}
      </section>
    </div>
  );
}
