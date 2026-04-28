import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'FreelanceHub — Discover Talented Freelancers',
  description: 'Browse and discover talented freelancers, or submit your own listing to get found by clients around the world.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900 font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
