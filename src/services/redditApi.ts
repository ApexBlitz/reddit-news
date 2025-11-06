import { RedditPost, RedditResponse } from '../types/reddit';

const REDDIT_API_BASE = 'https://www.reddit.com';

export const fetchRedditPosts = async (
  subreddit: string = 'news',
  limit: number = 25,
  sort: 'hot' | 'new' | 'top' = 'hot'
): Promise<RedditPost[]> => {
  try {
    const url = `${REDDIT_API_BASE}/r/${subreddit}/${sort}.json?limit=${limit}`;
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(`Erreur HTTP: ${response.status}`);
    }
    
    const data: RedditResponse = await response.json();
    return data.data.children.map((child) => child.data);
  } catch (error) {
    console.error('Erreur lors de la récupération des articles Reddit:', error);
    throw error;
  }
};

export const formatDate = (timestamp: number): string => {
  const date = new Date(timestamp * 1000);
  const now = new Date();
  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);
  
  if (diffInSeconds < 60) {
    return 'Il y a moins d\'une minute';
  } else if (diffInSeconds < 3600) {
    const minutes = Math.floor(diffInSeconds / 60);
    return `Il y a ${minutes} minute${minutes > 1 ? 's' : ''}`;
  } else if (diffInSeconds < 86400) {
    const hours = Math.floor(diffInSeconds / 3600);
    return `Il y a ${hours} heure${hours > 1 ? 's' : ''}`;
  } else if (diffInSeconds < 604800) {
    const days = Math.floor(diffInSeconds / 86400);
    return `Il y a ${days} jour${days > 1 ? 's' : ''}`;
  } else {
    return date.toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  }
};

export const formatNumber = (num: number): string => {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'M';
  } else if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'k';
  }
  return num.toString();
};

