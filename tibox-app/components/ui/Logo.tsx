import React from 'react';
import { View, Text } from 'react-native';
import { Smile } from './Smile';
import { useTheme } from '@/context/ThemeContext';

interface Props {
  size?: number;
  onDark?: boolean;
}

export function Logo({ size = 28, onDark = false }: Props) {
  const { T, isDark } = useTheme();
  const smileColor = isDark ? '#8FD14F' : '#7AC143';

  return (
    <View style={{ alignItems: 'center' }}>
      <Text
        style={{
          fontFamily: 'Quicksand_700Bold',
          fontSize: size,
          letterSpacing: -0.01 * size,
          color: onDark ? '#F4F6F2' : T.wordmark,
          lineHeight: size * 1.2,
        }}
      >
        tibox
      </Text>
      <View style={{ marginTop: size * 0.06 }}>
        <Smile width={size * 1.05} color={smileColor} />
      </View>
    </View>
  );
}
