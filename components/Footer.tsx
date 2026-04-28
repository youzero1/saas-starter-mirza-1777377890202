import Link from 'next/link';
import { Briefcase } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100 mt-auto">
      <div className="max-w-6xl mx-auto px-4 py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <Link href="/" className="flex items-center gap-2 font-bold text-brand-600 text-lg">
            <Briefcase size={20} />
            <span>FreelanceHub</span>
          </Link>
          <nav className="flex gap-6 text-sm text-gray-500">
            <Link href="/" className="hover:text-gray-700 transition-colors">Home</Link>
            <Link href="/browse" className="hover:text-gray-700 transition-colors">Browse</Link>
            <Link href="/submit" className="hover:text-gray-700 transition-colors">Submit Listing</Link>
          </nav>
          <p className="text-sm text-gray-400">
            &copy; {new Date().getFullYear()} FreelanceHub. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
