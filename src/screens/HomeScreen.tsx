import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  RefreshControl,
  ActivityIndicator,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { fetchRedditPosts } from '../services/redditApi';
import { rankPosts, RankingType, getRankingLabel, getRankingIcon, RankedPost } from '../services/rankingService';
import { lightImpact, mediumImpact, successNotification } from '../utils/haptics';
import ArticleCard from '../components/ArticleCard';
import { RootStackParamList } from '../../App';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

interface Subreddit {
  name: string;
  label: string;
  icon: string;
}

const SUBREDDITS: Subreddit[] = [
  { name: 'news', label: 'Actualités', icon: '📰' },
  { name: 'worldnews', label: 'Monde', icon: '🌍' },
  { name: 'technology', label: 'Tech', icon: '💻' },
  { name: 'science', label: 'Science', icon: '🔬' },
  { name: 'politics', label: 'Politique', icon: '🏛️' },
  { name: 'business', label: 'Business', icon: '💼' },
  { name: 'sports', label: 'Sports', icon: '⚽' },
  { name: 'entertainment', label: 'Divertissement', icon: '🎬' },
  { name: 'gaming', label: 'Gaming', icon: '🎮' },
  { name: 'programming', label: 'Code', icon: '💻' },
  { name: 'space', label: 'Espace', icon: '🚀' },
  { name: 'futurology', label: 'Futur', icon: '🔮' },
];

const RANKING_TYPES: RankingType[] = ['engagement', 'trending', 'score', 'comments', 'recent'];

export default function HomeScreen({ navigation }: Props) {
  const [posts, setPosts] = useState<RankedPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [selectedSubreddit, setSelectedSubreddit] = useState('news');
  const [selectedRanking, setSelectedRanking] = useState<RankingType>('engagement');
  const [error, setError] = useState<string | null>(null);
  const [showRankingMenu, setShowRankingMenu] = useState(false);

  const loadPosts = async (subreddit: string = selectedSubreddit) => {
    try {
      setError(null);
      const data = await fetchRedditPosts(subreddit, 50, 'hot');
      const ranked = rankPosts(data, selectedRanking);
      setPosts(ranked);
      try {
        await successNotification();
      } catch (e) {
        // Ignore haptics errors
      }
    } catch (err) {
      setError('Impossible de charger les articles. Vérifiez votre connexion internet.');
      console.error(err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadPosts();
  }, [selectedSubreddit, selectedRanking]);

  const onRefresh = () => {
    setRefreshing(true);
    mediumImpact().catch(() => {});
    loadPosts();
  };

  const handleArticlePress = (post: RankedPost) => {
    lightImpact().catch(() => {});
    navigation.navigate('ArticleDetail', { post });
  };

  const handleSubredditChange = (subreddit: string) => {
    if (subreddit !== selectedSubreddit) {
      mediumImpact().catch(() => {});
      setSelectedSubreddit(subreddit);
      setLoading(true);
    }
  };

  const handleRankingChange = (ranking: RankingType) => {
    if (ranking !== selectedRanking) {
      mediumImpact().catch(() => {});
      setSelectedRanking(ranking);
      setShowRankingMenu(false);
    }
  };

  const getSubredditInfo = (name: string) => {
    return SUBREDDITS.find((s) => s.name === name) || { name, label: name, icon: '📌' };
  };

  if (loading && !refreshing) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#FF4500" />
        <Text style={styles.loadingText}>Chargement des articles...</Text>
      </View>
    );
  }

  if (error && !loading) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.errorText}>{error}</Text>
        <TouchableOpacity
          style={styles.retryButton}
          onPress={() => {
            mediumImpact().catch(() => {});
            setLoading(true);
            loadPosts();
          }}
        >
          <Text style={styles.retryButtonText}>Réessayer</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header avec sélecteur de ranking */}
      <View style={styles.header}>
        <View style={styles.rankingSelector}>
          <TouchableOpacity
            style={styles.rankingButton}
            onPress={() => {
              lightImpact().catch(() => {});
              setShowRankingMenu(!showRankingMenu);
            }}
          >
            <Text style={styles.rankingButtonIcon}>
              {getRankingIcon(selectedRanking)}
            </Text>
            <Text style={styles.rankingButtonText}>
              {getRankingLabel(selectedRanking)}
            </Text>
            <Text style={styles.rankingButtonArrow}>
              {showRankingMenu ? '▲' : '▼'}
            </Text>
          </TouchableOpacity>

          {showRankingMenu && (
            <View style={styles.rankingMenu}>
              {RANKING_TYPES.map((type) => (
                <TouchableOpacity
                  key={type}
                  style={[
                    styles.rankingMenuItem,
                    selectedRanking === type && styles.rankingMenuItemActive,
                  ]}
                  onPress={() => handleRankingChange(type)}
                >
                  <Text style={styles.rankingMenuItemIcon}>
                    {getRankingIcon(type)}
                  </Text>
                  <Text
                    style={[
                      styles.rankingMenuItemText,
                      selectedRanking === type && styles.rankingMenuItemTextActive,
                    ]}
                  >
                    {getRankingLabel(type)}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>
      </View>

      {/* Sélecteur de subreddits */}
      <View style={styles.subredditSelector}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.subredditList}
        >
          {SUBREDDITS.map((subreddit) => {
            const isSelected = selectedSubreddit === subreddit.name;
            return (
              <TouchableOpacity
                key={subreddit.name}
                style={[
                  styles.subredditButton,
                  isSelected && styles.subredditButtonActive,
                ]}
                onPress={() => handleSubredditChange(subreddit.name)}
              >
                <Text style={styles.subredditIcon}>{subreddit.icon}</Text>
                <Text
                  style={[
                    styles.subredditButtonText,
                    isSelected && styles.subredditButtonTextActive,
                  ]}
                >
                  {subreddit.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* Liste des articles */}
      <FlatList
        data={posts}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => (
          <ArticleCard
            post={item}
            rank={item.rank}
            rankingType={selectedRanking}
            onPress={() => handleArticlePress(item)}
          />
        )}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor="#FF4500"
            colors={['#FF4500']}
          />
        }
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>Aucun article trouvé</Text>
          </View>
        }
        initialNumToRender={10}
        maxToRenderPerBatch={10}
        windowSize={10}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F8F9FA',
    padding: 20,
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: '#666',
    fontWeight: '500',
  },
  errorText: {
    fontSize: 16,
    color: '#FF3B30',
    textAlign: 'center',
    marginBottom: 20,
    fontWeight: '500',
  },
  retryButton: {
    backgroundColor: '#FF4500',
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 12,
    shadowColor: '#FF4500',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  retryButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  header: {
    backgroundColor: '#FFFFFF',
    paddingTop: 8,
    paddingBottom: 12,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  rankingSelector: {
    position: 'relative',
  },
  rankingButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3F4F6',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#E5E7EB',
  },
  rankingButtonIcon: {
    fontSize: 18,
    marginRight: 8,
  },
  rankingButtonText: {
    flex: 1,
    fontSize: 15,
    fontWeight: '600',
    color: '#1F2937',
  },
  rankingButtonArrow: {
    fontSize: 12,
    color: '#6B7280',
  },
  rankingMenu: {
    position: 'absolute',
    top: '100%',
    left: 0,
    right: 0,
    marginTop: 8,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 8,
    zIndex: 1000,
    overflow: 'hidden',
  },
  rankingMenuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  rankingMenuItemActive: {
    backgroundColor: '#FFF5F0',
  },
  rankingMenuItemIcon: {
    fontSize: 18,
    marginRight: 12,
  },
  rankingMenuItemText: {
    flex: 1,
    fontSize: 15,
    color: '#374151',
    fontWeight: '500',
  },
  rankingMenuItemTextActive: {
    color: '#FF4500',
    fontWeight: '700',
  },
  subredditSelector: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  subredditList: {
    paddingHorizontal: 16,
  },
  subredditButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#F3F4F6',
    marginRight: 8,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  subredditButtonActive: {
    backgroundColor: '#FF4500',
    borderColor: '#FF4500',
    shadowColor: '#FF4500',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 3,
  },
  subredditIcon: {
    fontSize: 16,
    marginRight: 6,
  },
  subredditButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6B7280',
  },
  subredditButtonTextActive: {
    color: '#FFFFFF',
  },
  listContent: {
    paddingVertical: 12,
  },
  emptyContainer: {
    padding: 40,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: '#9CA3AF',
    fontWeight: '500',
  },
});
