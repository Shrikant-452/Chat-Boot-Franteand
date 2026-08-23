import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  Animated,
  ActivityIndicator,
  StatusBar,
  Pressable,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  Calendar,
  MapPin,
  Wallet,
  Bookmark,
  Share2,
  HelpCircle,
  Settings,
  LogOut,
  ChevronRight,
  Edit3,
} from 'lucide-react-native';
import { fetchUserProfile } from '../services/api';
import { CompositeScreenProps } from '@react-navigation/native';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList, TabParamList } from '../types/navigation';
import { useTheme } from '../theme/ThemeContext';
import { ThemeColors, SHADOWS } from '../theme/colors';

type Props = CompositeScreenProps<
  BottomTabScreenProps<TabParamList, 'ProfileTab'>,
  NativeStackScreenProps<RootStackParamList>
>;

// Reusable iOS-style Pressable Scale Button
const PressableScale = ({ children, onPress, style }: any) => {
  const scaleAnim = useRef(new Animated.Value(1)).current;

  return (
    <Pressable
      onPressIn={() => {
        Animated.spring(scaleAnim, {
          toValue: 0.9,
          useNativeDriver: true,
          speed: 20,
          bounciness: 10,
        }).start();
      }}
      onPressOut={() => {
        Animated.spring(scaleAnim, {
          toValue: 1,
          useNativeDriver: true,
          speed: 20,
          bounciness: 10,
        }).start();
      }}
      onPress={onPress}
    >
      <Animated.View style={[style, { transform: [{ scale: scaleAnim }] }]}>
        {children}
      </Animated.View>
    </Pressable>
  );
};

export const ProfileScreen: React.FC<Props> = ({ navigation }) => {
  const { theme } = useTheme();
  const styles = React.useMemo(() => createStyles(theme), [theme]);

  const insets = useSafeAreaInsets();
  const [profile, setProfile] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(20)).current;
  const avatarScaleAnim = useRef(new Animated.Value(0.1)).current;
  
  // Create 10 animated values to support up to 10 menu groups
  const groupAnims = useRef([...Array(10)].map(() => new Animated.Value(0))).current;

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const data = await fetchUserProfile();
        setProfile(data);
        
        const groupAnimations = groupAnims.map((anim, index) => 
          Animated.timing(anim, {
            toValue: 1,
            duration: 400,
            useNativeDriver: true,
            delay: 150 + (index * 100), // Stagger delay
          })
        );

        Animated.parallel([
          Animated.timing(fadeAnim, {
            toValue: 1,
            duration: 500,
            useNativeDriver: true,
          }),
          Animated.timing(slideAnim, {
            toValue: 0,
            duration: 500,
            useNativeDriver: true,
          }),
          Animated.spring(avatarScaleAnim, {
            toValue: 1,
            friction: 5,
            tension: 40,
            useNativeDriver: true,
            delay: 50,
          }),
          ...groupAnimations
        ]).start();
      } catch (e) {
        console.error('Failed to fetch profile', e);
      } finally {
        setIsLoading(false);
      }
    };
    loadProfile();
  }, []);

  const menuGroups = profile ? [
    {
      title: 'My Account',
      items: [
        { id: 'bookings', label: 'My Bookings', icon: Calendar, color: '#4F46E5' },
        { id: 'addresses', label: 'Manage Addresses', icon: MapPin, color: '#0EA5E9' },
        { id: 'wallet', label: 'Servicify Wallet', icon: Wallet, value: `₹${profile.walletBalance}`, color: '#10B981' },
      ]
    },
    {
      title: 'Favorites & Offers',
      items: [
        { id: 'saved', label: 'Saved Providers', icon: Bookmark, color: '#F59E0B' },
        { id: 'refer', label: 'Refer & Earn', icon: Share2, color: '#EC4899' },
      ]
    },
    {
      title: 'More',
      items: [
        { id: 'help', label: 'Help & Support', icon: HelpCircle, color: theme.textSecondary },
        { id: 'settings', label: 'Settings', icon: Settings, color: theme.textSecondary },
      ]
    },
    {
      title: '',
      items: [
        { id: 'logout', label: 'Logout', icon: LogOut, isDanger: true, color: theme.error },
      ]
    }
  ] : [];

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>

      {isLoading || !profile ? (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <ActivityIndicator size="large" color={theme.primary} />
          <Text style={{ marginTop: 12, color: theme.textSecondary, fontWeight: '600' }}>Loading profile...</Text>
        </View>
      ) : (
      <Animated.View style={{ flex: 1, opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* Profile Header */}
          <View style={styles.profileHeader}>
            <Animated.View style={[styles.avatarContainer, { transform: [{ scale: avatarScaleAnim }] }]}>
              <Image source={{ uri: profile.avatar }} style={styles.avatar} />
              <PressableScale style={styles.editAvatarButton}>
                <Edit3 size={14} color={'#FFFFFF'} />
              </PressableScale>
            </Animated.View>
            <View style={styles.profileInfo}>
              <Text style={styles.name}>{profile.name}</Text>
              <Text style={styles.phone}>{profile.phone}</Text>
              <View style={styles.badge}>
                <Text style={styles.badgeText}>Premium Member</Text>
              </View>
            </View>
          </View>

          {/* Menu Groups */}
          {menuGroups.map((group, groupIndex) => (
            <Animated.View 
              key={groupIndex} 
              style={[
                styles.groupContainer,
                {
                  opacity: groupAnims[groupIndex],
                  transform: [{
                    translateY: groupAnims[groupIndex].interpolate({
                      inputRange: [0, 1],
                      outputRange: [20, 0],
                    })
                  }]
                }
              ]}
            >
              {group.title ? (
                <Text style={styles.groupTitle}>{group.title}</Text>
              ) : null}
              
              <View style={styles.menuCard}>
                {group.items.map((item, index) => {
                  const IconComponent = item.icon;
                  const isLast = index === group.items.length - 1;
                  
                  return (
                    <Pressable
                      key={item.id}
                      style={({ pressed }) => [
                        styles.menuRow,
                        !isLast && styles.menuRowBorder,
                        { backgroundColor: pressed ? theme.border : theme.card }
                      ]}
                      onPress={() => {
                        if (item.id === 'logout') {
                          navigation.reset({
                            index: 0,
                            routes: [{ name: 'Login' }],
                          });
                        }
                      }}
                    >
                      <View style={styles.menuLeft}>
                        <View style={[styles.iconBox, { backgroundColor: item.color + '15' }]}>
                          <IconComponent size={20} color={item.color} />
                        </View>
                        <Text style={[styles.menuLabel, item.isDanger && styles.dangerMenuLabel]}>
                          {item.label}
                        </Text>
                      </View>

                      <View style={styles.menuRight}>
                        {item.value && (
                          <Text style={styles.menuValue}>{item.value}</Text>
                        )}
                        <ChevronRight size={20} color={theme.border} />
                      </View>
                    </Pressable>
                  );
                })}
              </View>
            </Animated.View>
          ))}
          <View style={styles.bottomPadding} />
        </ScrollView>
      </Animated.View>
      )}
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
    paddingTop: 24,
    paddingBottom: 40,
  },
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 32,
    paddingHorizontal: 4,
  },
  avatarContainer: {
    position: 'relative',
  },
  avatar: {
    width: 84,
    height: 84,
    borderRadius: 42,
    borderWidth: 3,
    borderColor: theme.card,
    ...SHADOWS.medium,
    shadowOpacity: theme.isDark ? 0 : 0.1,
    elevation: theme.isDark ? 0 : 4,
  },
  editAvatarButton: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: theme.primary,
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: theme.card,
    ...SHADOWS.small,
    shadowOpacity: theme.isDark ? 0 : 0.1,
    elevation: theme.isDark ? 0 : 4,
  },
  profileInfo: {
    marginLeft: 20,
    flex: 1,
  },
  name: {
    fontSize: 24,
    fontWeight: '800',
    color: theme.textPrimary,
    letterSpacing: -0.5,
  },
  phone: {
    fontSize: 15,
    color: theme.textSecondary,
    marginTop: 4,
    fontWeight: '500',
  },
  badge: {
    marginTop: 8,
    backgroundColor: theme.primaryBg,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    alignSelf: 'flex-start',
  },
  badgeText: {
    fontSize: 12,
    color: theme.primary,
    fontWeight: '700',
  },
  groupContainer: {
    marginBottom: 24,
  },
  groupTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: theme.textSecondary,
    marginBottom: 10,
    marginLeft: 12,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  menuCard: {
    backgroundColor: theme.card,
    borderRadius: 20,
    ...SHADOWS.small,
    shadowOpacity: theme.isDark ? 0 : 0.1,
    elevation: theme.isDark ? 0 : 4,
    overflow: 'hidden',
  },
  menuRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    paddingHorizontal: 16,
  },
  menuRowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9', 
  },
  menuLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: theme.textPrimary,
    letterSpacing: -0.2,
  },
  dangerMenuLabel: {
    color: theme.error,
  },
  menuRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  menuValue: {
    fontSize: 15,
    fontWeight: '700',
    color: theme.primary,
  },
  bottomPadding: {
    height: 40,
  }
});
