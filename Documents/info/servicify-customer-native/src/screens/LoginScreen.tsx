import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  Animated,
  Pressable,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Phone, Mail, Lock, ArrowRight, UserPlus, Sparkles } from 'lucide-react-native';
import { RootStackParamList } from '../types/navigation';
import { useTheme } from '../theme/ThemeContext';
import { ThemeColors, SHADOWS } from '../theme/colors';

type Props = NativeStackScreenProps<RootStackParamList, 'Login'>;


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

export const LoginScreen: React.FC<Props> = ({ navigation }) => {
  const { theme } = useTheme();
  const styles = React.useMemo(() => createStyles(theme), [theme]);

  const insets = useSafeAreaInsets();
  
  const [loginMethod, setLoginMethod] = useState<'mobile' | 'email'>('mobile');
  const [mobile, setMobile] = useState('+91 98765 43210');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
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

  const handleLogin = () => {
    if (loginMethod === 'mobile') {
      if (!mobile.trim()) {
        setErrorMsg('Please enter a valid mobile number.');
        return;
      }
      setErrorMsg('');
      const demoOtp = '1234';
      navigation.navigate('OtpVerification', {
        name: 'Demo User',
        mobile,
        email: '',
        address: '',
        gender: '',
        dob: '',
        demoOtp,
      });
    } else {
      if (!email.trim() || !password.trim()) {
        setErrorMsg('Please enter email and password.');
        return;
      }
      setErrorMsg('');
      navigation.replace('MainTabs');
    }
  };

  return (
    <View style={styles.container}>
      {/* Background Gradient Header */}
      <LinearGradient
        colors={[theme.primary, theme.secondary]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[StyleSheet.absoluteFillObject, { height: '40%' }]}
      />

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1 }}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[styles.scrollContent, { paddingTop: insets.top + 40 }]}
        >
          <Animated.View style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}>
            
            {/* Header Section */}
            <View style={styles.headerSection}>
              <View style={styles.logoBadge}>
                <Sparkles size={32} color={theme.primary} />
              </View>
              <Text style={styles.brandName}>SERVICIFY</Text>
              <Text style={styles.welcomeSubtitle}>
                Premium home services at your fingertips.
              </Text>
            </View>

            {/* Main Form Card */}
            <View style={styles.formContainer}>
              <Text style={styles.welcomeTitle}>Welcome Back</Text>

              {errorMsg !== '' && (
                <View style={styles.errorBanner}>
                  <Text style={styles.errorText}>{errorMsg}</Text>
                </View>
              )}

              {/* Toggle Login Method */}
              <View style={styles.toggleContainer}>
                <Pressable
                  style={[styles.toggleBtn, loginMethod === 'mobile' && styles.activeToggle]}
                  onPress={() => { setLoginMethod('mobile'); setErrorMsg(''); }}
                >
                  <Text style={[styles.toggleText, loginMethod === 'mobile' && styles.activeToggleText]}>
                    Mobile
                  </Text>
                </Pressable>
                <Pressable
                  style={[styles.toggleBtn, loginMethod === 'email' && styles.activeToggle]}
                  onPress={() => { setLoginMethod('email'); setErrorMsg(''); }}
                >
                  <Text style={[styles.toggleText, loginMethod === 'email' && styles.activeToggleText]}>
                    Email
                  </Text>
                </Pressable>
              </View>

              <View style={styles.inputsSection}>
                {loginMethod === 'mobile' ? (
                  <>
                    <Text style={styles.inputLabel}>Mobile Number</Text>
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
                  </>
                ) : (
                  <>
                    <Text style={styles.inputLabel}>Email Address</Text>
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
                    <Text style={styles.inputLabel}>Password</Text>
                    <View style={styles.inputWrapper}>
                      <Lock size={18} color={theme.textMuted} style={styles.inputIcon} />
                      <TextInput
                        style={styles.input}
                        placeholder="Enter your password"
                        placeholderTextColor={theme.textMuted}
                        secureTextEntry
                        value={password}
                        onChangeText={setPassword}
                      />
                    </View>
                  </>
                )}
              </View>

              {/* Submit Button */}
              <PressableScale
                style={styles.submitButton}
                onPress={handleLogin}
              >
                <Text style={styles.submitButtonText}>
                  {loginMethod === 'mobile' ? 'Send OTP' : 'Login'}
                </Text>
                <ArrowRight size={18} color={theme.card} />
              </PressableScale>

              {/* Sign Up Link */}
              <PressableScale
                style={styles.signupButton}
                onPress={() => navigation.navigate('Signup')}
              >
                <UserPlus size={18} color={theme.primary} />
                <Text style={styles.signupButtonText}>New user? Sign up here</Text>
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
  headerSection: {
    alignItems: 'center',
    marginBottom: 32,
  },
  logoBadge: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: theme.card,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
    ...SHADOWS.medium,
    shadowOpacity: theme.isDark ? 0 : 0.1,
    elevation: theme.isDark ? 0 : 4,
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
  toggleContainer: {
    flexDirection: 'row',
    backgroundColor: theme.isDark ? theme.background : '#F3F4F6',
    borderRadius: 16,
    padding: 4,
    marginBottom: 24,
  },
  toggleBtn: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 12,
  },
  activeToggle: {
    backgroundColor: theme.card,
    ...SHADOWS.small,
    shadowOpacity: theme.isDark ? 0 : 0.05,
    elevation: theme.isDark ? 0 : 2,
  },
  toggleText: {
    fontSize: 14,
    fontWeight: '600',
    color: theme.textMuted,
  },
  activeToggleText: {
    color: theme.textPrimary,
    fontWeight: '800',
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
    marginBottom: 16,
  },
  submitButtonText: {
    fontSize: 16,
    fontWeight: '800',
    color: theme.card,
  },
  signupButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 14,
    backgroundColor: theme.isDark ? 'rgba(79,70,229,0.1)' : '#EEF2FF',
    borderRadius: 16,
  },
  signupButtonText: {
    fontSize: 14,
    fontWeight: '700',
    color: theme.primary,
  },
});
