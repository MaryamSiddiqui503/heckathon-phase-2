'use client';

import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#F5F5DC] flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-[#4682B4] mb-4">Welcome to Todo App</h1>
        <p className="text-lg text-gray-600 mb-8">Manage your tasks efficiently</p>
        <Link href="/tasks">
          <button className="bg-[#4682B4] text-white px-6 py-3 rounded-md hover:bg-[#5a9bd5] transition-colors text-lg">
            View Tasks
          </button>
        </Link>
      </div>
    </div>
  );
}