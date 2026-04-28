import { MapPin, Globe, Mail } from 'lucide-react';
import type { Listing } from '@/types';

function getInitials(name: string): string {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .substring(0, 2);
}

function getAvatarColor(name: string): string {
  const colors = [
    'bg-blue-500',
    'bg-purple-500',
    'bg-green-500',
    'bg-orange-500',
    'bg-pink-500',
    'bg-teal-500',
    'bg-indigo-500',
    'bg-rose-500',
  ];
  const index = name.charCodeAt(0) % colors.length;
  return colors[index];
}

export default function FreelancerCard({ listing }: { listing: Listing }) {
  const skillList = listing.skills
    ? listing.skills.split(',').map((s) => s.trim()).filter(Boolean)
    : [];

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow p-6 flex flex-col gap-4">
      {/* Header */}
      <div className="flex items-start gap-4">
        <div className={`${getAvatarColor(listing.name)} w-14 h-14 rounded-full flex items-center justify-center text-white font-bold text-lg flex-shrink-0`}>
          {getInitials(listing.name)}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-gray-900 truncate">{listing.name}</h3>
          <p className="text-sm text-brand-600 font-medium truncate">{listing.title}</p>
          {listing.location && (
            <p className="text-xs text-gray-400 flex items-center gap-1 mt-0.5">
              <MapPin size={11} /> {listing.location}
            </p>
          )}
        </div>
      </div>

      {/* Description */}
      <p className="text-sm text-gray-600 leading-relaxed line-clamp-3">
        {listing.description}
      </p>

      {/* Skills */}
      {skillList.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {skillList.slice(0, 5).map((skill) => (
            <span key={skill} className="text-xs bg-brand-50 text-brand-700 px-2.5 py-1 rounded-full font-medium">
              {skill}
            </span>
          ))}
          {skillList.length > 5 && (
            <span className="text-xs bg-gray-100 text-gray-500 px-2.5 py-1 rounded-full font-medium">
              +{skillList.length - 5} more
            </span>
          )}
        </div>
      )}

      {/* Contact */}
      <div className="border-t border-gray-100 pt-4 flex items-center gap-4 flex-wrap">
        <a
          href={`mailto:${listing.email}`}
          className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-brand-600 transition-colors"
        >
          <Mail size={13} /> {listing.email}
        </a>
        {listing.website && (
          <a
            href={listing.website}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-brand-600 transition-colors"
          >
            <Globe size={13} /> Portfolio
          </a>
        )}
      </div>
    </div>
  );
}
