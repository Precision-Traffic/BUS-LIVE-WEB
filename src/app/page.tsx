import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen p-8">
      <h1 className="text-4xl font-bold">Bus Live Web</h1>
      <p className="mt-4 text-lg">Bruno API TypeScript Test Project</p>

      <div className="mt-8">
        <h2 className="text-2xl font-bold mb-4">Quick Links</h2>
        <ul className="space-y-2">
          <li>
            <Link
              href="/test"
              className="text-blue-500 hover:text-blue-700 underline"
            >
              API Hooks Test Page
            </Link>
          </li>
        </ul>
      </div>

      <div className="mt-8">
        <h2 className="text-2xl font-bold mb-4">Project Structure</h2>
        <pre className="bg-gray-100 p-4 rounded overflow-auto">
          {`
bruno/                   # Bruno API Collections
├── auth/               # Authentication APIs
├── boards/             # Board APIs
├── community/          # Community APIs
├── mentor/             # Mentor APIs
└── university/         # University APIs

src/api/                # Generated TypeScript Hooks
├── auth/client/        # Auth hooks
├── boards/client/      # Board hooks
├── community/client/   # Community hooks
├── mentor/client/      # Mentor hooks
└── university/client/  # University hooks
          `}
        </pre>
      </div>

      <div className="mt-8">
        <h2 className="text-2xl font-bold mb-4">Available API Hooks</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 border rounded">
            <h3 className="font-bold mb-2">Auth</h3>
            <ul className="text-sm space-y-1">
              <li>• usePostLogin</li>
              <li>• usePostSignUp</li>
              <li>• usePostLogout</li>
            </ul>
          </div>
          <div className="p-4 border rounded">
            <h3 className="font-bold mb-2">Community</h3>
            <ul className="text-sm space-y-1">
              <li>• useGetPostDetail</li>
              <li>• useCreatePost</li>
            </ul>
          </div>
          <div className="p-4 border rounded">
            <h3 className="font-bold mb-2">Mentor</h3>
            <ul className="text-sm space-y-1">
              <li>• useGetMentorList</li>
              <li>• useGetMentorDetail</li>
            </ul>
          </div>
          <div className="p-4 border rounded">
            <h3 className="font-bold mb-2">University</h3>
            <ul className="text-sm space-y-1">
              <li>• useGetUniversitySearchByText</li>
              <li>• useGetUniversityDetail</li>
            </ul>
          </div>
          <div className="p-4 border rounded">
            <h3 className="font-bold mb-2">Boards</h3>
            <ul className="text-sm space-y-1">
              <li>• useGetPostList</li>
            </ul>
          </div>
        </div>
      </div>
    </main>
  );
}
