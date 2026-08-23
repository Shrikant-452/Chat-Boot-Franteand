import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
  Animated,
  Dimensions,
  Pressable,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { LinearGradient } from 'expo-linear-gradient';
import { Star, ShieldCheck, Clock, CheckCircle2, ArrowLeft, Heart } from 'lucide-react-native';
import { AC_REPAIR_SERVICE_DETAILS } from '../mock/mockData';
import { RootStackParamList } from '../types/navigation';
import { useTheme } from '../theme/ThemeContext';
import { ThemeColors, SHADOWS } from '../theme/colors';

const { width } = Dimensions.get('window');

type Props = NativeStackScreenProps<RootStackParamList, 'ServiceDetails'>;


// Reusable Spring Button
const PressableScale = ({ children, onPress, style, scaleTo = 0.96 }: any) => {
  const scaleAnim = useRef(new Animated.Value(1)).current;
  return (
    <Pressable
      onPressIn={() => Animated.spring(scaleAnim, { toValue: scaleTo, useNativeDriver: true, speed: 30, bounciness: 5 }).start()}
      onPressOut={() => Animated.spring(scaleAnim, { toValue: 1, useNativeDriver: true, speed: 30, bounciness: 5 }).start()}
      onPress={onPress}
    >
      <Animated.View style={[style, { transform: [{ scale: scaleAnim }] }]}>
        {children}
      </Animated.View>
    </Pressable>
  );
};

export const ServiceDetailsScreen: React.FC<Props> = ({ navigation, route }) => {
  const { theme } = useTheme();
  const styles = React.useMemo(() => createStyles(theme), [theme]);

  const insets = useSafeAreaInsets();
  const service = AC_REPAIR_SERVICE_DETAILS;

  // Animations
  const scrollY = useRef(new Animated.Value(0)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideYAnim = useRef(new Animated.Value(30)).current;
  const ctaSlideAnim = useRef(new Animated.Value(100)).current;

  // Staggered list animations
  const listItemsAnims = useRef([...Array(4)].map(() => new Animated.Value(0))).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 400,
        useNativeDriver: true,
      }),
      Animated.spring(slideYAnim, {
        toValue: 0,
        tension: 60,
        friction: 8,
        useNativeDriver: true,
      }),
      Animated.spring(ctaSlideAnim, {
        toValue: 0,
        tension: 50,
        friction: 7,
        useNativeDriver: true,
        delay: 200,
      }),
      Animated.stagger(100, listItemsAnims.map(anim => 
        Animated.spring(anim, {
          toValue: 1,
          tension: 60,
          friction: 7,
          useNativeDriver: true,
        })
      ))
    ]).start();
  }, []);

  const headerOpacity = scrollY.interpolate({
    inputRange: [0, 100],
    outputRange: [0, 1],
    extrapolate: 'clamp',
  });

  return (
    <View style={styles.container}>
      {/* Dynamic Header */}
      <Animated.View style={[styles.headerContainer, { paddingTop: insets.top, opacity: headerOpacity }]}>
        <LinearGradient
          colors={[theme.card, theme.isDark ? 'rgba(30,41,59,0.9)' : 'rgba(255,255,255,0.9)']}
          style={StyleSheet.absoluteFillObject}
        />
        <Text style={styles.headerTitle} numberOfLines={1}>
          {route.params?.title || service.title}
        </Text>
      </Animated.View>

      {/* Floating Back & Favorite Buttons */}
      <View style={[styles.floatingControls, { top: insets.top + 10 }]}>
        <PressableScale style={styles.circleBtn} onPress={() => navigation.goBack()}>
          <ArrowLeft size={22} color={theme.textPrimary} />
        </PressableScale>
        <PressableScale style={styles.circleBtn}>
          <Heart size={22} color={theme.textPrimary} />
        </PressableScale>
      </View>

      <Animated.ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: true }
        )}
        scrollEventThrottle={16}
      >
        <Animated.View style={{ opacity: fadeAnim, transform: [{ translateY: slideYAnim }] }}>
          {/* Hero Image Section */}
          <View style={styles.heroWrapper}>
            <Image source={{ uri: service.heroImage }} style={styles.heroImage} />
            <LinearGradient
              colors={['transparent', 'rgba(0,0,0,0.7)']}
              style={styles.heroGradient}
            >
              <View style={styles.heroTitleRow}>
                <Text style={styles.heroTitle}>{route.params?.title || service.title}</Text>
                <View style={styles.ratingBadge}>
                  <Star size={14} color={theme.accent} fill={theme.accent} />
                  <Text style={styles.ratingText}>{service.rating}</Text>
                </View>
              </View>
              <Text style={styles.reviewCount}>{service.reviewsCount} verified reviews</Text>
            </LinearGradient>
          </View>

          {/* Service Description */}
          <View style={styles.contentSection}>
            <Text style={styles.serviceDescription}>{service.description}</Text>

            {/* Premium Price & Guarantee Card */}
            <LinearGradient
              colors={['#EEF2FF', '#FFFFFF']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.priceCard}
            >
              <View style={styles.priceHeader}>
                <Text style={styles.priceLabel}>Starting Price</Text>
                <Text style={styles.priceValue}>₹{service.startingPrice}</Text>
              </View>

              <View style={styles.divider} />

              <View style={styles.guaranteeRow}>
                <View style={styles.guaranteeItem}>
                  <View style={styles.guaranteeIconCircle}>
                    <ShieldCheck size={20} color={theme.primary} />
                  </View>
                  <View>
                    <Text style={styles.guaranteeTitle}>Warranty</Text>
                    <Text style={styles.guaranteeSub}>{service.warrantyDays} Days</Text>
                  </View>
                </View>

                <View style={styles.guaranteeItem}>
                  <View style={styles.guaranteeIconCircle}>
                    <Clock size={20} color={theme.primary} />
                  </View>
                  <View>
                    <Text style={styles.guaranteeTitle}>Response</Text>
                    <Text style={styles.guaranteeSub}>{service.responseTimeMins} Mins</Text>
                  </View>
                </View>
              </View>
            </LinearGradient>

            {/* What's Included Checklist */}
            <View style={styles.includedSection}>
              <Text style={styles.sectionHeading}>What's Included</Text>
              {service.whatsIncluded.map((item, index) => {
                const anim = listItemsAnims[index % listItemsAnims.length];
                return (
                  <Animated.View 
                    key={index} 
                    style={[styles.checkRow, {
                      opacity: anim,
                      transform: [{
                        translateX: anim.interpolate({
                          inputRange: [0, 1],
                          outputRange: [-20, 0]
                        })
                      }]
                    }]}
                  >
                    <CheckCircle2 size={20} color={theme.success} />
                    <Text style={styles.checkText}>{item}</Text>
                  </Animated.View>
                );
              })}
            </View>
          </View>
        </Animated.View>
      </Animated.ScrollView>

      {/* Floating Bottom CTA */}
      <Animated.View 
        style={[
          styles.bottomBar, 
          { paddingBottom: Math.max(insets.bottom, 20), transform: [{ translateY: ctaSlideAnim }] }
        ]}
      >
        <LinearGradient
          colors={[
            theme.isDark ? 'rgba(15,23,42,0)' : 'rgba(255,255,255,0)', 
            theme.isDark ? 'rgba(15,23,42,0.9)' : 'rgba(255,255,255,0.9)', 
            theme.background
          ]}
          style={StyleSheet.absoluteFillObject}
        />
        <PressableScale
          style={styles.bookButton}
          onPress={() =>
            navigation.navigate('Booking', {
              serviceId: service.id,
              serviceTitle: service.title,
              price: service.startingPrice,
            })
          }
        >
          <Text style={styles.bookButtonText}>Book Service Now</Text>
          <Text style={styles.bookButtonPrice}>• ₹{service.startingPrice}</Text>
        </PressableScale>
      </Animated.View>
    </View>
  );
};

const createStyles = (theme: ThemeColors) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.background,
  },
  headerContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 10,
    height: 90,
    justifyContent: 'flex-end',
    paddingBottom: 12,
    alignItems: 'center',
    ...SHADOWS.small,
    shadowOpacity: theme.isDark ? 0 : 0.1,
    elevation: theme.isDark ? 0 : 4,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: theme.textPrimary,
  },
  floatingControls: {
    position: 'absolute',
    left: 20,
    right: 20,
    zIndex: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  circleBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: theme.isDark ? 'rgba(30,41,59,0.95)' : 'rgba(255,255,255,0.95)',
    justifyContent: 'center',
    alignItems: 'center',
    ...SHADOWS.medium,
    shadowOpacity: theme.isDark ? 0 : 0.1,
    elevation: theme.isDark ? 0 : 4,
  },
  scrollContent: {
    paddingBottom: 140, // Space for floating CTA
  },
  heroWrapper: {
    height: 320,
    width: width,
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
    overflow: 'hidden',
    ...SHADOWS.medium,
    shadowOpacity: theme.isDark ? 0 : 0.1,
    elevation: theme.isDark ? 0 : 4,
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  heroGradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '60%',
    justifyContent: 'flex-end',
    padding: 24,
    paddingBottom: 32,
  },
  heroTitleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginBottom: 6,
  },
  heroTitle: {
    fontSize: 28,
    fontWeight: '900',
    color: '#FFFFFF',
    flex: 1,
    letterSpacing: -0.5,
  },
  ratingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
    gap: 4,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  ratingText: {
    fontSize: 14,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  reviewCount: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.85)',
    fontWeight: '500',
  },
  contentSection: {
    paddingHorizontal: 20,
    paddingTop: 24,
  },
  serviceDescription: {
    fontSize: 15,
    color: theme.textMuted,
    lineHeight: 24,
    marginBottom: 24,
    fontWeight: '500',
  },
  priceCard: {
    borderRadius: 24,
    padding: 20,
    marginBottom: 32,
    borderWidth: 1,
    borderColor: '#E0E7FF',
    ...SHADOWS.small,
    shadowOpacity: theme.isDark ? 0 : 0.1,
    elevation: theme.isDark ? 0 : 4,
  },
  priceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  priceLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: theme.textMuted,
  },
  priceValue: {
    fontSize: 28,
    fontWeight: '900',
    color: theme.textPrimary,
  },
  divider: {
    height: 1,
    backgroundColor: '#E0E7FF',
    marginVertical: 16,
  },
  guaranteeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  guaranteeItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  guaranteeIconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    ...SHADOWS.small,
    shadowOpacity: theme.isDark ? 0 : 0.1,
    elevation: theme.isDark ? 0 : 4,
    shadowOpacity: 0.05,
  },
  guaranteeTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: theme.textPrimary,
  },
  guaranteeSub: {
    fontSize: 12,
    color: theme.textMuted,
    fontWeight: '500',
  },
  includedSection: {
    marginTop: 8,
  },
  sectionHeading: {
    fontSize: 20,
    fontWeight: '800',
    color: theme.textPrimary,
    marginBottom: 16,
    letterSpacing: -0.5,
  },
  checkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    backgroundColor: theme.card,
    padding: 16,
    borderRadius: 16,
    gap: 12,
    ...SHADOWS.small,
    shadowOpacity: theme.isDark ? 0 : 0.1,
    elevation: theme.isDark ? 0 : 4,
    shadowOpacity: 0.04,
  },
  checkText: {
    fontSize: 15,
    color: theme.textPrimary,
    fontWeight: '600',
    flex: 1,
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 20,
    paddingTop: 40,
    zIndex: 100,
  },
  bookButton: {
    backgroundColor: theme.primary,
    height: 60,
    borderRadius: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    ...SHADOWS.medium,
    shadowOpacity: theme.isDark ? 0 : 0.1,
    elevation: theme.isDark ? 0 : 4,
    shadowColor: theme.primary,
    shadowOpacity: 0.4,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 10 },
  },
  bookButtonText: {
    fontSize: 18,
    fontWeight: '800',
    color: theme.card,
  },
  bookButtonPrice: {
    fontSize: 18,
    fontWeight: '600',
    color: 'rgba(255,255,255,0.85)',
  },
});
