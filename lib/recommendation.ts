import { Instructor, INSTRUCTORS, cleanTag } from './instructors';

export interface Recommendation {
  instructor: Instructor;
  score: number;
  sharedStyles: string[];
  message: string;
}

export interface RecommendationFilters {
  languages?: Set<string>;
  modalities?: Set<string>;
}

export function findRecommendations(
  likedInstructors: Instructor[],
  dislikedInstructor: Instructor | null,
  filters?: RecommendationFilters
): Recommendation[] {
  if (likedInstructors.length < 2) {
    return [];
  }

  // Extract all unique styles from the two liked instructors
  const likedStyles = new Set<string>();
  likedInstructors.forEach(instructor => {
    instructor.styles.forEach(style => likedStyles.add(style));
  });

  // Get names of instructors to exclude
  const excludedNames = new Set<string>();
  likedInstructors.forEach(instructor => excludedNames.add(instructor.name));
  if (dislikedInstructor) {
    excludedNames.add(dislikedInstructor.name);
  }

  // Score each instructor, then filter by language/modality before taking top 3
  let scored: Recommendation[] = INSTRUCTORS
    .filter(instructor => !excludedNames.has(instructor.name))
    .map(instructor => {
      // Count matching styles
      const sharedStyles = instructor.styles.filter(style => likedStyles.has(style));
      const score = sharedStyles.length;

      // Generate personalized message
      let message = `You'll love ${instructor.name.split(' ')[0]}'s `;
      if (sharedStyles.length > 0) {
        const cleanedStyles = sharedStyles.map(cleanTag);
        if (cleanedStyles.length === 1) {
          message += `${cleanedStyles[0].toLowerCase()} approach`;
        } else if (cleanedStyles.length === 2) {
          message += `${cleanedStyles[0].toLowerCase()} and ${cleanedStyles[1].toLowerCase()} style`;
        } else {
          message += `${cleanedStyles.slice(0, -1).join(', ').toLowerCase()}, and ${cleanedStyles[cleanedStyles.length - 1].toLowerCase()} training`;
        }
        message += `, which matches what you love about your favorite instructors.`;
      } else {
        message += `unique training style that offers a fresh perspective.`;
      }

      return {
        instructor,
        score,
        sharedStyles,
        message,
      };
    })
    .filter(rec => rec.score > 0) // Only include instructors with at least one matching style
    .sort((a, b) => b.score - a.score); // Sort by score descending

  // Apply language filter before selecting top 3
  if (filters?.languages && filters.languages.size > 0) {
    scored = scored.filter(rec => filters.languages!.has(rec.instructor.language));
  }

  // Apply modality filter before selecting top 3 (instructor must have at least one selected modality)
  if (filters?.modalities && filters.modalities.size > 0) {
    scored = scored.filter(rec =>
      rec.instructor.modality.some(mod => filters.modalities!.has(mod))
    );
  }

  // Now take top 3 from the filtered pool
  return scored.slice(0, 3);
}
