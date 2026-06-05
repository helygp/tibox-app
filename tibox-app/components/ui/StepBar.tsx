import React from 'react';
import { View } from 'react-native';
import { useTheme } from '@/context/ThemeContext';

interface Props {
  step: number;
  total?: number;
}

export function StepBar({ step, total = 4 }: Props) {
  const { T } = useTheme();
  return (
    <View style={{ flexDirection: 'row', gap: 6, paddingHorizontal: 4 }}>
      {Array.from({ length: total }).map((_, i) => (
        <View
          key={i}
          style={{
            flex: 1,
            height: 3,
            borderRadius: 2,
            backgroundColor: i < step ? T.gold : T.track,
          }}
        />
      ))}
    </View>
  );
}
