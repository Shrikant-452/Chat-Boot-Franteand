import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { Navigation, MapPin } from 'lucide-react-native';
import { useTheme } from '../theme/ThemeContext';
import { ThemeColors, SHADOWS } from '../theme/colors';

interface MapViewMockProps {
  providerAvatar?: string;
  etaMins?: number;
}

export const MapViewMock: React.FC<MapViewMockProps> = ({
  providerAvatar = 'https://images.unsplash.com/photo-1540569014015-19a7be504e3a?auto=format&fit=crop&q=80&w=200',
  etaMins = 12,
}) => {
  const { theme } = useTheme();
  const styles = React.useMemo(() => createStyles(theme), [theme]);

  return (
    <View style={styles.mapContainer}>
      {/* Map Background Grid & Vector Routes */}
      <View style={styles.gridOverlay}>
        <View style={styles.streetHorizontal1} />
        <View style={styles.streetHorizontal2} />
        <View style={styles.streetVertical1} />
        <View style={styles.streetVertical2} />
        <View style={styles.routePolyline} />
      </View>

      {/* ETA Header Pill */}
      <View style={styles.etaBadge}>
        <Navigation size={16} color={theme.primary} />
        <Text style={styles.etaText}>Technician arriving in <Text style={styles.etaHighlight}>{etaMins} mins</Text></Text>
      </View>

      {/* Provider Vehicle/Marker */}
      <View style={[styles.markerContainer, styles.providerMarkerPos]}>
        <View style={styles.providerMarkerBubble}>
          <Image source={{ uri: providerAvatar }} style={styles.providerAvatar} />
        </View>
        <View style={styles.markerPinTail} />
      </View>

      {/* Customer Location Pin */}
      <View style={[styles.markerContainer, styles.customerMarkerPos]}>
        <View style={styles.customerMarkerBubble}>
          <MapPin size={20} color={theme.card} />
        </View>
      </View>
    </View>
  );
};

const createStyles = (theme: ThemeColors) => StyleSheet.create({
  mapContainer: {
    height: 260,
    backgroundColor: theme.background,
    borderRadius: 16,
    overflow: 'hidden',
    position: 'relative',
    borderWidth: 1,
    borderColor: theme.border,
  },
  gridOverlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: theme.card,
  },
  streetHorizontal1: {
    position: 'absolute',
    top: '35%',
    left: 0,
    right: 0,
    height: 14,
    backgroundColor: theme.border,
  },
  streetHorizontal2: {
    position: 'absolute',
    top: '70%',
    left: 0,
    right: 0,
    height: 14,
    backgroundColor: theme.border,
  },
  streetVertical1: {
    position: 'absolute',
    left: '30%',
    top: 0,
    bottom: 0,
    width: 14,
    backgroundColor: theme.border,
  },
  streetVertical2: {
    position: 'absolute',
    left: '70%',
    top: 0,
    bottom: 0,
    width: 14,
    backgroundColor: theme.border,
  },
  routePolyline: {
    position: 'absolute',
    top: '40%',
    left: '30%',
    width: '40%',
    height: 6,
    backgroundColor: theme.primary,
    borderRadius: 3,
    transform: [{ rotate: '25deg' }],
  },
  etaBadge: {
    position: 'absolute',
    top: 14,
    left: 14,
    right: 14,
    backgroundColor: theme.card,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    ...SHADOWS.medium,
    shadowOpacity: theme.isDark ? 0 : 0.1,
    elevation: theme.isDark ? 0 : 4,
  },
  etaText: {
    fontSize: 13,
    color: theme.textPrimary,
  },
  etaHighlight: {
    fontWeight: '700',
    color: theme.primary,
  },
  markerContainer: {
    position: 'absolute',
    alignItems: 'center',
  },
  providerMarkerPos: {
    top: '30%',
    left: '25%',
  },
  customerMarkerPos: {
    top: '60%',
    left: '68%',
  },
  providerMarkerBubble: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: theme.card,
    padding: 3,
    borderWidth: 2,
    borderColor: theme.primary,
    ...SHADOWS.medium,
    shadowOpacity: theme.isDark ? 0 : 0.1,
    elevation: theme.isDark ? 0 : 4,
  },
  providerAvatar: {
    width: '100%',
    height: '100%',
    borderRadius: 20,
  },
  markerPinTail: {
    width: 0,
    height: 0,
    borderLeftWidth: 6,
    borderRightWidth: 6,
    borderTopWidth: 8,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderTopColor: theme.primary,
    marginTop: -2,
  },
  customerMarkerBubble: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: theme.primary,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: theme.card,
    ...SHADOWS.medium,
    shadowOpacity: theme.isDark ? 0 : 0.1,
    elevation: theme.isDark ? 0 : 4,
  },
});
