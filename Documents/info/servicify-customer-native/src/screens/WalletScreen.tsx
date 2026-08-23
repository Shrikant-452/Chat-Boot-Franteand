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
import { LinearGradient } from 'expo-linear-gradient';
import { Wallet, ArrowDownLeft, ArrowUpRight, Plus, AlertCircle, Send, QrCode, CreditCard } from 'lucide-react-native';
import { useTheme } from '../theme/ThemeContext';
import { ThemeColors, SHADOWS } from '../theme/colors';
import { fetchWalletDetails } from '../services/api';

interface Transaction {
  id: string;
  title: string;
  date: string;
  amount: number;
  type: 'credit' | 'debit';
}

interface WalletData {
  balance: number;
  transactions: Transaction[];
}


// Reusable Spring Button
const PressableScale = ({ children, onPress, style, scaleTo = 0.95 }: any) => {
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

export const WalletScreen: React.FC = () => {
  const { theme } = useTheme();
  const styles = React.useMemo(() => createStyles(theme), [theme]);
  const insets = useSafeAreaInsets();
  const [data, setData] = useState<WalletData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  // Animations
  const headerOpacity = useRef(new Animated.Value(0)).current;
  const cardTranslateY = useRef(new Animated.Value(40)).current;
  const listOpacities = useRef([...Array(20)].map(() => new Animated.Value(0))).current;
  const listTranslate = useRef([...Array(20)].map(() => new Animated.Value(20))).current;
  const cardFloat = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    loadWalletData();
  }, []);

  const loadWalletData = async () => {
    try {
      setIsLoading(true);
      setError('');
      const response = await fetchWalletDetails();
      setData(response as WalletData);

      Animated.parallel([
        Animated.timing(headerOpacity, { toValue: 1, duration: 400, useNativeDriver: true }),
        Animated.spring(cardTranslateY, { toValue: 0, tension: 40, friction: 8, useNativeDriver: true }),
      ]).start();

      Animated.loop(
        Animated.sequence([
          Animated.timing(cardFloat, { toValue: -6, duration: 2500, useNativeDriver: true }),
          Animated.timing(cardFloat, { toValue: 0, duration: 2500, useNativeDriver: true }),
        ])
      ).start();

      const animations = (response as WalletData).transactions.map((_, i) => {
        if (i >= 20) return null;
        return Animated.parallel([
          Animated.timing(listOpacities[i], { toValue: 1, duration: 400, delay: i * 50, useNativeDriver: true }),
          Animated.spring(listTranslate[i], { toValue: 0, tension: 40, friction: 7, delay: i * 50, useNativeDriver: true }),
        ]);
      }).filter(Boolean) as Animated.CompositeAnimation[];

      Animated.parallel(animations).start();
    } catch (err) {
      setError('Failed to load wallet details.');
    } finally {
      setIsLoading(false);
    }
  };

  const renderContent = () => {
    if (isLoading) {
      return (
        <View style={styles.centerContainer}>
          <ActivityIndicator size="large" color={theme.secondary} />
          <Text style={styles.loadingText}>Securely fetching balance...</Text>
        </View>
      );
    }

    if (error || !data) {
      return (
        <View style={styles.centerContainer}>
          <AlertCircle size={48} color={theme.error} style={{ marginBottom: 12 }} />
          <Text style={styles.errorText}>{error}</Text>
          <PressableScale style={styles.retryButton} onPress={loadWalletData}>
            <Text style={styles.retryButtonText}>Retry</Text>
          </PressableScale>
        </View>
      );
    }

    return (
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Virtual Card */}
        <Animated.View style={{ transform: [{ translateY: cardTranslateY }] }}>
          <PressableScale style={styles.cardContainer}>
            <LinearGradient
              colors={['#1E1B4B', '#4338CA']} // Deep Fintech Blue/Indigo
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.balanceCard}
            >
              <Animated.View style={{ transform: [{ translateY: cardFloat }] }}>
                <View style={styles.balanceHeader}>
                  <Text style={styles.balanceLabel}>Total Balance</Text>
                  <CreditCard size={24} color="rgba(255,255,255,0.7)" />
                </View>
                <Text style={styles.balanceAmount}>₹{data.balance.toLocaleString('en-IN')}</Text>
                
                <View style={styles.cardBottomRow}>
                  <Text style={styles.cardInfo}>Servicify Pay</Text>
                  <Text style={styles.cardInfo}>**** 4829</Text>
                </View>
              </Animated.View>
            </LinearGradient>
          </PressableScale>
        </Animated.View>

        {/* Quick Actions */}
        <View style={styles.quickActions}>
          <PressableScale style={styles.actionBtn}>
            <View style={styles.actionIconBg}>
              <Plus size={24} color={theme.secondary} />
            </View>
            <Text style={styles.actionText}>Add</Text>
          </PressableScale>
          
          <PressableScale style={styles.actionBtn}>
            <View style={styles.actionIconBg}>
              <Send size={24} color={theme.secondary} />
            </View>
            <Text style={styles.actionText}>Send</Text>
          </PressableScale>

          <PressableScale style={styles.actionBtn}>
            <View style={styles.actionIconBg}>
              <QrCode size={24} color={theme.secondary} />
            </View>
            <Text style={styles.actionText}>Scan</Text>
          </PressableScale>
        </View>

        {/* Transactions Header */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Recent Transactions</Text>
          <Text style={styles.seeAllText}>See All</Text>
        </View>

        {/* Transactions List */}
        <View style={styles.transactionsContainer}>
          {data.transactions.map((txn, index) => {
            const i = index < 20 ? index : 19;
            const isCredit = txn.type === 'credit';
            return (
              <Animated.View 
                key={txn.id} 
                style={[
                  styles.transactionRow, 
                  index === data.transactions.length - 1 && styles.lastTransactionRow,
                  { opacity: listOpacities[i], transform: [{ translateY: listTranslate[i] }] }
                ]}
              >
                <View style={styles.txnLeft}>
                  <View style={[styles.iconCircle, isCredit ? styles.creditIcon : styles.debitIcon]}>
                    {isCredit ? (
                      <ArrowDownLeft size={20} color={theme.accent} />
                    ) : (
                      <ArrowUpRight size={20} color={theme.error} />
                    )}
                  </View>
                  <View style={styles.txnInfo}>
                    <Text style={styles.txnTitle}>{txn.title}</Text>
                    <Text style={styles.txnDate}>{txn.date}</Text>
                  </View>
                </View>
                
                <Text style={[styles.txnAmount, isCredit ? styles.amountCredit : styles.amountDebit]}>
                  {isCredit ? '+' : ''}₹{Math.abs(txn.amount).toLocaleString('en-IN')}
                </Text>
              </Animated.View>
            );
          })}
        </View>
      </ScrollView>
    );
  };

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.header, { paddingTop: insets.top + 16, opacity: headerOpacity }]}>
        <Text style={styles.headerTitle}>Wallet</Text>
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
    color: theme.primary,
    letterSpacing: -0.5,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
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
    fontWeight: '500',
  },
  retryButton: {
    backgroundColor: theme.primary,
    paddingHorizontal: 32,
    paddingVertical: 14,
    borderRadius: 16,
  },
  retryButtonText: {
    color: theme.card,
    fontWeight: '700',
    fontSize: 15,
  },
  scrollContent: {
    paddingTop: 8,
    paddingBottom: 120, // tab bar clearance
  },
  cardContainer: {
    marginHorizontal: 20,
    marginBottom: 24,
    ...SHADOWS.medium,
    shadowOpacity: theme.isDark ? 0 : 0.1,
    elevation: theme.isDark ? 0 : 4,
    shadowColor: '#4338CA',
    shadowOpacity: 0.3,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 10 },
  },
  balanceCard: {
    borderRadius: 24,
    padding: 24,
    height: 180,
    justifyContent: 'space-between',
  },
  balanceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  balanceLabel: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
    fontWeight: '500',
    letterSpacing: 0.5,
  },
  balanceAmount: {
    fontSize: 38,
    fontWeight: '900',
    color: theme.card,
    letterSpacing: -1,
  },
  cardBottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 'auto',
  },
  cardInfo: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 13,
    fontWeight: '600',
    letterSpacing: 1,
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    paddingHorizontal: 20,
    marginBottom: 32,
  },
  actionBtn: {
    alignItems: 'center',
    gap: 8,
  },
  actionIconBg: {
    width: 60,
    height: 60,
    borderRadius: 24, // squircle
    backgroundColor: theme.card,
    justifyContent: 'center',
    alignItems: 'center',
    ...SHADOWS.small,
    shadowOpacity: theme.isDark ? 0 : 0.1,
    elevation: theme.isDark ? 0 : 4,
    shadowOpacity: 0.05,
  },
  actionText: {
    fontSize: 13,
    fontWeight: '700',
    color: theme.textPrimary,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: theme.textPrimary,
    letterSpacing: -0.5,
  },
  seeAllText: {
    fontSize: 14,
    fontWeight: '700',
    color: theme.secondary,
  },
  transactionsContainer: {
    backgroundColor: theme.card,
    borderRadius: 24,
    marginHorizontal: 20,
    paddingHorizontal: 16,
    ...SHADOWS.small,
    shadowOpacity: theme.isDark ? 0 : 0.1,
    elevation: theme.isDark ? 0 : 4,
    shadowOpacity: 0.03,
  },
  transactionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  lastTransactionRow: {
    borderBottomWidth: 0,
  },
  txnLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  iconCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  creditIcon: {
    backgroundColor: '#ECFDF5',
  },
  debitIcon: {
    backgroundColor: '#FEF2F2',
  },
  txnInfo: {
    justifyContent: 'center',
  },
  txnTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: theme.textPrimary,
    marginBottom: 4,
  },
  txnDate: {
    fontSize: 12,
    color: theme.textMuted,
    fontWeight: '500',
  },
  txnAmount: {
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  amountCredit: {
    color: theme.accent,
  },
  amountDebit: {
    color: theme.textPrimary,
  },
});
