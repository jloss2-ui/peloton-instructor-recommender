'use client';

import { useState, useMemo, useEffect } from 'react';
import { Instructor, INSTRUCTORS, cleanTag } from '@/lib/instructors';
import { findRecommendations, Recommendation } from '@/lib/recommendation';
import InstructorDropdown from '@/components/InstructorDropdown';
import RecommendationCard from '@/components/RecommendationCard';
import { Search, RotateCcw, Filter } from 'lucide-react';

export default function Home() {
  const [likedInstructor1, setLikedInstructor1] = useState<Instructor | null>(null);
  const [likedInstructor2, setLikedInstructor2] = useState<Instructor | null>(null);
  const [dislikedInstructor, setDislikedInstructor] = useState<Instructor | null>(null);
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [selectedLanguages, setSelectedLanguages] = useState<Set<string>>(new Set());
  const [selectedModalities, setSelectedModalities] = useState<Set<string>>(new Set());

  // Get unique languages and modalities from all instructors
  const { languages, modalities } = useMemo(() => {
    const langSet = new Set<string>();
    const modSet = new Set<string>();
    
    INSTRUCTORS.forEach(instructor => {
      langSet.add(instructor.language);
      instructor.modality.forEach(mod => modSet.add(mod));
    });
    
    return {
      languages: Array.from(langSet).sort(),
      modalities: Array.from(modSet).sort(),
    };
  }, []);

  const handleFind = () => {
    if (!likedInstructor1 || !likedInstructor2) {
      return;
    }

    setIsLoading(true);
    setHasSearched(true);
    // Simulate a brief delay for better UX
    setTimeout(() => {
      const results = findRecommendations(
        [likedInstructor1, likedInstructor2],
        dislikedInstructor,
        {
          languages: selectedLanguages.size > 0 ? selectedLanguages : undefined,
          modalities: selectedModalities.size > 0 ? selectedModalities : undefined,
        }
      );
      setRecommendations(results);
      setIsLoading(false);
    }, 300);
  };

  const toggleLanguage = (language: string) => {
    setSelectedLanguages(prev => {
      const newSet = new Set(prev);
      if (newSet.has(language)) {
        newSet.delete(language);
      } else {
        newSet.add(language);
      }
      return newSet;
    });
  };

  const toggleModality = (modality: string) => {
    setSelectedModalities(prev => {
      const newSet = new Set(prev);
      if (newSet.has(modality)) {
        newSet.delete(modality);
      } else {
        newSet.add(modality);
      }
      return newSet;
    });
  };

  // Re-run recommendations when filters change (so top 3 is chosen from filtered pool)
  useEffect(() => {
    if (!hasSearched || !likedInstructor1 || !likedInstructor2) return;
    const results = findRecommendations(
      [likedInstructor1, likedInstructor2],
      dislikedInstructor,
      {
        languages: selectedLanguages.size > 0 ? selectedLanguages : undefined,
        modalities: selectedModalities.size > 0 ? selectedModalities : undefined,
      }
    );
    setRecommendations(results);
  }, [hasSearched, likedInstructor1, likedInstructor2, dislikedInstructor, selectedLanguages, selectedModalities]);

  const handleReset = () => {
    setLikedInstructor1(null);
    setLikedInstructor2(null);
    setDislikedInstructor(null);
    setRecommendations([]);
    setHasSearched(false);
    setSelectedLanguages(new Set());
    setSelectedModalities(new Set());
  };

  const canSearch = likedInstructor1 && likedInstructor2;

  return (
    <main className="min-h-screen bg-peloton-black">
      <div className="container mx-auto px-4 py-8 md:py-12 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-8 md:mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-3">
            Pelovibe
          </h1>
          <p className="text-gray-400 text-lg md:text-xl">
            Find your perfect Peloton instructor match
          </p>
        </div>

        {/* Selection Form */}
        <div className="bg-peloton-slate-dark rounded-lg p-6 md:p-8 mb-8 border border-peloton-slate-light">
          <div className="space-y-6">
            <InstructorDropdown
              label="I love training with..."
              value={likedInstructor1}
              onChange={setLikedInstructor1}
              instructors={INSTRUCTORS}
              excludedInstructors={[likedInstructor2, dislikedInstructor].filter(Boolean) as Instructor[]}
            />

            <InstructorDropdown
              label="I also love training with..."
              value={likedInstructor2}
              onChange={setLikedInstructor2}
              instructors={INSTRUCTORS}
              excludedInstructors={[likedInstructor1, dislikedInstructor].filter(Boolean) as Instructor[]}
            />

            <InstructorDropdown
              label="I don't really vibe with..."
              value={dislikedInstructor}
              onChange={setDislikedInstructor}
              instructors={INSTRUCTORS}
              excludedInstructors={[likedInstructor1, likedInstructor2].filter(Boolean) as Instructor[]}
            />

            {/* Filters Section */}
            <div className="pt-4 border-t border-peloton-slate-light">
              <div className="flex items-center gap-2 mb-4">
                <Filter className="w-5 h-5 text-gray-400" />
                <h3 className="text-lg font-semibold text-white">Filter Results</h3>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Language Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Language
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {languages.map((language) => {
                      const isSelected = selectedLanguages.has(language);
                      return (
                        <button
                          key={language}
                          type="button"
                          onClick={() => toggleLanguage(language)}
                          className={`
                            px-3 py-1.5 text-sm rounded-lg border transition-all duration-200
                            ${isSelected
                              ? 'bg-yellow-900/30 text-yellow-300 border-yellow-700/50'
                              : 'bg-peloton-slate-medium text-gray-400 border-peloton-slate-light hover:border-yellow-700/50'
                            }
                          `}
                        >
                          {cleanTag(language)}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Modality Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Modality
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {modalities.map((modality) => {
                      const isSelected = selectedModalities.has(modality);
                      return (
                        <button
                          key={modality}
                          type="button"
                          onClick={() => toggleModality(modality)}
                          className={`
                            px-3 py-1.5 text-sm rounded-lg border transition-all duration-200
                            ${isSelected
                              ? 'bg-red-900/30 text-red-300 border-red-700/50'
                              : 'bg-peloton-slate-medium text-gray-400 border-peloton-slate-light hover:border-red-700/50'
                            }
                          `}
                        >
                          {cleanTag(modality)}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button
                onClick={handleFind}
                disabled={!canSearch || isLoading}
                className={`
                  flex-1 px-6 py-3 bg-peloton-red text-white font-semibold rounded-lg
                  flex items-center justify-center gap-2
                  transition-all duration-200
                  ${canSearch && !isLoading
                    ? 'hover:bg-red-600 hover:shadow-lg hover:shadow-peloton-red/50 cursor-pointer'
                    : 'opacity-50 cursor-not-allowed'
                  }
                `}
              >
                {isLoading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Finding matches...</span>
                  </>
                ) : (
                  <>
                    <Search className="w-5 h-5" />
                    <span>Find My Instructors</span>
                  </>
                )}
              </button>

              <button
                onClick={handleReset}
                className="px-6 py-3 bg-peloton-slate-medium text-white font-semibold rounded-lg hover:bg-peloton-slate-light transition-all duration-200 flex items-center justify-center gap-2 border border-peloton-slate-light"
              >
                <RotateCcw className="w-5 h-5" />
                <span>Reset</span>
              </button>
            </div>
          </div>
        </div>

        {/* Results */}
        {recommendations.length > 0 && (
          <div className="animate-fade-in">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">
              Your Top Matches
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {recommendations.map((recommendation, index) => (
                <RecommendationCard
                  key={recommendation.instructor.name}
                  recommendation={recommendation}
                  rank={index + 1}
                />
              ))}
            </div>
          </div>
        )}

        {recommendations.length === 0 && !isLoading && hasSearched && (
          <div className="text-center py-12 animate-fade-in">
            <p className="text-gray-400 text-lg">
              No matches found with the selected filters. Try different instructors or adjust your filters!
            </p>
          </div>
        )}
      </div>
    </main>
  );
}
