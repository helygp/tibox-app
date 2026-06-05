import React from 'react';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '@/context/ThemeContext';

interface Props {
  children: React.ReactNode;
}

export function FooterCTA({ children }: Props) {
  const { T } = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <View
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 0,
        paddingTop: 16,
        paddingHorizontal: 20,
        paddingBottom: Math.max(insets.bottom, 24),
        backgroundColor: T.bg,
      }}
    >
      {children}
    </View>
  );
}
