import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Animated,
  Pressable,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { User, Phone, Mail, MapPin, Calendar, Check, ArrowRight, ArrowLeft, Sparkles } from 'lucide-react-native';
import { RootStackParamList } from '../types/navigation';
import { useTheme } from '../theme/ThemeContext';
import { ThemeColors, SHADOWS } from '../theme/colors';

type Props = NativeStackScreenProps<RootStackParamList, 'Signup'>;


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

export const SignupScreen: React.FC<Props> = ({ navigation }) => {
  const { theme } = useTheme();
  const styles = React.useMemo(() => createStyles(theme), [theme]);

  const insets = useSafeAreaInsets();
  const [name, setName] = useState('Priya Sharma');
  const [mobile, setMobile] = useState('+91 98765 43210');
  const [email, setEmail] = useState('priya.sharma@example.com');
  const [address, setAddress] = useState('12, Green Park, Andheri West, Mumbai - 400058');
  const [gender, setGender] = useState<'Male' | 'Female' | 'Other'>('Female');
  const [dob, setDob] = useState('15/08/1996');

  const [errorMsg, setErrorMsg] = useState('');
  
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.spring(slideAnim, {
        toValue: 0,
        tension: 40,
        friction: 8,
        useNativeDriver: true,
      }),
    ]).start();
  }, [fadeAnim, slideAnim]);

  const handleSendOtp = () => {
    if (!name.trim() || !mobile.trim() || !email.trim()) {
      setErrorMsg('Please fill in Name, Mobile, and Email fields.');
      return;
    }
    setErrorMsg('');

    const demoOtp = '1234';

    navigation.navigate('OtpVerification', {
      name,
      mobile,
      email,
      address,
      gender,
      dob,
      demoOtp,
    });
  };

  return (
    <View style={styles.container}>
      {/* Background Gradient Header */}
      <LinearGradient
        colors={[theme.primary, theme.secondary]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[StyleSheet.absoluteFillObject, { height: '30%' }]}
      />

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1 }}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[styles.scrollContent, { paddingTop: insets.top + 10 }]}
        >
          {/* Header Row */}
          <View style={styles.headerRow}>
            <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
              <ArrowLeft size={24} color={theme.card} />
            </TouchableOpacity>
          </View>

          <Animated.View style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}>
            {/* Header Section */}
            <View style={styles.headerSection}>
              <Text style={styles.brandName}>SERVICIFY</Text>
              <Text style={styles.welcomeSubtitle}>
                Create an account to continue
              </Text>
            </View>

            {/* Form Container */}
            <View style={styles.formContainer}>
              <Text style={styles.welcomeTitle}>Sign Up</Text>

              {errorMsg !== '' && (
                <View style={styles.errorBanner}>
                  <Text style={styles.errorText}>{errorMsg}</Text>
                </View>
              )}

              <View style={styles.inputsSection}>
                {/* Full Name */}
                <Text style={styles.inputLabel}>Full Name *</Text>
                <View style={styles.inputWrapper}>
                  <User size={18} color={theme.textMuted} style={styles.inputIcon} />
                  <TextInput
                    style={styles.input}
                    placeholder="Enter your full name"
                    placeholderTextColor={theme.textMuted}
                    value={name}
                    onChangeText={setName}
                  />
                </View>

                {/* Mobile Number */}
                <Text style={styles.inputLabel}>Mobile Number *</Text>
                <View style={styles.inputWrapper}>
                  <Phone size={18} color={theme.textMuted} style={styles.inputIcon} />
                  <TextInput
                    style={styles.input}
                    placeholder="Enter 10-digit mobile number"
                    placeholderTextColor={theme.textMuted}
                    keyboardType="phone-pad"
                    value={mobile}
                    onChangeText={setMobile}
                  />
                </View>

                {/* Email Address */}
                <Text style={styles.inputLabel}>Email Address *</Text>
                <View style={styles.inputWrapper}>
                  <Mail size={18} color={theme.textMuted} style={styles.inputIcon} />
                  <TextInput
                    style={styles.input}
                    placeholder="Enter email address"
                    placeholderTextColor={theme.textMuted}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    value={email}
                    onChangeText={setEmail}
                  />
                </View>

                {/* Address */}
                <Text style={styles.inputLabel}>Address</Text>
                <View style={styles.inputWrapper}>
                  <MapPin size={18} color={theme.textMuted} style={styles.inputIcon} />
                  <TextInput
                    style={styles.input}
                    placeholder="Enter street, area & pincode"
                    placeholderTextColor={theme.textMuted}
                    value={address}
                    onChangeText={setAddress}
                  />
                </View>

                {/* Gender Selection */}
                <Text style={styles.inputLabel}>Gender</Text>
                <View style={styles.genderRow}>
                  {(['Female', 'Male', 'Other'] as const).map((g) => {
                    const isSelected = gender === g;
                    return (
                      <PressableScale
                        key={g}
                        style={[styles.genderPill, isSelected && styles.selectedGenderPill]}
                        onPress={() => setGender(g)}
                        scaleTo={0.9}
                      >
                        {isSelected && <Check size={14} color={theme.card} style={{ marginRight: 6 }} />}
                        <Text style={[styles.genderText, isSelected && styles.selectedGenderText]}>
                          {g}
                        </Text>
                      </PressableScale>
                    );
                  })}
                </View>

                {/* Date of Birth */}
                <Text style={styles.inputLabel}>Date of Birth (DD/MM/YYYY)</Text>
                <View style={styles.inputWrapper}>
                  <Calendar size={18} color={theme.textMuted} style={styles.inputIcon} />
                  <TextInput
                    style={styles.input}
                    placeholder="DD/MM/YYYY"
                    placeholderTextColor={theme.textMuted}
                    value={dob}
                    onChangeText={setDob}
                  />
                </View>
              </View>

              {/* Submit Button */}
              <PressableScale
                style={styles.submitButton}
                onPress={handleSendOtp}
              >
                <Text style={styles.submitButtonText}>Create Account</Text>
                <ArrowRight size={18} color={theme.card} />
              </PressableScale>
            </View>
          </Animated.View>
        </ScrollView>
      </KeyboardAvoidingView>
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
    paddingBottom: 40,
  },
  headerRow: {
    marginBottom: 20,
  },
  backButton: {
    padding: 8,
    marginLeft: -8,
  },
  headerSection: {
    alignItems: 'center',
    marginBottom: 32,
  },
  brandName: {
    fontSize: 24,
    fontWeight: '900',
    color: theme.card,
    letterSpacing: 2,
    marginBottom: 4,
  },
  welcomeSubtitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.85)',
    textAlign: 'center',
  },
  formContainer: {
    backgroundColor: theme.card,
    borderRadius: 32,
    padding: 24,
    ...SHADOWS.medium,
    shadowColor: theme.primary,
    shadowOpacity: theme.isDark ? 0 : 0.1,
    elevation: theme.isDark ? 0 : 4,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 10 },
  },
  welcomeTitle: {
    fontSize: 24,
    fontWeight: '900',
    color: theme.textPrimary,
    marginBottom: 20,
    textAlign: 'center',
    letterSpacing: -0.5,
  },
  errorBanner: {
    backgroundColor: theme.isDark ? 'rgba(239,68,68,0.1)' : '#FEF2F2',
    padding: 12,
    borderRadius: 12,
    marginBottom: 16,
  },
  errorText: {
    fontSize: 13,
    color: theme.error,
    textAlign: 'center',
    fontWeight: '600',
  },
  inputsSection: {
    marginBottom: 24,
  },
  inputLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: theme.textPrimary,
    marginBottom: 8,
    marginTop: 12,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.isDark ? theme.background : '#F9FAFB',
    borderRadius: 16,
    paddingHorizontal: 16,
    height: 56,
    borderWidth: 1,
    borderColor: theme.border,
  },
  inputIcon: {
    marginRight: 12,
  },
  input: {
    flex: 1,
    fontSize: 15,
    fontWeight: '500',
    color: theme.textPrimary,
  },
  genderRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 4,
    marginBottom: 6,
  },
  genderPill: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 48,
    borderRadius: 12,
    backgroundColor: theme.isDark ? theme.background : '#F9FAFB',
    borderWidth: 1,
    borderColor: theme.border,
  },
  selectedGenderPill: {
    backgroundColor: theme.primary,
    borderColor: theme.primary,
  },
  genderText: {
    fontSize: 14,
    fontWeight: '600',
    color: theme.textPrimary,
  },
  selectedGenderText: {
    color: theme.card,
  },
  submitButton: {
    backgroundColor: theme.primary,
    height: 56,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    ...SHADOWS.medium,
    shadowColor: theme.primary,
    shadowOpacity: theme.isDark ? 0 : 0.3,
    elevation: theme.isDark ? 0 : 4,
  },
  submitButtonText: {
    fontSize: 16,
    fontWeight: '800',
    color: theme.card,
  },
});
