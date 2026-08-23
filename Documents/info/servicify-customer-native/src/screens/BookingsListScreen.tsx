import React, { useEffect, useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  Animated,
  Pressable,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Calendar, Clock, ChevronRight, AlertCircle, Sparkles, CheckCircle2 } from 'lucide-react-native';
import { useTheme } from '../theme/ThemeContext';
import { ThemeColors, SHADOWS } from '../theme/colors';
import { fetchBookingsList } from '../services/api';

interface Booking {
  id: string;
  serviceTitle: string;
  providerName: string;
  date: string;
  time: string;
  status: string;
  price: number;
}


// Reusable Spring Button
const PressableScale = ({ children, onPress, style, scaleTo = 0.96 }: any) => {
  const scaleAnim = useRef(new Animated.Value(1)).current;
  return (
    <Pressable
      onPressIn={() => Animated.spring(scaleAnim, { toValue: scaleTo, useNativeDriver: true, speed: 20, bounciness: 8 }).start()}
      onPressOut={() => Animated.spring(scaleAnim, { toValue: 1, useNativeDriver: true, speed: 20, bounciness: 8 }).start()}
      onPress={onPress}
    >
      <Animated.View style={[style, { transform: [{ scale: scaleAnim }] }]}>
        {children}
      </Animated.View>
    </Pressable>
  );
};

export const BookingsListScreen: React.FC = () => {
  const { theme } = useTheme();
  const styles = React.useMemo(() => createStyles(theme), [theme]);
  const insets = useSafeAreaInsets();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  // Animations
  const headerOpacity = useRef(new Animated.Value(0)).current;
  const listOpacities = useRef([...Array(20)].map(() => new Animated.Value(0))).current;
  const listTranslate = useRef([...Array(20)].map(() => new Animated.Value(30))).current;

  useEffect(() => {
    loadBookings();
  }, []);

  const loadBookings = async () => {
    try {
      setIsLoading(true);
      setError('');
      const data = await fetchBookingsList();
      setBookings(data as Booking[]);
      
      Animated.timing(headerOpacity, { toValue: 1, duration: 400, useNativeDriver: true }).start();

      const animations = (data as Booking[]).map((_, i) => {
        if (i >= 20) return null; // limit animation refs
        return Animated.parallel([
          Animated.timing(listOpacities[i], { toValue: 1, duration: 400, useNativeDriver: true }),
          Animated.spring(listTranslate[i], { toValue: 0, tension: 40, friction: 7, useNativeDriver: true }),
        ]);
      }).filter(Boolean) as Animated.CompositeAnimation[];

      Animated.stagger(100, animations).start();
      
    } catch (err) {
      setError('Failed to load bookings. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const getStatusStyle = (status: string) => {
    if (status === 'Completed') return { bg: '#ECFDF5', text: theme.success, icon: <CheckCircle2 size={12} color={theme.success} /> };
    return { bg: '#FFFBEB', text: theme.warning, icon: <Clock size={12} color={theme.warning} /> };
  };

  const renderContent = () => {
    if (isLoading) {
      return (
        <View style={styles.centerContainer}>
          <ActivityIndicator size="large" color={theme.primary} />
          <Text style={styles.loadingText}>Fetching your schedule...</Text>
        </View>
      );
    }

    if (error) {
      return (
        <View style={styles.centerContainer}>
          <AlertCircle size={48} color={theme.accent} style={{ marginBottom: 16 }} />
          <Text style={styles.errorText}>{error}</Text>
          <PressableScale style={styles.retryButton} onPress={loadBookings}>
            <Text style={styles.retryButtonText}>Retry</Text>
          </PressableScale>
        </View>
      );
    }

    if (bookings.length === 0) {
      return (
        <View style={styles.centerContainer}>
          <View style={styles.emptyIconBg}>
            <Calendar size={40} color={theme.primary} />
          </View>
          <Text style={styles.emptyTitle}>No Bookings Found</Text>
          <Text style={styles.emptySub}>You haven't booked any premium services yet.</Text>
        </View>
      );
    }

    return (
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {bookings.map((booking, index) => {
          const statusStyle = getStatusStyle(booking.status);
          const i = index < 20 ? index : 19;
          
          return (
            <Animated.View 
              key={booking.id}
              style={{ opacity: listOpacities[i], transform: [{ translateY: listTranslate[i] }] }}
            >
              <PressableScale style={styles.bookingCard}>
                <View style={styles.cardTop}>
                  <View style={styles.iconCircle}>
                    <Sparkles size={20} color={theme.primary} />
                  </View>
                  <View style={styles.cardHeaderInfo}>
                    <Text style={styles.bookingId}>ID: {booking.id}</Text>
                    <Text style={styles.serviceTitle}>{booking.serviceTitle}</Text>
                  </View>
                  <View style={[styles.statusBadge, { backgroundColor: statusStyle.bg }]}>
                    {statusStyle.icon}
                    <Text style={[styles.statusText, { color: statusStyle.text }]}>{booking.status}</Text>
                  </View>
                </View>

                <View style={styles.divider} />

                <View style={styles.cardMiddle}>
                  <Text style={styles.providerName}>with {booking.providerName}</Text>
                  <View style={styles.detailsRow}>
                    <View style={styles.detailItem}>
                      <Calendar size={14} color={theme.textMuted} />
                      <Text style={styles.detailText}>{booking.date}</Text>
                    </View>
                    <View style={styles.detailItem}>
                      <Clock size={14} color={theme.textMuted} />
                      <Text style={styles.detailText}>{booking.time}</Text>
                    </View>
                  </View>
                </View>

                <View style={styles.cardBottom}>
                  <View>
                    <Text style={styles.priceLabel}>Total Amount</Text>
                    <Text style={styles.priceText}>₹{booking.price}</Text>
                  </View>
                  <View style={styles.viewDetailsBtn}>
                    <Text style={styles.viewDetailsText}>Details</Text>
                    <ChevronRight size={16} color={theme.primary} />
                  </View>
                </View>
              </PressableScale>
            </Animated.View>
          );
        })}
      </ScrollView>
    );
  };

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.header, { paddingTop: insets.top + 16, opacity: headerOpacity }]}>
        <Text style={styles.headerTitle}>My Bookings</Text>
      </Animated.View>
      {renderContent()}
    </View>
  );
};

const createStyles = (theme: ThemeColors) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.background,
  },
  header: {
    paddingHorizontal: 20,
    paddingBottom: 16,
    backgroundColor: theme.background,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '900',
    color: theme.textPrimary,
    letterSpacing: -0.5,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    paddingBottom: 100, // account for floating tab bar
  },
  loadingText: {
    marginTop: 16,
    fontSize: 14,
    color: theme.textMuted,
    fontWeight: '600',
  },
  errorText: {
    fontSize: 15,
    color: theme.textPrimary,
    textAlign: 'center',
    marginBottom: 20,
    lineHeight: 22,
    fontWeight: '500',
  },
  retryButton: {
    backgroundColor: theme.primary,
    paddingHorizontal: 32,
    paddingVertical: 14,
    borderRadius: 16,
    ...SHADOWS.small,
    shadowOpacity: theme.isDark ? 0 : 0.1,
    elevation: theme.isDark ? 0 : 4,
  },
  retryButtonText: {
    color: theme.card,
    fontWeight: '700',
    fontSize: 15,
  },
  emptyIconBg: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#EEF2FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: theme.textPrimary,
    marginBottom: 8,
  },
  emptySub: {
    fontSize: 14,
    color: theme.textMuted,
    textAlign: 'center',
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 120, // ample space for floating tab bar
    gap: 16,
  },
  bookingCard: {
    backgroundColor: theme.card,
    borderRadius: 24,
    padding: 20,
    ...SHADOWS.small,
    shadowOpacity: theme.isDark ? 0 : 0.1,
    elevation: theme.isDark ? 0 : 4,
    shadowOpacity: 0.04,
  },
  cardTop: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#EEF2FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  cardHeaderInfo: {
    flex: 1,
  },
  bookingId: {
    fontSize: 11,
    fontWeight: '700',
    color: theme.textMuted,
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  serviceTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: theme.textPrimary,
    letterSpacing: -0.3,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
    gap: 4,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '700',
  },
  divider: {
    height: 1,
    backgroundColor: '#F3F4F6',
    marginVertical: 16,
  },
  cardMiddle: {
    marginBottom: 16,
  },
  providerName: {
    fontSize: 14,
    fontWeight: '600',
    color: theme.textPrimary,
    marginBottom: 10,
  },
  detailsRow: {
    flexDirection: 'row',
    gap: 16,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#F9FAFB',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  detailText: {
    fontSize: 13,
    fontWeight: '600',
    color: theme.textMuted,
  },
  cardBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  priceLabel: {
    fontSize: 11,
    color: theme.textMuted,
    fontWeight: '600',
    marginBottom: 2,
  },
  priceText: {
    fontSize: 20,
    fontWeight: '900',
    color: theme.primary,
    letterSpacing: -0.5,
  },
  viewDetailsBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EEF2FF',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 16,
    gap: 4,
  },
  viewDetailsText: {
    fontSize: 13,
    fontWeight: '700',
    color: theme.primary,
  },
});
