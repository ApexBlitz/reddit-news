import { RedditPost } from '../types/reddit';

export type RankingType = 'score' | 'comments' | 'engagement' | 'recent' | 'trending';

export interface RankedPost extends RedditPost {
  rank: number;
  rankingScore: number;
}

/**
 * Calcule un score d'engagement basé sur le score, les commentaires et la récence
 */
const calculateEngagementScore = (post: RedditPost): number => {
  const now = Date.now() / 1000;
  const ageInHours = (now - post.created_utc) / 3600;
  
  // Score de base (score + commentaires)
  const baseScore = post.score + (post.num_comments * 2);
  
  // Bonus pour les posts récents (décroissance exponentielle)
  const recencyBonus = Math.max(0, 100 / (1 + ageInHours / 24));
  
  // Bonus pour les posts avec beaucoup d'interaction
  const interactionBonus = Math.log10(post.num_comments + 1) * 10;
  
  return baseScore + recencyBonus + interactionBonus;
};

/**
 * Calcule un score de trending basé sur la vitesse de croissance
 */
const calculateTrendingScore = (post: RedditPost): number => {
  const now = Date.now() / 1000;
  const ageInHours = (now - post.created_utc) / 3600;
  
  if (ageInHours < 1) {
    // Posts très récents avec beaucoup d'upvotes = trending
    return post.score / ageInHours;
  }
  
  // Score normalisé par heure
  return post.score / Math.max(1, ageInHours);
};

/**
 * Trie et classe les posts selon le type de ranking
 */
export const rankPosts = (
  posts: RedditPost[],
  rankingType: RankingType = 'engagement'
): RankedPost[] => {
  let ranked: RankedPost[];

  switch (rankingType) {
    case 'score':
      ranked = posts
        .map((post) => ({
          ...post,
          rankingScore: post.score,
        }))
        .sort((a, b) => b.rankingScore - a.rankingScore);
      break;

    case 'comments':
      ranked = posts
        .map((post) => ({
          ...post,
          rankingScore: post.num_comments,
        }))
        .sort((a, b) => b.rankingScore - a.rankingScore);
      break;

    case 'engagement':
      ranked = posts
        .map((post) => ({
          ...post,
          rankingScore: calculateEngagementScore(post),
        }))
        .sort((a, b) => b.rankingScore - a.rankingScore);
      break;

    case 'recent':
      ranked = posts
        .map((post) => ({
          ...post,
          rankingScore: post.created_utc,
        }))
        .sort((a, b) => b.rankingScore - a.rankingScore);
      break;

    case 'trending':
      ranked = posts
        .map((post) => ({
          ...post,
          rankingScore: calculateTrendingScore(post),
        }))
        .sort((a, b) => b.rankingScore - a.rankingScore);
      break;

    default:
      ranked = posts.map((post) => ({
        ...post,
        rankingScore: 0,
      }));
  }

  // Ajouter le rang (position dans la liste)
  return ranked.map((post, index) => ({
    ...post,
    rank: index + 1,
  }));
};

/**
 * Obtient le label du type de ranking
 */
export const getRankingLabel = (type: RankingType): string => {
  const labels: Record<RankingType, string> = {
    score: 'Score',
    comments: 'Commentaires',
    engagement: 'Engagement',
    recent: 'Récent',
    trending: 'Tendance',
  };
  return labels[type];
};

/**
 * Obtient l'icône du type de ranking
 */
export const getRankingIcon = (type: RankingType): string => {
  const icons: Record<RankingType, string> = {
    score: '🔥',
    comments: '💬',
    engagement: '⭐',
    recent: '🕒',
    trending: '📈',
  };
  return icons[type];
};

