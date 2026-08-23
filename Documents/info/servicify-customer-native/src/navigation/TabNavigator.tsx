import React, { useRef, useEffect } from 'react';
import { View, Text, StyleSheet, StatusBar, Pressable, Animated, Dimensions } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Home as HomeIcon, Calendar, Wallet, User } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { HomeScreen } from '../screens/HomeScreen';
import { ProfileScreen } from '../screens/ProfileScreen';
import { BookingsListScreen } from '../screens/BookingsListScreen';
import { WalletScreen } from '../screens/WalletScreen';
import { SHADOWS } from '../theme/colors';
import { TabParamList } from '../types/navigation';
import { useTheme } from '../theme/ThemeContext';
import { ThemeColors } from '../theme/colors';

const { width } = Dimensions.get('window');
const Tab = createBottomTabNavigator<TabParamList>();

const CustomTabBar = ({ state, descriptors, navigation }: any) => {
  const insets = useSafeAreaInsets();
  const { theme } = useTheme();
  const styles = React.useMemo(() => createStyles(theme), [theme]);
  
  return (
    <View style={[styles.tabBarContainer, { paddingBottom: insets.bottom > 0 ? insets.bottom : 20 }]}>
      <View style={styles.tabBarInner}>
        {state.routes.map((route: any, index: number) => {
          const { options } = descriptors[route.key];
          const isFocused = state.index === index;
          
          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });
            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name);
            }
          };

          // Scale Animation for pressing
          const scaleAnim = useRef(new Animated.Value(isFocused ? 1 : 0)).current;

          useEffect(() => {
            Animated.spring(scaleAnim, {
              toValue: isFocused ? 1 : 0,
              useNativeDriver: true,
              friction: 6,
              tension: 40,
            }).start();
          }, [isFocused]);

          const IconComponent = 
            route.name === 'HomeTab' ? HomeIcon : 
            route.name === 'BookingsTab' ? Calendar : 
            route.name === 'WalletTab' ? Wallet : User;

          return (
            <Pressable
              key={route.key}
              onPress={onPress}
              style={styles.tabItem}
            >
              {/* Background Pill Animation */}
              <Animated.View style={[
                styles.tabPill,
                { 
                  opacity: scaleAnim,
                  transform: [{ scale: scaleAnim.interpolate({ inputRange: [0, 1], outputRange: [0.8, 1] }) }]
                }
              ]} />
              
              <View style={styles.tabContent}>
                <IconComponent 
                  size={20} 
                  color={isFocused ? theme.primary : theme.textSecondary} 
                />
                {isFocused && (
                  <Text style={styles.tabLabel}>{options.tabBarLabel}</Text>
                )}
              </View>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
};

export const TabNavigator: React.FC = () => {
  return (
    <>
      <Tab.Navigator
        tabBar={(props) => <CustomTabBar {...props} />}
        screenOptions={{
          headerShown: false,
        }}
      >
        <Tab.Screen
          name="HomeTab"
          component={HomeScreen}
          options={{ tabBarLabel: 'Home' }}
        />
        <Tab.Screen
          name="BookingsTab"
          component={BookingsListScreen}
          options={{ tabBarLabel: 'Bookings' }}
        />
        <Tab.Screen
          name="WalletTab"
          component={WalletScreen}
          options={{ tabBarLabel: 'Wallet' }}
        />
        <Tab.Screen
          name="ProfileTab"
          component={ProfileScreen}
          options={{ tabBarLabel: 'Profile' }}
        />
      </Tab.Navigator>
    </>
  );
};

const createStyles = (theme: ThemeColors) => StyleSheet.create({
  tabBarContainer: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  tabBarInner: {
    flexDirection: 'row',
    backgroundColor: theme.card,
    width: width - 40,
    height: 64,
    borderRadius: 32,
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingHorizontal: 8,
    borderWidth: theme.isDark ? 1 : 0,
    borderColor: theme.border,
    ...SHADOWS.medium,
    shadowOpacity: theme.isDark ? 0 : 0.1,
    elevation: theme.isDark ? 0 : 4,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 10 },
  },
  tabItem: {
    flex: 1,
    height: 48,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  tabPill: {
    position: 'absolute',
    width: '90%',
    height: '100%',
    backgroundColor: theme.isDark ? 'rgba(129, 140, 248, 0.15)' : '#EEF2FF',
    borderRadius: 24,
  },
  tabContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    zIndex: 1,
  },
  tabLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: theme.primary,
  },
});
