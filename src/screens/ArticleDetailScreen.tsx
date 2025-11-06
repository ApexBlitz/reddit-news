import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Image,
  TouchableOpacity,
  Linking,
  SafeAreaView,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RankedPost } from '../services/rankingService';
import { formatDate, formatNumber } from '../services/redditApi';
import { mediumImpact, lightImpact, successNotification } from '../utils/haptics';
import { RootStackParamList } from '../../App';

type Props = NativeStackScreenProps<RootStackParamList, 'ArticleDetail'>;

export default function ArticleDetailScreen({ route, navigation }: Props) {
  const { post } = route.params;
  const rankedPost = post;

  const hasThumbnail = post.thumbnail && 
    post.thumbnail.startsWith('http') && 
    post.thumbnail !== 'self' &&
    post.thumbnail !== 'default' &&
    post.thumbnail !== 'nsfw';

  const handleOpenLink = async () => {
    try {
      await mediumImpact();
    } catch (e) {
      // Ignore haptics errors
    }
    const url = post.url.startsWith('http') 
      ? post.url 
      : `https://www.reddit.com${post.url}`;
    
    const supported = await Linking.canOpenURL(url);
    if (supported) {
      await Linking.openURL(url);
      try {
        await successNotification();
      } catch (e) {
        // Ignore haptics errors
      }
    }
  };

  const handleOpenReddit = async () => {
    try {
      await mediumImpact();
    } catch (e) {
      // Ignore haptics errors
    }
    const redditUrl = `https://www.reddit.com${post.permalink}`;
    const supported = await Linking.canOpenURL(redditUrl);
    if (supported) {
      await Linking.openURL(redditUrl);
      try {
        await successNotification();
      } catch (e) {
        // Ignore haptics errors
      }
    }
  };

  const getRankBadge = (rank?: number) => {
    if (!rank) return null;
    if (rank === 1) return '🥇';
    if (rank === 2) return '🥈';
    if (rank === 3) return '🥉';
    if (rank <= 10) return '⭐';
    return null;
  };

  const rankBadge = getRankBadge(rankedPost?.rank);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView 
        style={styles.scrollView} 
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Header avec rang et métadonnées */}
        <View style={styles.header}>
          <View style={styles.headerTop}>
            <View style={styles.subredditContainer}>
              <View style={styles.subredditBadge}>
                <Text style={styles.subreddit}>r/{post.subreddit}</Text>
              </View>
              {rankBadge && rankedPost?.rank && (
                <View style={styles.rankBadgeContainer}>
                  <Text style={styles.rankBadgeIcon}>{rankBadge}</Text>
                  <Text style={styles.rankText}>#{rankedPost.rank}</Text>
                </View>
              )}
            </View>
            <Text style={styles.date}>{formatDate(post.created_utc)}</Text>
          </View>
          <View style={styles.authorContainer}>
            <Text style={styles.authorLabel}>Par</Text>
            <Text style={styles.author}>u/{post.author}</Text>
          </View>
        </View>

        {/* Titre */}
        <Text style={styles.title}>{post.title}</Text>

        {/* Image */}
        {hasThumbnail && (
          <View style={styles.imageContainer}>
            <Image
              source={{ uri: post.thumbnail }}
              style={styles.image}
              resizeMode="cover"
            />
          </View>
        )}

        {/* Contenu texte */}
        {post.selftext && (
          <View style={styles.textContainer}>
            <Text style={styles.selftext}>{post.selftext}</Text>
          </View>
        )}

        {/* Statistiques */}
        <View style={styles.statsContainer}>
          <View style={styles.statBox}>
            <Text style={styles.statIcon}>⬆️</Text>
            <Text style={styles.statValue}>{formatNumber(post.score)}</Text>
            <Text style={styles.statLabel}>Score</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statIcon}>💬</Text>
            <Text style={styles.statValue}>{formatNumber(post.num_comments)}</Text>
            <Text style={styles.statLabel}>Commentaires</Text>
          </View>
          {post.domain && (
            <View style={styles.statBox}>
              <Text style={styles.statIcon}>🔗</Text>
              <Text style={styles.statValue} numberOfLines={1}>
                {post.domain.length > 15 ? post.domain.substring(0, 15) + '...' : post.domain}
              </Text>
              <Text style={styles.statLabel}>Source</Text>
            </View>
          )}
        </View>

        {/* Badge NSFW */}
        {post.over_18 && (
          <View style={styles.nsfwBadge}>
            <Text style={styles.nsfwText}>⚠️ Contenu NSFW</Text>
          </View>
        )}

        {/* Actions */}
        <View style={styles.actionsContainer}>
          <TouchableOpacity
            style={[styles.button, styles.primaryButton]}
            onPress={handleOpenLink}
            activeOpacity={0.8}
          >
            <Text style={styles.buttonIcon}>🌐</Text>
            <Text style={styles.buttonText}>Ouvrir l'article</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.button, styles.secondaryButton]}
            onPress={handleOpenReddit}
            activeOpacity={0.8}
          >
            <Text style={styles.buttonIcon}>🔴</Text>
            <Text style={[styles.buttonText, styles.secondaryButtonText]}>
              Voir sur Reddit
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 20,
  },
  header: {
    marginBottom: 20,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  subredditContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    flexWrap: 'wrap',
  },
  subredditBadge: {
    backgroundColor: '#FFF5F0',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#FFE5D9',
    marginRight: 8,
  },
  subreddit: {
    fontSize: 13,
    fontWeight: '700',
    color: '#FF4500',
  },
  rankBadgeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#FDE68A',
  },
  rankBadgeIcon: {
    fontSize: 16,
    marginRight: 4,
  },
  rankText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#92400E',
  },
  date: {
    fontSize: 12,
    color: '#9CA3AF',
    fontWeight: '500',
  },
  authorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  authorLabel: {
    fontSize: 13,
    color: '#6B7280',
    marginRight: 6,
  },
  author: {
    fontSize: 13,
    color: '#374151',
    fontWeight: '600',
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: '#1F2937',
    marginBottom: 20,
    lineHeight: 34,
    letterSpacing: -0.5,
  },
  imageContainer: {
    width: '100%',
    height: 280,
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 8,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  textContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#F3F4F6',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  selftext: {
    fontSize: 16,
    color: '#374151',
    lineHeight: 26,
    letterSpacing: 0.2,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#F3F4F6',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  statBox: {
    alignItems: 'center',
    flex: 1,
  },
  statIcon: {
    fontSize: 24,
    marginBottom: 8,
  },
  statValue: {
    fontSize: 22,
    fontWeight: '800',
    color: '#FF4500',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 11,
    color: '#6B7280',
    textTransform: 'uppercase',
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  nsfwBadge: {
    backgroundColor: '#FEE2E2',
    borderRadius: 12,
    padding: 14,
    marginBottom: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#FECACA',
  },
  nsfwText: {
    fontSize: 14,
    color: '#DC2626',
    fontWeight: '700',
  },
  actionsContainer: {
    gap: 12,
    marginTop: 8,
    marginBottom: 20,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  primaryButton: {
    backgroundColor: '#FF4500',
  },
  secondaryButton: {
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: '#FF4500',
  },
  buttonIcon: {
    fontSize: 20,
    marginRight: 10,
  },
  buttonText: {
    fontSize: 17,
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: 0.3,
  },
  secondaryButtonText: {
    color: '#FF4500',
  },
});
