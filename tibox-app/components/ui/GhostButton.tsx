import React from 'react';
import { TouchableOpacity, Text, View, StyleSheet } from 'react-native';
import { useTheme } from '@/context/ThemeContext';

interface Props {
  children: React.ReactNode;
  onPress?: () => void;
  icon?: React.ReactNode;
  size?: 'sm' | 'md' | 'lg';
  full?: boolean;
  style?: object;
}

export function GhostButton({ children, onPress, icon, size = 'md', full = true, style }: Props) {
  const { T } = useTheme();
  const h = size === 'lg' ? 56 : size === 'sm' ? 40 : 50;

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.75}
      style={[{
        height: h,
        width: full ? '100%' : undefined,
        borderRadius: h / 2,
        backgroundColor: T.surface,
        borderWidth: 1,
        borderColor: T.border,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 24,
        gap: 8,
      }, style]}
    >
      {icon && <View style={{ marginRight: 4 }}>{icon}</View>}
      <Text style={{ fontFamily: 'PlusJakartaSans_600SemiBold', fontSize: 15, color: T.text, letterSpacing: -0.2 }}>
        {children}
      </Text>
    </TouchableOpacity>
  );
}
