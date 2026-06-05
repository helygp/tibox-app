import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useTheme } from '@/context/ThemeContext';
import { IconBack } from './Icons';

interface Props {
  title?: string;
  onBack?: () => void;
  right?: React.ReactNode;
}

export function ScreenHeader({ title, onBack, right }: Props) {
  const { T } = useTheme();

  return (
    <View style={{
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: 18,
      paddingVertical: 6,
      minHeight: 44,
    }}>
      {onBack ? (
        <TouchableOpacity
          onPress={onBack}
          style={{
            width: 38, height: 38, borderRadius: 19,
            backgroundColor: T.surface,
            borderWidth: 1, borderColor: T.border,
            alignItems: 'center', justifyContent: 'center',
          }}
        >
          <IconBack size={18} color={T.text} />
        </TouchableOpacity>
      ) : (
        <View style={{ width: 38 }} />
      )}
      {title ? (
        <Text style={{
          fontFamily: 'PlusJakartaSans_600SemiBold',
          fontSize: 15,
          color: T.text,
          letterSpacing: -0.2,
        }}>{title}</Text>
      ) : (
        <View />
      )}
      <View style={{ width: 38, alignItems: 'flex-end' }}>
        {right}
      </View>
    </View>
  );
}
