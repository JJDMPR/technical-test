'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function Home() {
  const [searchTerm, setSearchTerm] = useState('');
  const router = useRouter();

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Searching for:', searchTerm);
    router.push(`/search?term=${encodeURIComponent(searchTerm)}`);
  };

  return (
    <div className="min-h-screen bg-black text-white font-sans">
      {/* Header */}
      <header className="absolute top-0 left-0 w-full p-8 z-10">
        <div className="flex justify-between items-center">
          <div className="text-2xl font-bold tracking-wider">
            DECENT
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex min-h-screen items-center justify-center px-4">
        <div className="text-center max-w-4xl mx-auto">
          {/* Hero Title */}
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold mb-8 tracking-tight">
            NO BULLS**T
            <br />
            <span className="text-white/80">MUSIC PR</span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-2xl mx-auto">
            RESULTS DRIVEN. CUTTING EDGE EXPERTISE. REAL PEOPLE. CONNECTED WORLDWIDE.
          </p>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="max-w-2xl mx-auto mb-12">
            <div className="relative">
              <input
                type="text"
                placeholder="Search for artists"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-8 py-6 text-xl bg-white/10 border border-white/20 rounded-full 
                        text-white placeholder-gray-400 backdrop-blur-sm
                        focus:outline-none focus:border-white/50 focus:bg-white/20
                        transition-all duration-300"
              />
              <button
                type="submit"
                className="absolute right-2 top-2 bottom-2 px-8 bg-white text-black rounded-full
                        font-semibold hover:bg-gray-200 transition-colors duration-300
                        flex items-center justify-center"
              >
                Search
              </button>
            </div>
          </form>
        </div>
      </main>

      {/* Footer */}
      <footer className="absolute bottom-0 left-0 w-full p-8">
        <div className="flex justify-between items-center">
          <div className="text-sm text-gray-400">
            © Copyright Decent Music PR Limited 2025. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
