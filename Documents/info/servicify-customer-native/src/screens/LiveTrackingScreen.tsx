import React, { useEffect, useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Animated,
  PanResponder,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { LinearGradient } from 'expo-linear-gradient';
import { Phone, MessageSquare, ChevronRight, CheckCircle2 } from 'lucide-react-native';
import { Header } from '../components/Header';
import { RootStackParamList } from '../types/navigation';
import { useTheme } from '../theme/ThemeContext';
import { ThemeColors, SHADOWS } from '../theme/colors';
import {
  initSocket,
  joinBookingRoom,
  subscribeToLocationUpdates,
  subscribeToStatusUpdates,
  disconnectSocket,
} from '../sockets/socketManager';

type Props = NativeStackScreenProps<RootStackParamList, 'LiveTracking'>;


// Reusable Swipe Button for Completing Service
const SwipeToComplete = ({ onConfirm }: { onConfirm: () => void }) => {
  const { theme } = useTheme();
  const styles = React.useMemo(() => createStyles(theme), [theme]);
  const buttonWidthRef = useRef(0);
  const pan = useRef(new Animated.ValueXY()).current;
  const THUMB_SIZE = 52;
  const PADDING = 4;
  
  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: (e, gesture) => Math.abs(gesture.dx) > Math.abs(gesture.dy),
      onMoveShouldSetPanResponderCapture: () => true,
      onPanResponderMove: (e, gesture) => {
        const maxWidth = buttonWidthRef.current - THUMB_SIZE - (PADDING * 2);
        if (gesture.dx > 0 && gesture.dx < maxWidth) {
          pan.setValue({ x: gesture.dx, y: 0 });
        } else if (gesture.dx >= maxWidth) {
          pan.setValue({ x: maxWidth, y: 0 });
        }
      },
      onPanResponderRelease: (e, gesture) => {
        const maxWidth = buttonWidthRef.current - THUMB_SIZE - (PADDING * 2);
        if (gesture.dx > buttonWidthRef.current * 0.65) {
          Animated.spring(pan, {
            toValue: { x: maxWidth, y: 0 },
            useNativeDriver: false,
          }).start(() => {
            onConfirm();
            setTimeout(() => { pan.setValue({ x: 0, y: 0 }); }, 500);
          });
        } else {
          Animated.spring(pan, {
            toValue: { x: 0, y: 0 },
            useNativeDriver: false,
          }).start();
        }
      },
    })
  ).current;

  const textOpacity = pan.x.interpolate({
    inputRange: [0, 100],
    outputRange: [1, 0],
    extrapolate: 'clamp',
  });

  return (
    <View 
      style={styles.swipeContainer} 
      onLayout={(e) => { buttonWidthRef.current = e.nativeEvent.layout.width; }}
    >
      <Animated.Text style={[styles.swipeText, { opacity: textOpacity }]}>Complete Service</Animated.Text>
      <Animated.View style={[styles.swipeChevrons, { opacity: textOpacity }]}>
         <ChevronRight size={18} color={theme.textMuted} opacity={0.3} />
         <ChevronRight size={18} color={theme.textMuted} opacity={0.6} style={{ marginLeft: -8 }} />
         <ChevronRight size={18} color={theme.primary} style={{ marginLeft: -8 }} />
      </Animated.View>
      <Animated.View 
        style={[styles.swipeThumb, { transform: [{ translateX: pan.x }] }]} 
        {...panResponder.panHandlers}
      >
        <CheckCircle2 size={22} color="#FFFFFF" />
      </Animated.View>
    </View>
  );
};

export const LiveTrackingScreen: React.FC<Props> = ({ navigation, route }) => {
  const { theme } = useTheme();
  const styles = React.useMemo(() => createStyles(theme), [theme]);

  const insets = useSafeAreaInsets();
  const bookingId = route.params?.bookingId || 'ORD-123456789';
  const providerName = route.params?.providerName || 'Michael Johnson';

  const [etaMins, setEtaMins] = useState(12);
  const [jobStatus, setJobStatus] = useState('In Transit');

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 400,
        useNativeDriver: true,
      }),
      Animated.spring(slideAnim, {
        toValue: 0,
        tension: 60,
        friction: 8,
        useNativeDriver: true,
      }),
    ]).start();

    // Setup Socket.io real-time connection
    let isSubscribed = true;
    initSocket().then(() => {
      if (!isSubscribed) return;
      joinBookingRoom(bookingId);
      subscribeToLocationUpdates((data) => {
        if (data.etaMins !== undefined) setEtaMins(data.etaMins);
      });
      subscribeToStatusUpdates((data) => {
        if (data.status === 'completed') {
          handleCompleteService();
        } else if (data.status) {
          setJobStatus(data.status);
        }
      });
    });

    return () => {
      isSubscribed = false;
      disconnectSocket();
    };
  }, [bookingId, navigation]);

  const handleCompleteService = () => {
    navigation.navigate('ServiceComplete', {
      bookingId,
      providerName,
      totalAmount: 629,
    });
  };

  return (
    <View style={styles.container}>
      <View style={{ paddingTop: insets.top }}>
        <Header
          showBack
          title="Tracking Service"
          onBackPress={() => navigation.goBack()}
        />
      </View>

      <Animated.ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}
      >
        <View style={styles.mainCard}>
          {/* Map Image Area */}
          <View style={styles.mapContainer}>
            <Image 
              source={{ uri: 'https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=800' }} 
              style={styles.mapImage} 
            />
            <View style={styles.mapOverlay} />
            <View style={styles.transitBadge}>
              <View style={styles.pulseDot} />
              <Text style={styles.transitText}>{jobStatus}</Text>
            </View>
          </View>

          {/* Order ID */}
          <View style={styles.orderIdSection}>
            <Text style={styles.orderIdLabel}>Booking ID</Text>
            <Text style={styles.orderIdValue}>{bookingId}</Text>
          </View>

          <View style={styles.divider} />

          {/* Details Grid */}
          <View style={styles.detailsGrid}>
            <View style={styles.detailCol}>
              <Text style={styles.detailLabel}>Service</Text>
              <Text style={styles.detailValue}>AC Repair Pro</Text>
              <Text style={styles.detailSub}>Premium Maintenance</Text>
            </View>
            <View style={styles.detailCol}>
              <Text style={styles.detailLabel}>Location</Text>
              <Text style={styles.detailValue}>Home</Text>
              <Text style={styles.detailSub}>123 Sapphire Ave,{'\n'}San Francisco, CA</Text>
            </View>
          </View>

          <View style={[styles.detailsGrid, { marginTop: 24 }]}>
            <View style={styles.detailCol}>
              <Text style={styles.detailLabel}>Date</Text>
              <Text style={styles.detailValue}>Today</Text>
            </View>
            <View style={styles.detailCol}>
              <Text style={styles.detailLabel}>Estimated ETA</Text>
              <Text style={styles.detailValue}>{etaMins} Mins</Text>
            </View>
          </View>

          <View style={styles.divider} />

          {/* Provider Profile Row */}
          <View style={styles.providerRow}>
            <Image
              source={{ uri: 'https://images.unsplash.com/photo-1540569014015-19a7be504e3a?auto=format&fit=crop&q=80&w=200' }}
              style={styles.providerAvatar}
            />
            <View style={styles.providerInfo}>
              <Text style={styles.providerRole}>Service Partner</Text>
              <Text style={styles.providerName}>{providerName}</Text>
            </View>
            
            <View style={styles.actionButtons}>
              <TouchableOpacity style={styles.actionCircle} activeOpacity={0.8}>
                <MessageSquare size={16} color={theme.primary} />
              </TouchableOpacity>
              <TouchableOpacity style={styles.actionCircle} activeOpacity={0.8}>
                <Phone size={16} color={theme.primary} />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Animated.ScrollView>

      {/* Floating Bottom CTA */}
      <View style={[styles.bottomBar, { paddingBottom: Math.max(insets.bottom, 20) }]}>
        <LinearGradient
          colors={[
            theme.isDark ? 'rgba(15,23,42,0)' : 'rgba(255,255,255,0)', 
            theme.isDark ? 'rgba(15,23,42,0.9)' : 'rgba(255,255,255,0.9)', 
            theme.background
          ]}
          style={StyleSheet.absoluteFillObject}
        />
        <SwipeToComplete onConfirm={handleCompleteService} />
      </View>
    </View>
  );
};

const createStyles = (theme: ThemeColors) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.background,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 120, // Space for bottom CTA
  },
  mainCard: {
    backgroundColor: theme.card,
    borderRadius: 24,
    padding: 16,
    borderWidth: 1,
    borderColor: theme.border,
    ...SHADOWS.medium,
    shadowColor: theme.primary,
    shadowOpacity: theme.isDark ? 0 : 0.08,
    elevation: theme.isDark ? 0 : 4,
  },
  mapContainer: {
    height: 250,
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 20,
  },
  mapImage: {
    width: '100%',
    height: '100%',
  },
  mapOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(79, 70, 229, 0.1)', // Subtle indigo tint
  },
  transitBadge: {
    position: 'absolute',
    top: 16,
    right: 16,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.accent,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    gap: 6,
    ...SHADOWS.small,
    shadowOpacity: theme.isDark ? 0 : 0.1,
    elevation: theme.isDark ? 0 : 4,
  },
  pulseDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: theme.card,
  },
  transitText: {
    fontSize: 12,
    fontWeight: '700',
    color: theme.card,
  },
  orderIdSection: {
    alignItems: 'center',
    marginBottom: 20,
  },
  orderIdLabel: {
    fontSize: 13,
    color: theme.textMuted,
    fontWeight: '500',
    marginBottom: 4,
  },
  orderIdValue: {
    fontSize: 22,
    fontWeight: '900',
    color: theme.textPrimary,
    letterSpacing: 0.5,
  },
  divider: {
    height: 1,
    backgroundColor: '#F3F4F6',
    marginVertical: 16,
  },
  detailsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  detailCol: {
    flex: 1,
  },
  detailLabel: {
    fontSize: 12,
    color: theme.textMuted,
    fontWeight: '600',
    marginBottom: 6,
  },
  detailValue: {
    fontSize: 15,
    fontWeight: '700',
    color: theme.textPrimary,
    marginBottom: 4,
  },
  detailSub: {
    fontSize: 13,
    color: theme.textMuted,
    lineHeight: 18,
  },
  providerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  providerAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
  },
  providerInfo: {
    flex: 1,
    marginLeft: 12,
  },
  providerRole: {
    fontSize: 12,
    color: theme.textMuted,
    fontWeight: '500',
  },
  providerName: {
    fontSize: 15,
    fontWeight: '700',
    color: theme.textPrimary,
    marginTop: 2,
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 10,
  },
  actionCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#EEF2FF', // Light indigo
    justifyContent: 'center',
    alignItems: 'center',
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
  swipeContainer: {
    height: 60,
    backgroundColor: theme.card,
    borderWidth: 1,
    borderColor: theme.border,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 4,
    ...SHADOWS.medium,
    shadowOpacity: theme.isDark ? 0 : 0.1,
    elevation: theme.isDark ? 0 : 4,
    shadowColor: theme.primary,
    shadowOpacity: 0.15,
    shadowRadius: 15,
    shadowOffset: { width: 0, height: 8 },
  },
  swipeText: {
    position: 'absolute',
    fontSize: 16,
    fontWeight: '800',
    color: theme.textPrimary,
    zIndex: 1,
  },
  swipeChevrons: {
    position: 'absolute',
    right: 20,
    flexDirection: 'row',
    alignItems: 'center',
    zIndex: 1,
  },
  swipeThumb: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: theme.primary,
    position: 'absolute',
    left: 4,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 2,
    ...SHADOWS.small,
    shadowOpacity: theme.isDark ? 0 : 0.1,
    elevation: theme.isDark ? 0 : 4,
  },
});
