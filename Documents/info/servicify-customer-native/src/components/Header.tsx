import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput } from 'react-native';
import { MapPin, Search, ChevronDown, ArrowLeft } from 'lucide-react-native';
import { useTheme } from '../theme/ThemeContext';
import { ThemeColors } from '../theme/colors';

interface HeaderProps {
  showBack?: boolean;
  onBackPress?: () => void;
  title?: string;
  location?: string;
  showSearch?: boolean;
  searchQuery?: string;
  onSearchChange?: (text: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  showBack = false,
  onBackPress,
  title,
  location = 'Mumbai, Maharashtra',
  showSearch = false,
  searchQuery,
  onSearchChange,
}) => {
  const { theme } = useTheme();
  const styles = React.useMemo(() => createStyles(theme), [theme]);

  return (
    <View style={styles.container}>
      {showBack ? (
        <View style={styles.titleRow}>
          <TouchableOpacity style={styles.backButton} onPress={onBackPress} activeOpacity={0.7}>
            <ArrowLeft size={22} color={theme.textPrimary} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>{title}</Text>
          <View style={styles.placeholder} />
        </View>
      ) : (
        <>
          {/* Location Selector */}
          <TouchableOpacity style={styles.locationSelector} activeOpacity={0.8}>
            <MapPin size={18} color={theme.primary} />
            <Text style={styles.locationText}>{location}</Text>
            <ChevronDown size={16} color={theme.textSecondary} />
          </TouchableOpacity>

          {/* Search Input */}
          {showSearch && (
            <View style={styles.searchBarContainer}>
              <Search size={18} color={theme.textMuted} style={styles.searchIcon} />
              <TextInput
                style={styles.searchInput}
                placeholder="Search for a service..."
                placeholderTextColor={theme.textMuted}
                value={searchQuery}
                onChangeText={onSearchChange}
              />
            </View>
          )}
        </>
      )}
    </View>
  );
};

const createStyles = (theme: ThemeColors) => StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 12,
    backgroundColor: theme.card,
    borderBottomWidth: 1,
    borderBottomColor: theme.border,
  },
  locationSelector: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    gap: 6,
  },
  locationText: {
    fontSize: 14,
    fontWeight: '600',
    color: theme.textPrimary,
  },
  searchBarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.background,
    borderRadius: 12,
    paddingHorizontal: 12,
    height: 46,
    borderWidth: 1,
    borderColor: theme.border,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: theme.textPrimary,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 36,
  },
  backButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: theme.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: theme.textPrimary,
  },
  placeholder: {
    width: 36,
  },
});
