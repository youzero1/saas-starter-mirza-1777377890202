'use client';

import { useState, useEffect } from 'react';
import { Search, SlidersHorizontal, Users } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FreelancerCard from '@/components/FreelancerCard';
import { getListings } from '@/lib/actions';
import type { Listing } from '@/types';

export default function BrowsePage() {
  const [listings, setListings] = useState<Listing[]>([]);
  const [filtered, setFiltered] = useState<Listing[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      setLoading(true);
      const result = await getListings();
      if (result.error) {
        setError(result.error);
      } else {
        setListings(result.data || []);
        setFiltered(result.data || []);
      }
      setLoading(false);
    }
    load();
  }, []);

  useEffect(() => {
    const q = search.toLowerCase();
    if (!q) {
      setFiltered(listings);
    } else {
      setFiltered(
        listings.filter(
          (l) =>
            l.name.toLowerCase().includes(q) ||
            l.description.toLowerCase().includes(q) ||
            (l.skills && l.skills.toLowerCase().includes(q))
        )
      );
    }
  }, [search, listings]);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Page header */}
      <section className="bg-gradient-to-br from-brand-700 to-brand-500 text-white py-14">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h1 className="text-4xl font-extrabold mb-3">Browse Freelancers</h1>
          <p className="text-brand-100 text-lg">Discover talented professionals ready to work on your project.</p>
        </div>
      </section>

      <main className="flex-1 max-w-6xl mx-auto px-4 py-10 w-full">
        {/* Search bar */}
        <div className="flex flex-col sm:flex-row gap-3 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Search by name, skill, or keyword…"
              value={search}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-brand-400 focus:border-transparent text-gray-700"
            />
          </div>
          <button className="inline-flex items-center gap-2 px-5 py-3 bg-white border border-gray-200 rounded-xl shadow-sm text-gray-600 font-medium hover:bg-gray-50 transition-colors">
            <SlidersHorizontal size={17} /> Filters
          </button>
        </div>

        {/* Count */}
        {!loading && !error && (
          <p className="text-gray-500 text-sm mb-6">
            Showing <span className="font-semibold text-gray-700">{filtered.length}</span> freelancer{filtered.length !== 1 ? 's' : ''}
          </p>
        )}

        {/* States */}
        {loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 animate-pulse">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-14 h-14 rounded-full bg-gray-200" />
                  <div className="flex-1 space-y-2">
                    <div className="h-4 bg-gray-200 rounded w-3/4" />
                    <div className="h-3 bg-gray-200 rounded w-1/2" />
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="h-3 bg-gray-200 rounded" />
                  <div className="h-3 bg-gray-200 rounded w-5/6" />
                </div>
              </div>
            ))}
          </div>
        )}

        {error && (
          <div className="text-center py-20">
            <p className="text-red-500 font-medium">{error}</p>
            <p className="text-gray-400 text-sm mt-2">Please check your Supabase configuration and try again.</p>
          </div>
        )}

        {!loading && !error && filtered.length === 0 && (
          <div className="text-center py-20 flex flex-col items-center gap-4">
            <div className="bg-brand-50 p-5 rounded-full">
              <Users className="text-brand-400" size={40} />
            </div>
            <h3 className="text-xl font-semibold text-gray-700">No freelancers found</h3>
            <p className="text-gray-400">Try adjusting your search, or be the first to submit a listing!</p>
          </div>
        )}

        {!loading && !error && filtered.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((listing) => (
              <FreelancerCard key={listing.id} listing={listing} />
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
