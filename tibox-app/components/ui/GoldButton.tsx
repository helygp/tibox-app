import React from 'react';
import { TouchableOpacity, Text, View, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '@/context/ThemeContext';

interface Props {
  children: React.ReactNode;
  onPress?: () => void;
  icon?: React.ReactNode;
  disabled?: boolean;
  size?: 'sm' | 'md' | 'lg';
  full?: boolean;
  style?: object;
}

export function GoldButton({ children, onPress, icon, disabled, size = 'md', full = true, style }: Props) {
  const { T } = useTheme();
  const h = size === 'lg' ? 56 : size === 'sm' ? 40 : 50;
  const fontSize = size === 'lg' ? 17 : 15;

  if (disabled) {
    return (
      <View style={[styles.base, { height: h, width: full ? '100%' : undefined, backgroundColor: T.surfaceHi, borderRadius: h / 2 }, style]}>
        <Text style={[styles.label, { fontSize, color: T.textMute }]}>{children}</Text>
      </View>
    );
  }

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.85} style={[{ borderRadius: h / 2, overflow: 'hidden', width: full ? '100%' : undefined }, style]}>
      <LinearGradient
        colors={['#8FD14F', '#7AC143', '#62A82E']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[styles.base, { height: h, borderRadius: h / 2 }]}
      >
        {icon && <View style={{ marginRight: 8 }}>{icon}</View>}
        <Text style={[styles.label, { fontSize }]}>{children}</Text>
      </LinearGradient>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  label: {
    fontFamily: 'PlusJakartaSans_700Bold',
    color: '#FFFFFF',
    letterSpacing: -0.2,
  },
});
