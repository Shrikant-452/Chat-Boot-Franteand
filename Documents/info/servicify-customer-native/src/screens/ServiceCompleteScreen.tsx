import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Animated,
  Pressable,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { LinearGradient } from 'expo-linear-gradient';
import { CheckCircle2, FileText, Sparkles } from 'lucide-react-native';
import { RatingStars } from '../components/RatingStars';
import { RootStackParamList } from '../types/navigation';
import { useTheme } from '../theme/ThemeContext';
import { ThemeColors, SHADOWS } from '../theme/colors';

type Props = NativeStackScreenProps<RootStackParamList, 'ServiceComplete'>;


// Reusable Spring Button
const PressableScale = ({ children, onPress, style, scaleTo = 0.95 }: any) => {
  const scaleAnim = useRef(new Animated.Value(1)).current;
  return (
    <Pressable
      onPressIn={() => Animated.spring(scaleAnim, { toValue: scaleTo, useNativeDriver: true, speed: 40, bounciness: 4 }).start()}
      onPressOut={() => Animated.spring(scaleAnim, { toValue: 1, useNativeDriver: true, speed: 40, bounciness: 4 }).start()}
      onPress={onPress}
    >
      <Animated.View style={[style, { transform: [{ scale: scaleAnim }] }]}>
        {children}
      </Animated.View>
    </Pressable>
  );
};

export const ServiceCompleteScreen: React.FC<Props> = ({ navigation }) => {
  const { theme } = useTheme();
  const styles = React.useMemo(() => createStyles(theme), [theme]);

  const insets = useSafeAreaInsets();
  const [rating, setRating] = useState(0);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [selectedTip, setSelectedTip] = useState<number | null>(50);

  const tipsOptions = [50, 100, 200];

  // Animations
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(40)).current;
  const successScaleAnim = useRef(new Animated.Value(0.5)).current;
  const listItemsAnims = useRef([...Array(3)].map(() => new Animated.Value(0))).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 400, useNativeDriver: true }),
      Animated.spring(slideAnim, { toValue: 0, tension: 50, friction: 8, useNativeDriver: true }),
      Animated.spring(successScaleAnim, { toValue: 1, tension: 50, friction: 5, useNativeDriver: true, delay: 100 }),
      Animated.stagger(100, listItemsAnims.map(anim => 
        Animated.spring(anim, { toValue: 1, tension: 60, friction: 7, useNativeDriver: true })
      ))
    ]).start();
  }, []);

  const handleRatingChange = (newRating: number) => {
    setRating(newRating);
    setSelectedTags([]);
  };

  const toggleTag = (tag: string) => {
    if (selectedTags.includes(tag)) {
      setSelectedTags(selectedTags.filter((t) => t !== tag));
    } else {
      setSelectedTags([...selectedTags, tag]);
    }
  };

  const positiveTags = ['Polite Behavior', 'Excellent Service', 'Clean & Tidy', 'On Time', 'Great Value'];
  const negativeTags = ['Late Arrival', 'Unprofessional', 'Poor Quality', 'Messy Work', 'Overcharged'];
  const currentTags = rating >= 4 ? positiveTags : negativeTags;

  const handleSubmitReview = () => {
    navigation.navigate('MainTabs');
  };

  return (
    <View style={styles.container}>
      {/* Top Banner Gradient Background */}
      <LinearGradient
        colors={[theme.primary, theme.secondary]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[styles.headerGradient, { paddingTop: insets.top + 40 }]}
      >
        <Animated.View style={{ transform: [{ scale: successScaleAnim }], alignItems: 'center' }}>
          <View style={styles.iconRing}>
            <CheckCircle2 size={60} color={theme.card} />
          </View>
          <Text style={styles.successTitle}>Service Complete!</Text>
          <Text style={styles.successSub}>Thank you for choosing Servicify</Text>
        </Animated.View>
      </LinearGradient>

      <Animated.ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.scrollContent}
        style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}
      >
        {/* Rating Card */}
        <Animated.View 
          style={[styles.card, { opacity: listItemsAnims[0], transform: [{ translateY: listItemsAnims[0].interpolate({ inputRange: [0,1], outputRange: [20,0] }) }] }]}
        >
          <Text style={styles.promptText}>How was your experience?</Text>
          <RatingStars rating={rating} onRatingChange={handleRatingChange} size={42} />

          {rating > 0 && (
            <Animated.View style={styles.feedbackSection}>
              <View style={styles.divider} />
              <Text style={styles.feedbackHeading}>
                {rating >= 4 ? 'What did you like the most?' : 'What went wrong?'}
              </Text>
              <View style={styles.tagsContainer}>
                {currentTags.map((tag) => {
                  const isSelected = selectedTags.includes(tag);
                  return (
                    <PressableScale
                      key={tag}
                      style={[styles.tagPill, isSelected && styles.selectedTagPill]}
                      onPress={() => toggleTag(tag)}
                    >
                      <Text style={[styles.tagText, isSelected && styles.selectedTagText]}>
                        {tag}
                      </Text>
                    </PressableScale>
                  );
                })}
              </View>
            </Animated.View>
          )}
        </Animated.View>

        {/* Tip Card */}
        <Animated.View 
          style={[styles.card, { opacity: listItemsAnims[1], transform: [{ translateY: listItemsAnims[1].interpolate({ inputRange: [0,1], outputRange: [20,0] }) }] }]}
        >
          <View style={styles.tipHeader}>
            <Sparkles size={20} color={theme.accent} />
            <Text style={styles.promptText}>Add a tip for your pro</Text>
          </View>
          <Text style={styles.tipSub}>100% of the tip goes directly to the technician.</Text>
          
          <View style={styles.tipsRow}>
            {tipsOptions.map((tip) => {
              const isSelected = selectedTip === tip;
              return (
                <PressableScale
                  key={tip}
                  style={[styles.tipPill, isSelected && styles.selectedTipPill]}
                  onPress={() => setSelectedTip(tip)}
                >
                  <Text style={[styles.tipText, isSelected && styles.selectedTipText]}>
                    ₹{tip}
                  </Text>
                </PressableScale>
              );
            })}
            <PressableScale
              style={[styles.tipPill, selectedTip === 0 && styles.selectedTipPill]}
              onPress={() => setSelectedTip(0)}
            >
              <Text style={[styles.tipText, selectedTip === 0 && styles.selectedTipText]}>
                Other
              </Text>
            </PressableScale>
          </View>
        </Animated.View>

        {/* Action Buttons */}
        <Animated.View style={{ opacity: listItemsAnims[2], transform: [{ translateY: listItemsAnims[2].interpolate({ inputRange: [0,1], outputRange: [20,0] }) }] }}>
          <PressableScale
            style={styles.submitButton}
            onPress={handleSubmitReview}
          >
            <Text style={styles.submitButtonText}>Submit Feedback</Text>
          </PressableScale>

          <PressableScale
            style={styles.invoiceButton}
            onPress={() => navigation.navigate('MainTabs')}
          >
            <FileText size={18} color={theme.primary} />
            <Text style={styles.invoiceButtonText}>View Final Invoice</Text>
          </PressableScale>
        </Animated.View>
      </Animated.ScrollView>
    </View>
  );
};

const createStyles = (theme: ThemeColors) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.background,
  },
  headerGradient: {
    paddingBottom: 40,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    alignItems: 'center',
    ...SHADOWS.medium,
    shadowOpacity: theme.isDark ? 0 : 0.1,
    elevation: theme.isDark ? 0 : 4,
  },
  iconRing: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.4)',
  },
  successTitle: {
    fontSize: 26,
    fontWeight: '900',
    color: theme.card,
    letterSpacing: -0.5,
  },
  successSub: {
    fontSize: 15,
    color: 'rgba(255,255,255,0.9)',
    marginTop: 4,
    fontWeight: '500',
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 40,
  },
  card: {
    backgroundColor: theme.card,
    borderRadius: 24,
    padding: 24,
    alignItems: 'center',
    marginBottom: 16,
    borderWidth: 1,
    borderColor: theme.border,
    ...SHADOWS.medium,
    shadowOpacity: theme.isDark ? 0 : 0.1,
    elevation: theme.isDark ? 0 : 4,
    shadowColor: theme.primary,
    shadowOpacity: 0.08,
  },
  promptText: {
    fontSize: 18,
    fontWeight: '800',
    color: theme.textPrimary,
    marginBottom: 16,
    letterSpacing: -0.3,
  },
  divider: {
    width: '100%',
    height: 1,
    backgroundColor: '#F3F4F6',
    marginVertical: 20,
  },
  feedbackSection: {
    width: '100%',
    alignItems: 'center',
  },
  feedbackHeading: {
    fontSize: 15,
    fontWeight: '700',
    color: theme.textMuted,
    marginBottom: 16,
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 10,
  },
  tagPill: {
    backgroundColor: '#F3F4F6',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
  },
  selectedTagPill: {
    backgroundColor: '#EEF2FF',
    borderWidth: 1,
    borderColor: theme.primary,
  },
  tagText: {
    fontSize: 14,
    fontWeight: '600',
    color: theme.textMuted,
  },
  selectedTagText: {
    color: theme.primary,
  },
  tipHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  tipSub: {
    fontSize: 13,
    color: theme.textMuted,
    marginBottom: 20,
    textAlign: 'center',
  },
  tipsRow: {
    flexDirection: 'row',
    gap: 12,
    width: '100%',
  },
  tipPill: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 16,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  selectedTipPill: {
    backgroundColor: theme.primary,
    ...SHADOWS.small,
    shadowOpacity: theme.isDark ? 0 : 0.1,
    elevation: theme.isDark ? 0 : 4,
    shadowColor: theme.primary,
    shadowOpacity: 0.3,
  },
  tipText: {
    fontSize: 16,
    fontWeight: '800',
    color: theme.textMuted,
  },
  selectedTipText: {
    color: theme.card,
  },
  submitButton: {
    backgroundColor: theme.primary,
    height: 60,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
    marginBottom: 12,
    ...SHADOWS.medium,
    shadowOpacity: theme.isDark ? 0 : 0.1,
    elevation: theme.isDark ? 0 : 4,
    shadowColor: theme.primary,
    shadowOpacity: 0.3,
    shadowRadius: 15,
    shadowOffset: { width: 0, height: 8 },
  },
  submitButtonText: {
    fontSize: 17,
    fontWeight: '800',
    color: theme.card,
  },
  invoiceButton: {
    height: 50,
    borderRadius: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#EEF2FF',
    gap: 8,
  },
  invoiceButtonText: {
    fontSize: 15,
    fontWeight: '700',
    color: theme.primary,
  },
});
