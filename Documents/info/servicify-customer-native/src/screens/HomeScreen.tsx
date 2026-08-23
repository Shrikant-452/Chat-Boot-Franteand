import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  Animated,
  ActivityIndicator,
  Pressable,
  Dimensions,
  ImageBackground,
  TextInput,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { CompositeScreenProps } from '@react-navigation/native';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { LinearGradient } from 'expo-linear-gradient';
import {
  Bell,
  Search,
  MapPin,
  Heart,
  ArrowRight,
  Star,
  Zap,
  Droplet,
  Wind,
  Sparkles,
  Hammer,
  Paintbrush,
} from 'lucide-react-native';
import { AC_REPAIR_SERVICE_DETAILS } from '../mock/mockData';
import { fetchHomeData } from '../services/api';
import { RootStackParamList, TabParamList } from '../types/navigation';
import { useTheme } from '../theme/ThemeContext';
import { ThemeColors, SHADOWS } from '../theme/colors';

const { width } = Dimensions.get('window');

type Props = CompositeScreenProps<
  BottomTabScreenProps<TabParamList, 'HomeTab'>,
  NativeStackScreenProps<RootStackParamList>
>;


// Reusable Spring Button
const PressableScale = ({ children, onPress, style, scaleTo = 0.96 }: any) => {
  const scaleAnim = useRef(new Animated.Value(1)).current;

  return (
    <Pressable
      onPressIn={() => {
        Animated.spring(scaleAnim, { toValue: scaleTo, useNativeDriver: true, speed: 40, bounciness: 4 }).start();
      }}
      onPressOut={() => {
        Animated.spring(scaleAnim, { toValue: 1, useNativeDriver: true, speed: 40, bounciness: 4 }).start();
      }}
      onPress={onPress}
    >
      <Animated.View style={[style, { transform: [{ scale: scaleAnim }] }]}>
        {children}
      </Animated.View>
    </Pressable>
  );
};

const getGreeting = () => {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 12) return "Good Morning ☀️";
  if (hour >= 12 && hour < 17) return "Good Afternoon 🌤️";
  if (hour >= 17 && hour < 21) return "Good Evening 🌅";
  return "Good Night 🌙";
};

export const HomeScreen: React.FC<Props> = ({ navigation }) => {
  const { theme } = useTheme();
  const styles = React.useMemo(() => createStyles(theme), [theme]);

  const insets = useSafeAreaInsets();
  const [categories, setCategories] = useState<any[]>([]);
  const [popularProviders, setPopularProviders] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [isSearchVisible, setIsSearchVisible] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [greeting, setGreeting] = useState(getGreeting());

  // Animations
  const headerOpacity = useRef(new Animated.Value(0)).current;
  const heroTranslateY = useRef(new Animated.Value(40)).current;
  const contentOpacity = useRef(new Animated.Value(0)).current;
  const floatingAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await fetchHomeData();
        setCategories(data.categories);
        setPopularProviders(data.popularProviders);
        if (data.categories.length > 0) {
          setSelectedCategory(data.categories[0].id);
        }
        
        // Entrance Animations
        Animated.stagger(50, [
          Animated.timing(headerOpacity, { toValue: 1, duration: 250, useNativeDriver: true }),
          Animated.spring(heroTranslateY, { toValue: 0, tension: 80, friction: 6, useNativeDriver: true }),
          Animated.timing(contentOpacity, { toValue: 1, duration: 300, useNativeDriver: true }),
        ]).start();

        // Hero Floating Animation
        Animated.loop(
          Animated.sequence([
            Animated.timing(floatingAnim, { toValue: -8, duration: 2000, useNativeDriver: true }),
            Animated.timing(floatingAnim, { toValue: 0, duration: 2000, useNativeDriver: true }),
          ])
        ).start();

      } catch (e) {
        console.error('Failed to fetch home data', e);
      } finally {
        setIsLoading(false);
      }
    };
    loadData();
    
    const interval = setInterval(() => {
      setGreeting(getGreeting());
    }, 60000); // Check every minute

    return () => clearInterval(interval);
  }, []);

  const handleBookProvider = (providerId: string) => {
    navigation.navigate('ServiceDetails', {
      serviceId: AC_REPAIR_SERVICE_DETAILS.id,
      title: AC_REPAIR_SERVICE_DETAILS.title,
    });
  };

  if (isLoading) {
    return (
      <View style={[styles.container, { paddingTop: insets.top, justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator size="large" color={theme.primary} />
      </View>
    );
  }

  const renderIcon = (iconName: string, color: string, size = 18) => {
    switch (iconName) {
      case 'zap': return <Zap size={size} color={color} />;
      case 'droplet': return <Droplet size={size} color={color} />;
      case 'wind': return <Wind size={size} color={color} />;
      case 'sparkles': return <Sparkles size={size} color={color} />;
      case 'hammer': return <Hammer size={size} color={color} />;
      case 'paintbrush': return <Paintbrush size={size} color={color} />;
      default: return <Zap size={size} color={color} />;
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.scrollContent, { paddingTop: insets.top + 16 }]}
      >
        {/* Floating Header */}
        <Animated.View style={[styles.header, { opacity: headerOpacity }]}>
          <View>
            <Text style={styles.greeting}>{greeting}</Text>
            <Text style={styles.userName}>Priya Sharma</Text>
          </View>
          <View style={styles.headerRight}>
            <PressableScale 
              style={styles.iconButton}
              onPress={() => setIsSearchVisible(!isSearchVisible)}
            >
              <Search size={22} color={theme.textPrimary} />
            </PressableScale>
            <PressableScale 
              style={styles.iconButton}
              onPress={() => navigation.navigate('Notifications' as any)}
            >
              <Bell size={22} color={theme.textPrimary} />
              <View style={styles.badge} />
            </PressableScale>
            <PressableScale onPress={() => navigation.navigate('ProfileTab' as any)}>
              <Image source={{ uri: 'https://i.pravatar.cc/150?img=47' }} style={styles.avatar} />
            </PressableScale>
          </View>
        </Animated.View>

        {/* Search Bar Toggle */}
        {isSearchVisible && (
          <Animated.View style={styles.searchBarContainer}>
            <Search size={20} color={theme.textMuted} style={styles.searchIconInput} />
            <TextInput
              style={styles.searchInput}
              placeholder="What service do you need?"
              placeholderTextColor={theme.textMuted}
              value={searchQuery}
              onChangeText={setSearchQuery}
              autoFocus={true}
            />
          </Animated.View>
        )}

        {/* Hero Section with Floating Image */}
        <Animated.View style={{ transform: [{ translateY: heroTranslateY }] }}>
          <PressableScale 
            style={styles.heroContainer} 
            onPress={() => handleBookProvider(AC_REPAIR_SERVICE_DETAILS.id)}
          >
            <LinearGradient
              colors={[theme.primary, theme.secondary]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.heroCard}
            >
              <View style={styles.heroContent}>
                <View style={styles.heroTag}>
                  <Text style={styles.heroTagText}>PRO MEMBER</Text>
                </View>
                <Text style={styles.heroTitle}>Home Premium</Text>
                <Text style={styles.heroSubtitle}>Unlock exclusive discounts on top-rated professionals.</Text>
                <View style={styles.heroBtn}>
                  <Text style={styles.heroBtnText}>Explore</Text>
                  <ArrowRight size={16} color={theme.primary} />
                </View>
              </View>
              <Animated.Image 
                source={{ uri: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=300&auto=format&fit=crop' }} 
                style={[styles.heroImage, { transform: [{ translateY: floatingAnim }] }]} 
              />
            </LinearGradient>
          </PressableScale>
        </Animated.View>

        <Animated.View style={{ opacity: contentOpacity }}>
          {/* Modern Vertical Categories */}
          <View style={[styles.sectionTitleRow, { marginTop: 12 }]}>
            <Text style={styles.sectionTitle}>Categories</Text>
            <PressableScale>
              <Text style={styles.seeAllText}>See All</Text>
            </PressableScale>
          </View>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoryScroll}
          >
            {categories.map((cat, index) => {
              const isSelected = selectedCategory === cat.id;
              const isLast = index === categories.length - 1;
              return (
                <PressableScale 
                  key={cat.id} 
                  style={[styles.categoryCard, isSelected && styles.categoryCardSelected, { marginRight: isLast ? 0 : 16 }]}
                  onPress={() => setSelectedCategory(cat.id)}
                >
                  <View style={[styles.categoryIconCircle, isSelected && styles.categoryIconCircleSelected]}>
                    {renderIcon(cat.iconName, isSelected ? theme.card : theme.primary, 24)}
                  </View>
                  <Text style={[styles.categoryText, isSelected && styles.categoryTextSelected]} numberOfLines={1}>
                    {cat.name}
                  </Text>
                </PressableScale>
              );
            })}
          </ScrollView>

          {/* Popular Services */}
          <View style={[styles.sectionTitleRow, { marginTop: 24 }]}>
            <Text style={styles.sectionTitle}>Popular Services</Text>
            <PressableScale>
              <Text style={styles.seeAllText}>See All</Text>
            </PressableScale>
          </View>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.featuredScroll}
          >
            {popularProviders.map((provider, index) => {
              const isLast = index === popularProviders.length - 1;
              return (
              <PressableScale key={provider.id} style={[styles.featuredCard, { marginRight: isLast ? 0 : 16 }]} onPress={() => handleBookProvider(provider.id)}>
                <ImageBackground 
                  source={{ uri: provider.avatar }} 
                  style={styles.featuredImageBg}
                  imageStyle={{ borderRadius: 24 }}
                >
                  <LinearGradient
                    colors={['transparent', 'rgba(0,0,0,0.8)']}
                    style={styles.featuredGradient}
                  >
                    <PressableScale style={styles.heartBtn}>
                      <Heart size={18} color="#FFFFFF" />
                    </PressableScale>
                    <View style={styles.featuredInfo}>
                      <Text style={styles.featuredTitle}>{provider.name}</Text>
                      <View style={styles.featuredMetaRow}>
                        <Star size={14} color={theme.accent} fill={theme.accent} />
                        <Text style={styles.featuredMetaText}>{provider.rating} ({provider.experienceYears}+ yrs)</Text>
                      </View>
                    </View>
                  </LinearGradient>
                </ImageBackground>
              </PressableScale>
              );
            })}
          </ScrollView>

          {/* Bottom Padding for floating tab bar */}
          <View style={{ height: 100 }} />
        </Animated.View>
      </ScrollView>
    </View>
  );
};

const createStyles = (theme: ThemeColors) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.background,
  },
  scrollContent: {
    paddingBottom: 40,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  greeting: {
    fontSize: 14,
    color: theme.textMuted,
    fontWeight: '600',
    marginBottom: 4,
  },
  userName: {
    fontSize: 26,
    fontWeight: '800',
    color: theme.textPrimary,
    letterSpacing: -0.5,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: theme.card,
    justifyContent: 'center',
    alignItems: 'center',
    ...SHADOWS.small,
    shadowOpacity: theme.isDark ? 0 : 0.1,
    elevation: theme.isDark ? 0 : 4,
    shadowOpacity: 0.05,
  },
  badge: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: theme.accent,
    borderWidth: 2,
    borderColor: theme.card,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 2,
    borderColor: theme.card,
  },
  searchBarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.card,
    marginHorizontal: 20,
    marginBottom: 20,
    paddingHorizontal: 16,
    height: 52,
    borderRadius: 16,
    ...SHADOWS.small,
    shadowOpacity: theme.isDark ? 0 : 0.1,
    elevation: theme.isDark ? 0 : 4,
    shadowOpacity: 0.05,
  },
  searchIconInput: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: theme.textPrimary,
    fontWeight: '500',
  },
  heroContainer: {
    marginHorizontal: 20,
    marginBottom: 28,
    ...SHADOWS.medium,
    shadowOpacity: theme.isDark ? 0 : 0.1,
    elevation: theme.isDark ? 0 : 4,
    shadowColor: theme.primary,
    shadowOpacity: 0.3,
    shadowRadius: 15,
    shadowOffset: { width: 0, height: 10 },
  },
  heroCard: {
    borderRadius: 32,
    padding: 24,
    height: 180,
    flexDirection: 'row',
    overflow: 'hidden',
  },
  heroContent: {
    flex: 1,
    justifyContent: 'center',
    zIndex: 2,
  },
  heroTag: {
    backgroundColor: 'rgba(255,255,255,0.25)',
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    marginBottom: 12,
  },
  heroTagText: {
    fontSize: 10,
    fontWeight: '800',
    color: theme.card,
    letterSpacing: 1,
  },
  heroTitle: {
    fontSize: 24,
    fontWeight: '900',
    color: theme.card,
    marginBottom: 6,
    letterSpacing: -0.5,
  },
  heroSubtitle: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.85)',
    marginBottom: 16,
    maxWidth: '85%',
  },
  heroBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.card,
    alignSelf: 'flex-start',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    gap: 6,
  },
  heroBtnText: {
    fontSize: 13,
    fontWeight: '800',
    color: theme.primary,
  },
  heroImage: {
    position: 'absolute',
    right: -20,
    top: 10,
    width: 140,
    height: 140,
    borderRadius: 70,
    borderWidth: 4,
    borderColor: 'rgba(255,255,255,0.15)',
    zIndex: 1,
  },
  categoryScroll: {
    paddingHorizontal: 20,
    paddingBottom: 16,
  },
  categoryCard: {
    width: 90,
    alignItems: 'center',
    backgroundColor: theme.card,
    paddingVertical: 18,
    paddingHorizontal: 8,
    borderRadius: 24,
    ...SHADOWS.small,
    shadowOpacity: theme.isDark ? 0 : 0.1,
    elevation: theme.isDark ? 0 : 4,
    shadowOpacity: 0.05,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  categoryCardSelected: {
    backgroundColor: theme.primary,
    borderColor: theme.secondary,
    shadowColor: theme.primary,
    shadowOpacity: 0.3,
  },
  categoryIconCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: theme.isDark ? 'rgba(129, 140, 248, 0.15)' : '#EEF2FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  categoryIconCircleSelected: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  categoryText: {
    fontSize: 13,
    fontWeight: '700',
    color: theme.textPrimary,
    textAlign: 'center',
  },
  categoryTextSelected: {
    color: theme.card,
  },
  sectionTitleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: theme.textPrimary,
    letterSpacing: -0.5,
  },
  seeAllText: {
    fontSize: 14,
    fontWeight: '700',
    color: theme.primary,
  },
  featuredScroll: {
    paddingHorizontal: 20,
  },
  featuredCard: {
    width: width * 0.75,
    height: 220,
    borderRadius: 24,
    overflow: 'hidden',
    ...SHADOWS.small,
    shadowOpacity: theme.isDark ? 0 : 0.1,
    elevation: theme.isDark ? 0 : 4,
  },
  featuredImageBg: {
    width: '100%',
    height: '100%',
    justifyContent: 'flex-end',
  },
  featuredGradient: {
    height: '60%',
    justifyContent: 'flex-end',
    padding: 20,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  heartBtn: {
    position: 'absolute',
    top: 16,
    right: 16,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  featuredInfo: {
    gap: 4,
  },
  featuredTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  featuredMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  featuredMetaText: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.9)',
    fontWeight: '600',
  },
  discoverGrid: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    gap: 16,
  },
  gridColumn: {
    flex: 1,
    gap: 16,
  },
  discoverCard: {
    backgroundColor: theme.card,
    borderRadius: 24,
    overflow: 'hidden',
    ...SHADOWS.small,
    shadowOpacity: theme.isDark ? 0 : 0.1,
    elevation: theme.isDark ? 0 : 4,
    shadowOpacity: 0.05,
  },
  discoverImage: {
    width: '100%',
    height: '70%',
    backgroundColor: theme.border,
  },
  discoverTextContainer: {
    padding: 12,
    justifyContent: 'center',
  },
  discoverTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: theme.textPrimary,
    marginBottom: 2,
  },
  discoverSub: {
    fontSize: 12,
    color: theme.textMuted,
    fontWeight: '500',
  },
});
