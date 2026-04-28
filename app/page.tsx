import Link from 'next/link';
import { ArrowRight, Users, Zap, Globe } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-700 via-brand-600 to-brand-500 text-white">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 25% 25%, white 1px, transparent 1px), radial-gradient(circle at 75% 75%, white 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
        <div className="relative max-w-6xl mx-auto px-4 py-24 sm:py-32 text-center">
          <span className="inline-block bg-white/20 text-white text-sm font-medium px-4 py-1.5 rounded-full mb-6 backdrop-blur-sm">
            🚀 The Freelancer Directory
          </span>
          <h1 className="text-4xl sm:text-6xl font-extrabold leading-tight mb-6">
            Find the Perfect&nbsp;
            <span className="text-brand-200">Freelancer</span>
            <br />for Your Next Project
          </h1>
          <p className="text-lg sm:text-xl text-brand-100 max-w-2xl mx-auto mb-10">
            Browse hundreds of talented freelancers across design, development, writing, marketing, and more — or list yourself and get discovered.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/browse"
              className="inline-flex items-center gap-2 bg-white text-brand-700 font-semibold px-8 py-3.5 rounded-xl shadow-lg hover:bg-brand-50 transition-colors"
            >
              Browse Freelancers <ArrowRight size={18} />
            </Link>
            <Link
              href="/submit"
              className="inline-flex items-center gap-2 bg-brand-800/60 backdrop-blur-sm border border-white/30 text-white font-semibold px-8 py-3.5 rounded-xl hover:bg-brand-800/80 transition-colors"
            >
              List Yourself
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-6xl mx-auto px-4 py-20">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-3">Why FreelanceHub?</h2>
        <p className="text-center text-gray-500 mb-12">Everything you need to find or be found.</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              icon: <Users className="text-brand-500" size={32} />,
              title: 'Curated Talent',
              desc: 'Every listing is submitted directly by the freelancer — authentic profiles with real contact info.',
            },
            {
              icon: <Zap className="text-brand-500" size={32} />,
              title: 'Instant Listing',
              desc: 'Submit your profile in under two minutes. No sign-up, no approval queue — go live immediately.',
            },
            {
              icon: <Globe className="text-brand-500" size={32} />,
              title: 'Global Reach',
              desc: 'Your listing is visible to clients from all over the world searching for freelancers like you.',
            },
          ].map((f) => (
            <div key={f.title} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 flex flex-col items-start gap-4 hover:shadow-md transition-shadow">
              <div className="bg-brand-50 p-3 rounded-xl">{f.icon}</div>
              <h3 className="text-xl font-semibold text-gray-800">{f.title}</h3>
              <p className="text-gray-500 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-brand-600 text-white">
        <div className="max-w-4xl mx-auto px-4 py-16 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Ready to get started?</h2>
          <p className="text-brand-100 mb-8 text-lg">Join the growing community of freelancers and clients on FreelanceHub.</p>
          <Link
            href="/submit"
            className="inline-flex items-center gap-2 bg-white text-brand-700 font-semibold px-8 py-3.5 rounded-xl shadow-lg hover:bg-brand-50 transition-colors"
          >
            Submit Your Listing <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
