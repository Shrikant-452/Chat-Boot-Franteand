import React, { useRef, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, Animated, TouchableOpacity, Pressable } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ArrowLeft, BellRing, Sparkles, CheckCircle2, Ticket } from 'lucide-react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';
import { useTheme } from '../theme/ThemeContext';
import { ThemeColors, SHADOWS } from '../theme/colors';

type Props = NativeStackScreenProps<RootStackParamList, 'Notifications'>;


const MOCK_NOTIFICATIONS = [
  {
    id: '1',
    type: 'promo',
    title: '50% Off Deep Cleaning',
    description: 'Use code CLEAN50 today and get massive discounts on all deep cleaning services!',
    time: '2h ago',
    read: false,
  },
  {
    id: '2',
    type: 'success',
    title: 'Booking Confirmed',
    description: 'Your AC repair has been scheduled for tomorrow at 10:00 AM.',
    time: '4h ago',
    read: true,
  },
  {
    id: '3',
    type: 'alert',
    title: 'Provider Assigned',
    description: 'Rahul Sharma has been assigned to your upcoming plumbing request.',
    time: '1 day ago',
    read: true,
  }
];

const PressableScale = ({ children, onPress, style }: any) => {
  const scaleAnim = useRef(new Animated.Value(1)).current;
  return (
    <Pressable
      onPressIn={() => Animated.spring(scaleAnim, { toValue: 0.96, useNativeDriver: true, speed: 20 }).start()}
      onPressOut={() => Animated.spring(scaleAnim, { toValue: 1, useNativeDriver: true, speed: 20 }).start()}
      onPress={onPress}
    >
      <Animated.View style={[style, { transform: [{ scale: scaleAnim }] }]}>
        {children}
      </Animated.View>
    </Pressable>
  );
};

export const NotificationsScreen: React.FC<Props> = ({ navigation }) => {
  const { theme } = useTheme();
  const styles = React.useMemo(() => createStyles(theme), [theme]);

  const insets = useSafeAreaInsets();
  const headerOpacity = useRef(new Animated.Value(0)).current;
  const listAnims = useRef(MOCK_NOTIFICATIONS.map(() => new Animated.Value(30))).current;
  const listOpacities = useRef(MOCK_NOTIFICATIONS.map(() => new Animated.Value(0))).current;

  useEffect(() => {
    Animated.timing(headerOpacity, { toValue: 1, duration: 400, useNativeDriver: true }).start();
    
    const animations = MOCK_NOTIFICATIONS.map((_, i) => {
      return Animated.parallel([
        Animated.timing(listOpacities[i], { toValue: 1, duration: 400, useNativeDriver: true }),
        Animated.spring(listAnims[i], { toValue: 0, tension: 40, friction: 7, useNativeDriver: true }),
      ]);
    });

    Animated.stagger(100, animations).start();
  }, []);

  const getIcon = (type: string) => {
    switch (type) {
      case 'promo': return <Ticket size={24} color={theme.accent} />;
      case 'success': return <CheckCircle2 size={24} color={theme.success} />;
      default: return <BellRing size={24} color={theme.primary} />;
    }
  };

  const getIconBg = (type: string) => {
    switch (type) {
      case 'promo': return '#FFF7ED'; // Light orange
      case 'success': return '#ECFDF5'; // Light green
      default: return '#EEF2FF'; // Light indigo
    }
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <Animated.View style={[styles.header, { opacity: headerOpacity }]}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <ArrowLeft size={24} color={theme.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Notifications</Text>
        <TouchableOpacity style={styles.markReadBtn}>
          <Sparkles size={20} color={theme.primary} />
        </TouchableOpacity>
      </Animated.View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {MOCK_NOTIFICATIONS.map((notif, i) => (
          <Animated.View 
            key={notif.id} 
            style={{ opacity: listOpacities[i], transform: [{ translateY: listAnims[i] }] }}
          >
            <PressableScale style={[styles.notificationCard, !notif.read && styles.unreadCard]}>
              <View style={[styles.iconContainer, { backgroundColor: getIconBg(notif.type) }]}>
                {getIcon(notif.type)}
              </View>
              <View style={styles.textContainer}>
                <Text style={styles.title}>{notif.title}</Text>
                <Text style={styles.description}>{notif.description}</Text>
                <Text style={styles.time}>{notif.time}</Text>
              </View>
              {!notif.read && <View style={styles.unreadDot} />}
            </PressableScale>
          </Animated.View>
        ))}
      </ScrollView>
    </View>
  );
};

const createStyles = (theme: ThemeColors) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: theme.card,
    justifyContent: 'center',
    alignItems: 'center',
    ...SHADOWS.small,
    shadowOpacity: theme.isDark ? 0 : 0.1,
    elevation: theme.isDark ? 0 : 4,
    shadowOpacity: 0.05,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: theme.textPrimary,
  },
  markReadBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#EEF2FF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 40,
    gap: 16,
  },
  notificationCard: {
    flexDirection: 'row',
    backgroundColor: theme.card,
    borderRadius: 24,
    padding: 16,
    ...SHADOWS.small,
    shadowOpacity: theme.isDark ? 0 : 0.1,
    elevation: theme.isDark ? 0 : 4,
    shadowOpacity: 0.04,
  },
  unreadCard: {
    borderWidth: 1,
    borderColor: '#EEF2FF',
    backgroundColor: '#FAFAFF', // Slightly tinted for unread
  },
  iconContainer: {
    width: 52,
    height: 52,
    borderRadius: 26,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  textContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: theme.textPrimary,
    marginBottom: 4,
  },
  description: {
    fontSize: 14,
    color: theme.textMuted,
    lineHeight: 20,
    marginBottom: 6,
  },
  time: {
    fontSize: 12,
    fontWeight: '600',
    color: theme.secondary,
  },
  unreadDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: theme.primary,
    position: 'absolute',
    top: 20,
    right: 16,
  },
});
