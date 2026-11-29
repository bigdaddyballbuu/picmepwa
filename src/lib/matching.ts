import { Tag } from '@/types/database.types';

export interface PhotographerMatchResult {
  photographerId: string;
  matchedTagsCount: number;
  totalSelectedTags: number;
  matchPercentage: number;
  matchedTags: Tag[];
}

/**
 * Calculates tag overlap match score between customer selected tags (or photos)
 * and photographer signature tags.
 */
export function calculateMatchScore(
  selectedTagIds: string[],
  photographerTagIds: string[],
  allTags: Tag[]
): { matchPercentage: number; matchedTags: Tag[] } {
  if (!selectedTagIds.length || !photographerTagIds.length) {
    return { matchPercentage: 0, matchedTags: [] };
  }

  const selectedSet = new Set(selectedTagIds);
  const matchedIds = photographerTagIds.filter((id) => selectedSet.has(id));

  // Percentage calculated based on user's selection coverage and photographer's strength
  const ratio = matchedIds.length / Math.max(selectedTagIds.length, 1);
  const matchPercentage = Math.min(Math.round(ratio * 100), 100);

  const matchedTags = allTags.filter((t) => matchedIds.includes(t.id));

  return {
    matchPercentage,
    matchedTags,
  };
}
