'use client';

import { Recommendation } from '@/lib/recommendation';
import { cleanTag } from '@/lib/instructors';
import { Sparkles } from 'lucide-react';

interface RecommendationCardProps {
  recommendation: Recommendation;
  rank: number;
}

export default function RecommendationCard({ recommendation, rank }: RecommendationCardProps) {
  const { instructor, message } = recommendation;

  return (
    <div className="bg-peloton-slate-dark border border-peloton-slate-light rounded-lg p-6 hover:border-peloton-red transition-all duration-300 hover:shadow-lg hover:shadow-peloton-red/20">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-peloton-red flex items-center justify-center text-white font-bold text-lg">
            {rank}
          </div>
          <h3 className="text-xl font-bold text-white">{instructor.name}</h3>
        </div>
        <Sparkles className="w-5 h-5 text-peloton-red" />
      </div>

      {/* Modality - Red */}
      {instructor.modality.length > 0 && (
        <div className="mb-3">
          <div className="text-xs font-semibold text-gray-400 mb-1.5 uppercase tracking-wide">Modality</div>
          <div className="flex flex-wrap gap-2">
            {instructor.modality.map((mod) => (
              <span
                key={mod}
                className="px-3 py-1 bg-red-900/30 text-red-300 text-sm rounded-full border border-red-700/50"
              >
                {cleanTag(mod)}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Language - Yellow */}
      {instructor.language && (
        <div className="mb-3">
          <div className="text-xs font-semibold text-gray-400 mb-1.5 uppercase tracking-wide">Language</div>
          <div className="flex flex-wrap gap-2">
            <span className="px-3 py-1 bg-yellow-900/30 text-yellow-300 text-sm rounded-full border border-yellow-700/50">
              {cleanTag(instructor.language)}
            </span>
          </div>
        </div>
      )}

      {/* Styles - Green */}
      {instructor.styles.length > 0 && (
        <div className="mb-3">
          <div className="text-xs font-semibold text-gray-400 mb-1.5 uppercase tracking-wide">Styles</div>
          <div className="flex flex-wrap gap-2">
            {instructor.styles.map((style) => (
              <span
                key={style}
                className="px-3 py-1 bg-green-900/30 text-green-300 text-sm rounded-full border border-green-700/50"
              >
                {cleanTag(style)}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Music - Blue */}
      {instructor.music.length > 0 && (
        <div className="mb-3">
          <div className="text-xs font-semibold text-gray-400 mb-1.5 uppercase tracking-wide">Music</div>
          <div className="flex flex-wrap gap-2">
            {instructor.music.map((music) => (
              <span
                key={music}
                className="px-3 py-1 bg-blue-900/30 text-blue-300 text-sm rounded-full border border-blue-700/50"
              >
                {cleanTag(music)}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Community Tag - Purple */}
      {instructor.community_tag && (
        <div className="mb-4">
          <div className="text-xs font-semibold text-gray-400 mb-1.5 uppercase tracking-wide">Community</div>
          <div className="flex flex-wrap gap-2">
            <span className="px-3 py-1 bg-purple-900/30 text-purple-300 text-sm rounded-full border border-purple-700/50">
              {cleanTag(instructor.community_tag)}
            </span>
          </div>
        </div>
      )}

      <p className="text-gray-300 leading-relaxed mb-4">{message}</p>

      <div className="pt-4 border-t border-peloton-slate-light">
        <p className="text-sm text-gray-400 italic">{instructor.description}</p>
      </div>
    </div>
  );
}
