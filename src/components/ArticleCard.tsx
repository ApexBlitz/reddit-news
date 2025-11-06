import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
} from 'react-native';
import { RankedPost } from '../services/rankingService';
import { formatDate, formatNumber } from '../services/redditApi';
import { getRankingIcon } from '../services/rankingService';

interface ArticleCardProps {
  post: RankedPost;
  rank: number;
  rankingType: string;
  onPress: () => void;
}

export default function ArticleCard({ post, rank, rankingType, onPress }: ArticleCardProps) {
  const hasThumbnail = post.thumbnail && 
    post.thumbnail.startsWith('http') && 
    post.thumbnail !== 'self' &&
    post.thumbnail !== 'default' &&
    post.thumbnail !== 'nsfw';

  const getRankColor = (rank: number): string => {
    if (rank === 1) return '#FFD700'; // Or
    if (rank === 2) return '#C0C0C0'; // Argent
    if (rank === 3) return '#CD7F32'; // Bronze
    if (rank <= 10) return '#FF4500'; // Top 10
    return '#9CA3AF'; // Autres
  };

  const getRankBadge = (rank: number) => {
    if (rank <= 3) {
      const medals = ['🥇', '🥈', '🥉'];
      return medals[rank - 1];
    }
    if (rank <= 10) {
      return '⭐';
    }
    return null;
  };

  const rankBadge = getRankBadge(rank);
  const rankColor = getRankColor(rank);

  return (
    <TouchableOpacity 
      style={styles.card} 
      onPress={onPress} 
      activeOpacity={0.85}
    >
      {/* Header avec rang et subreddit */}
      <View style={styles.header}>
        <View style={styles.rankContainer}>
          {rankBadge ? (
            <Text style={styles.rankBadge}>{rankBadge}</Text>
          ) : (
            <View style={[styles.rankCircle, { backgroundColor: rankColor }]}>
              <Text style={styles.rankNumber}>{rank}</Text>
            </View>
          )}
          <View style={styles.rankingInfo}>
            <Text style={styles.rankingType}>
              {getRankingIcon(rankingType as any)} {rankingType}
            </Text>
          </View>
        </View>
        <View style={styles.metaContainer}>
          <View style={styles.subredditBadge}>
            <Text style={styles.subreddit}>r/{post.subreddit}</Text>
          </View>
        </View>
      </View>

      {/* Titre */}
      <Text style={styles.title} numberOfLines={3}>
        {post.title}
      </Text>

      {/* Miniature */}
      {hasThumbnail && (
        <View style={styles.thumbnailContainer}>
          <Image
            source={{ uri: post.thumbnail }}
            style={styles.thumbnail}
            resizeMode="cover"
          />
          {rank <= 3 && (
            <View style={styles.topBadge}>
              <Text style={styles.topBadgeText}>Top {rank}</Text>
            </View>
          )}
        </View>
      )}

      {/* Footer avec stats */}
      <View style={styles.footer}>
        <View style={styles.stats}>
          <View style={[styles.statItem, styles.statItemScore]}>
            <Text style={styles.statIcon}>⬆️</Text>
            <Text style={styles.statText}>{formatNumber(post.score)}</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statIcon}>💬</Text>
            <Text style={styles.statText}>{formatNumber(post.num_comments)}</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statIcon}>👤</Text>
            <Text style={styles.statText} numberOfLines={1}>
              u/{post.author.length > 15 ? post.author.substring(0, 15) + '...' : post.author}
            </Text>
          </View>
        </View>
        <View style={styles.footerBottom}>
          <View style={styles.timeContainer}>
            <Text style={styles.statIcon}>🕒</Text>
            <Text style={styles.timeText}>{formatDate(post.created_utc)}</Text>
          </View>
          {post.domain && (
            <Text style={styles.domain} numberOfLines={1}>
              {post.domain}
            </Text>
          )}
        </View>
        {post.over_18 && (
          <View style={styles.nsfwBadge}>
            <Text style={styles.nsfwText}>⚠️ NSFW</Text>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 6,
    borderWidth: 1,
    borderColor: '#F3F4F6',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  rankContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  rankCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  rankNumber: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  rankBadge: {
    fontSize: 24,
    marginRight: 8,
  },
  rankingInfo: {
    flex: 1,
  },
  rankingType: {
    fontSize: 11,
    color: '#6B7280',
    fontWeight: '500',
    textTransform: 'capitalize',
  },
  metaContainer: {
    alignItems: 'flex-end',
  },
  subredditBadge: {
    backgroundColor: '#FFF5F0',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#FFE5D9',
  },
  subreddit: {
    fontSize: 11,
    fontWeight: '700',
    color: '#FF4500',
  },
  title: {
    fontSize: 17,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 12,
    lineHeight: 24,
    letterSpacing: -0.3,
  },
  thumbnailContainer: {
    width: '100%',
    height: 200,
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 12,
    position: 'relative',
  },
  thumbnail: {
    width: '100%',
    height: '100%',
  },
  topBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  topBadgeText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
  },
  footer: {
    marginTop: 4,
  },
  stats: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    flexWrap: 'wrap',
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 16,
    marginBottom: 4,
  },
  statItemScore: {
    backgroundColor: '#F0F9FF',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  statIcon: {
    fontSize: 14,
    marginRight: 4,
  },
  statText: {
    fontSize: 13,
    color: '#374151',
    fontWeight: '600',
  },
  footerBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 4,
  },
  timeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  timeText: {
    fontSize: 11,
    color: '#9CA3AF',
    fontWeight: '500',
    marginLeft: 4,
  },
  domain: {
    fontSize: 11,
    color: '#9CA3AF',
    fontStyle: 'italic',
    maxWidth: '50%',
  },
  nsfwBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#FEE2E2',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    marginTop: 8,
  },
  nsfwText: {
    fontSize: 10,
    color: '#DC2626',
    fontWeight: '700',
  },
});
