import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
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
import { ArrowLeft, CheckCircle2, ShieldCheck } from 'lucide-react-native';
import { RootStackParamList } from '../types/navigation';
import { useTheme } from '../theme/ThemeContext';
import { ThemeColors, SHADOWS } from '../theme/colors';

type Props = NativeStackScreenProps<RootStackParamList, 'OtpVerification'>;


const PressableScale = ({ children, onPress, style, scaleTo = 0.96, disabled = false }: any) => {
  const scaleAnim = useRef(new Animated.Value(1)).current;
  return (
    <Pressable
      disabled={disabled}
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

export const OtpVerificationScreen: React.FC<Props> = ({ route, navigation }) => {
  const { theme } = useTheme();
  const styles = React.useMemo(() => createStyles(theme), [theme]);

  const insets = useSafeAreaInsets();
  const { name, mobile, demoOtp } = route.params;

  const [otp, setOtp] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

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

  const handleVerify = () => {
    if (otp !== demoOtp) {
      setErrorMsg('Invalid OTP. Please use the demo OTP shown above.');
      return;
    }
    setErrorMsg('');
    setIsSuccess(true);
    
    // Simulate API delay, then navigate
    setTimeout(() => {
      navigation.replace('MainTabs');
    }, 1500);
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={[theme.primary, theme.secondary]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[StyleSheet.absoluteFillObject, { height: '35%' }]}
      />

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1 }}
      >
        <Animated.View style={{ flex: 1, opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}>
          
          <View style={[styles.headerRow, { marginTop: insets.top + 10 }]}>
            <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
              <ArrowLeft size={24} color={theme.card} />
            </TouchableOpacity>
          </View>

          <View style={styles.headerContent}>
            <View style={styles.iconCircle}>
              <ShieldCheck size={36} color={theme.primary} />
            </View>
            <Text style={styles.titleText}>Verify Account</Text>
            <Text style={styles.subtitleText}>
              Code sent to <Text style={{ fontWeight: '700', color: theme.card }}>{mobile}</Text>
            </Text>
          </View>

          <View style={styles.formContainer}>
            {isSuccess ? (
              <View style={styles.successContainer}>
                <CheckCircle2 size={64} color={theme.success} style={{ marginBottom: 16 }} />
                <Text style={styles.successTitle}>Verified!</Text>
                <Text style={styles.successSub}>Logging you in...</Text>
              </View>
            ) : (
              <>
                <View style={styles.demoBanner}>
                  <Text style={styles.demoText}>Demo OTP: {demoOtp}</Text>
                </View>

                {errorMsg !== '' && (
                  <View style={styles.errorBanner}>
                    <Text style={styles.errorText}>{errorMsg}</Text>
                  </View>
                )}

                <Text style={styles.inputLabel}>Enter 4-digit code</Text>
                <TextInput
                  style={styles.otpInput}
                  placeholder="0000"
                  placeholderTextColor={theme.textMuted}
                  keyboardType="number-pad"
                  maxLength={4}
                  value={otp}
                  onChangeText={setOtp}
                  autoFocus
                  textAlign="center"
                />

                <PressableScale
                  style={styles.submitButton}
                  onPress={handleVerify}
                >
                  <Text style={styles.submitButtonText}>Verify OTP</Text>
                </PressableScale>

                <TouchableOpacity style={styles.resendBtn} activeOpacity={0.7}>
                  <Text style={styles.resendText}>Didn't receive code? <Text style={{ color: theme.primary, fontWeight: '700' }}>Resend</Text></Text>
                </TouchableOpacity>
              </>
            )}
          </View>
        </Animated.View>
      </KeyboardAvoidingView>
    </View>
  );
};

const createStyles = (theme: ThemeColors) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.background,
  },
  headerRow: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  backButton: {
    padding: 8,
    marginLeft: -8,
  },
  headerContent: {
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 32,
  },
  iconCircle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: theme.card,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
    ...SHADOWS.medium,
    shadowOpacity: theme.isDark ? 0 : 0.1,
    elevation: theme.isDark ? 0 : 4,
  },
  titleText: {
    fontSize: 26,
    fontWeight: '900',
    color: theme.card,
    letterSpacing: -0.5,
    marginBottom: 8,
  },
  subtitleText: {
    fontSize: 15,
    color: 'rgba(255,255,255,0.85)',
    textAlign: 'center',
  },
  formContainer: {
    backgroundColor: theme.card,
    marginHorizontal: 20,
    borderRadius: 32,
    padding: 32,
    ...SHADOWS.medium,
    shadowColor: theme.primary,
    shadowOpacity: theme.isDark ? 0 : 0.1,
    elevation: theme.isDark ? 0 : 4,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 10 },
  },
  demoBanner: {
    backgroundColor: theme.isDark ? 'rgba(79,70,229,0.1)' : '#EEF2FF',
    padding: 12,
    borderRadius: 12,
    marginBottom: 24,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#C7D2FE',
  },
  demoText: {
    color: theme.primary,
    fontWeight: '800',
    fontSize: 15,
    letterSpacing: 1,
  },
  errorBanner: {
    backgroundColor: theme.isDark ? 'rgba(239,68,68,0.1)' : '#FEF2F2',
    padding: 12,
    borderRadius: 12,
    marginBottom: 20,
  },
  errorText: {
    fontSize: 13,
    color: theme.error,
    textAlign: 'center',
    fontWeight: '600',
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: theme.textPrimary,
    textAlign: 'center',
    marginBottom: 16,
  },
  otpInput: {
    backgroundColor: theme.isDark ? theme.background : '#F9FAFB',
    borderWidth: 2,
    borderColor: theme.border,
    borderRadius: 16,
    fontSize: 32,
    fontWeight: '800',
    letterSpacing: 8,
    color: theme.textPrimary,
    paddingVertical: 16,
    marginBottom: 32,
  },
  submitButton: {
    backgroundColor: theme.primary,
    height: 56,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOWS.medium,
    shadowColor: theme.primary,
    shadowOpacity: theme.isDark ? 0 : 0.3,
    elevation: theme.isDark ? 0 : 4,
    marginBottom: 24,
  },
  submitButtonText: {
    fontSize: 16,
    fontWeight: '800',
    color: theme.card,
  },
  resendBtn: {
    alignItems: 'center',
  },
  resendText: {
    fontSize: 14,
    color: theme.textMuted,
    fontWeight: '500',
  },
  successContainer: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  successTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: theme.textPrimary,
    marginBottom: 8,
  },
  successSub: {
    fontSize: 15,
    color: theme.textMuted,
    fontWeight: '500',
  },
});
