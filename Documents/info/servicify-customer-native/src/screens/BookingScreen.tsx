import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  Animated,
  Pressable,
  PanResponder,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { LinearGradient } from 'expo-linear-gradient';
import { MapPin, CheckCircle2, FileText, Receipt, ArrowRight, ChevronRight, Package } from 'lucide-react-native';
import { Header } from '../components/Header';
import { AVAILABLE_DATES, TIME_SLOTS, SAVED_ADDRESSES } from '../mock/mockData';
import { RootStackParamList } from '../types/navigation';
import { useTheme } from '../theme/ThemeContext';
import { ThemeColors, SHADOWS } from '../theme/colors';

type Props = NativeStackScreenProps<RootStackParamList, 'Booking'>;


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

const SwipeToConfirm = ({ onConfirm, price }: { onConfirm: () => void, price: number }) => {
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
      <Animated.Text style={[styles.swipeText, { opacity: textOpacity }]}>Slide to Confirm • ₹{price}</Animated.Text>
      <Animated.View style={[styles.swipeChevrons, { opacity: textOpacity }]}>
         <ChevronRight size={18} color={theme.textMuted} opacity={0.3} />
         <ChevronRight size={18} color={theme.textMuted} opacity={0.6} style={{ marginLeft: -8 }} />
         <ChevronRight size={18} color={theme.primary} style={{ marginLeft: -8 }} />
      </Animated.View>
      <Animated.View 
        style={[styles.swipeThumb, { transform: [{ translateX: pan.x }] }]} 
        {...panResponder.panHandlers}
      >
        <Package size={22} color="#FFFFFF" />
      </Animated.View>
    </View>
  );
};

export const BookingScreen: React.FC<Props> = ({ navigation, route }) => {
  const { theme } = useTheme();
  const styles = React.useMemo(() => createStyles(theme), [theme]);

  const insets = useSafeAreaInsets();
  const servicePrice = route.params?.price || 599;
  const platformFee = 30;
  const totalAmount = servicePrice + platformFee;

  const [selectedDate, setSelectedDate] = useState(AVAILABLE_DATES[1].date);
  const [selectedTimeSlot, setSelectedTimeSlot] = useState('12:00 PM');
  const [selectedAddressId, setSelectedAddressId] = useState(SAVED_ADDRESSES[0].id);
  const [providerNotes, setProviderNotes] = useState('');

  // Animations
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;
  const ctaSlideAnim = useRef(new Animated.Value(100)).current;
  const listItemsAnims = useRef([...Array(5)].map(() => new Animated.Value(0))).current;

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

  const handleConfirmBooking = () => {
    navigation.navigate('LiveTracking', {
      bookingId: '#SRV123456',
      otp: '2468',
      providerName: 'Ramesh Kumar',
      providerRating: 4.8,
      serviceTitle: route.params?.serviceTitle || 'AC Repair & Service',
    });
  };

  return (
    <View style={styles.container}>
      <View style={{ paddingTop: insets.top }}>
        <Header
          showBack
          title="Schedule Booking"
          onBackPress={() => navigation.goBack()}
        />
      </View>

      <Animated.ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}
      >
        {/* Date Selector */}
        <Animated.View style={{ opacity: listItemsAnims[0], transform: [{ translateY: listItemsAnims[0].interpolate({ inputRange: [0, 1], outputRange: [20, 0] }) }] }}>
          <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionHeading}>Select Date</Text>
            <Text style={styles.monthText}>May 2024</Text>
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.datesContainer}
          >
            {AVAILABLE_DATES.map((item) => {
              const isSelected = item.date === selectedDate;
              return (
                <PressableScale
                  key={item.date}
                  style={[styles.dateCard, isSelected && styles.selectedDateCard]}
                  onPress={() => setSelectedDate(item.date)}
                  scaleTo={0.9}
                >
                  <Text style={[styles.dayText, isSelected && styles.selectedDateText]}>
                    {item.day}
                  </Text>
                  <Text style={[styles.dateNumberText, isSelected && styles.selectedDateText]}>
                    {item.date}
                  </Text>
                  {isSelected && <View style={styles.dateDot} />}
                </PressableScale>
              );
            })}
          </ScrollView>
        </Animated.View>

        {/* Time Slot Selector */}
        <Animated.View style={{ opacity: listItemsAnims[1], transform: [{ translateY: listItemsAnims[1].interpolate({ inputRange: [0, 1], outputRange: [20, 0] }) }] }}>
          <Text style={styles.sectionHeading}>Available Slots</Text>
          <View style={styles.timeSlotsContainer}>
            {TIME_SLOTS.map((slot) => {
              const isSelected = slot === selectedTimeSlot;
              return (
                <PressableScale
                  key={slot}
                  style={[styles.timeSlotCard, isSelected && styles.selectedTimeSlotCard]}
                  onPress={() => setSelectedTimeSlot(slot)}
                  scaleTo={0.94}
                >
                  <Text style={[styles.timeSlotText, isSelected && styles.selectedTimeSlotText]}>
                    {slot}
                  </Text>
                </PressableScale>
              );
            })}
          </View>
        </Animated.View>

        {/* Address Selection */}
        <Animated.View style={{ opacity: listItemsAnims[2], transform: [{ translateY: listItemsAnims[2].interpolate({ inputRange: [0, 1], outputRange: [20, 0] }) }] }}>
          <Text style={[styles.sectionHeading, { marginTop: 16 }]}>Service Location</Text>
          {SAVED_ADDRESSES.map((addr) => {
            const isSelected = addr.id === selectedAddressId;
            return (
              <PressableScale
                key={addr.id}
                style={[styles.addressCard, isSelected && styles.selectedAddressCard]}
                onPress={() => setSelectedAddressId(addr.id)}
              >
                <View style={styles.addressHeader}>
                  <View style={styles.addressLabelRow}>
                    <MapPin size={18} color={isSelected ? theme.primary : theme.textMuted} />
                    <Text style={[styles.addressLabel, isSelected && { color: theme.primary }]}>{addr.label}</Text>
                  </View>
                  {isSelected && (
                    <CheckCircle2 size={20} color={theme.primary} />
                  )}
                </View>
                <Text style={styles.addressText}>{addr.fullAddress}</Text>
              </PressableScale>
            );
          })}
        </Animated.View>

        {/* Notes for Provider */}
        <Animated.View style={{ opacity: listItemsAnims[3], transform: [{ translateY: listItemsAnims[3].interpolate({ inputRange: [0, 1], outputRange: [20, 0] }) }] }}>
          <View style={[styles.sectionHeaderRow, { marginTop: 16 }]}>
            <Text style={styles.sectionHeading}>Additional Notes</Text>
            <FileText size={18} color={theme.textMuted} />
          </View>
          <TextInput
            style={styles.notesInput}
            placeholder="e.g. Please call before arriving..."
            placeholderTextColor={theme.textMuted}
            value={providerNotes}
            onChangeText={setProviderNotes}
            multiline
            textAlignVertical="top"
          />
        </Animated.View>

        {/* Price Details */}
        <Animated.View style={{ opacity: listItemsAnims[4], transform: [{ translateY: listItemsAnims[4].interpolate({ inputRange: [0, 1], outputRange: [20, 0] }) }] }}>
          <View style={[styles.sectionHeaderRow, { marginTop: 16 }]}>
            <Text style={styles.sectionHeading}>Payment Summary</Text>
            <Receipt size={18} color={theme.textMuted} />
          </View>
          
          <LinearGradient
            colors={['#EEF2FF', '#FFFFFF']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.priceDetailsCard}
          >
            <View style={styles.priceRow}>
              <Text style={styles.priceRowLabel}>Service Charges</Text>
              <Text style={styles.priceRowValue}>₹{servicePrice}</Text>
            </View>
            <View style={styles.priceRow}>
              <Text style={styles.priceRowLabel}>Platform Fee</Text>
              <Text style={styles.priceRowValue}>₹{platformFee}</Text>
            </View>
            
            <View style={styles.divider} />
            
            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Total Payable</Text>
              <Text style={styles.totalValue}>₹{totalAmount}</Text>
            </View>
          </LinearGradient>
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
        <SwipeToConfirm onConfirm={handleConfirmBooking} price={totalAmount} />
      </Animated.View>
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
    paddingBottom: 120, // Space for floating CTA
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
    marginTop: 8,
  },
  sectionHeading: {
    fontSize: 18,
    fontWeight: '800',
    color: theme.textPrimary,
    letterSpacing: -0.5,
  },
  monthText: {
    fontSize: 14,
    fontWeight: '700',
    color: theme.primary,
  },
  datesContainer: {
    paddingBottom: 24,
  },
  dateCard: {
    width: 68,
    height: 84,
    borderRadius: 20,
    backgroundColor: theme.card,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    borderWidth: 1,
    borderColor: theme.border,
    ...SHADOWS.small,
    shadowOpacity: theme.isDark ? 0 : 0.1,
    elevation: theme.isDark ? 0 : 4,
    shadowOpacity: 0.05,
  },
  selectedDateCard: {
    backgroundColor: theme.primary,
    borderColor: theme.primary,
    shadowColor: theme.primary,
    shadowOpacity: 0.3,
  },
  dayText: {
    fontSize: 13,
    color: theme.textMuted,
    marginBottom: 4,
    fontWeight: '600',
  },
  dateNumberText: {
    fontSize: 22,
    fontWeight: '900',
    color: theme.textPrimary,
  },
  selectedDateText: {
    color: theme.card,
  },
  dateDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: theme.card,
    position: 'absolute',
    bottom: 8,
  },
  timeSlotsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 24,
  },
  timeSlotCard: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 16,
    backgroundColor: theme.card,
    borderWidth: 1,
    borderColor: theme.border,
    ...SHADOWS.small,
    shadowOpacity: theme.isDark ? 0 : 0.1,
    elevation: theme.isDark ? 0 : 4,
    shadowOpacity: 0.03,
  },
  selectedTimeSlotCard: {
    backgroundColor: '#EEF2FF',
    borderColor: theme.primary,
  },
  timeSlotText: {
    fontSize: 14,
    fontWeight: '700',
    color: theme.textMuted,
  },
  selectedTimeSlotText: {
    color: theme.primary,
  },
  addressCard: {
    backgroundColor: theme.card,
    padding: 18,
    borderRadius: 20,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: theme.border,
    ...SHADOWS.small,
    shadowOpacity: theme.isDark ? 0 : 0.1,
    elevation: theme.isDark ? 0 : 4,
    shadowOpacity: 0.03,
  },
  selectedAddressCard: {
    borderColor: theme.primary,
    backgroundColor: '#EEF2FF',
  },
  addressHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  addressLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  addressLabel: {
    fontSize: 15,
    fontWeight: '800',
    color: theme.textPrimary,
  },
  addressText: {
    fontSize: 14,
    color: theme.textMuted,
    lineHeight: 20,
    fontWeight: '500',
  },
  notesInput: {
    backgroundColor: theme.card,
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 16,
    fontSize: 15,
    color: theme.textPrimary,
    borderWidth: 1,
    borderColor: theme.border,
    height: 100,
    marginBottom: 24,
    ...SHADOWS.small,
    shadowOpacity: theme.isDark ? 0 : 0.1,
    elevation: theme.isDark ? 0 : 4,
    shadowOpacity: 0.03,
  },
  priceDetailsCard: {
    borderRadius: 24,
    padding: 20,
    marginBottom: 32,
    borderWidth: 1,
    borderColor: '#E0E7FF',
    ...SHADOWS.small,
    shadowOpacity: theme.isDark ? 0 : 0.1,
    elevation: theme.isDark ? 0 : 4,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginVertical: 6,
  },
  priceRowLabel: {
    fontSize: 14,
    color: theme.textMuted,
    fontWeight: '500',
  },
  priceRowValue: {
    fontSize: 15,
    fontWeight: '700',
    color: theme.textPrimary,
  },
  divider: {
    height: 1,
    backgroundColor: '#E0E7FF',
    marginVertical: 16,
  },
  totalRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: '800',
    color: theme.textPrimary,
  },
  totalValue: {
    fontSize: 24,
    fontWeight: '900',
    color: theme.primary,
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
    backgroundColor: theme.card, // Light pill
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
    backgroundColor: theme.primary, // Indigo circle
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
