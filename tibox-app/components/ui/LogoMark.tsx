import React from 'react';
import { View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Smile } from './Smile';

interface Props {
  size?: number;
}

export function LogoMark({ size = 44 }: Props) {
  return (
    <LinearGradient
      colors={['#8FD14F', '#7AC143', '#62A82E']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={{
        width: size,
        height: size,
        borderRadius: size * 0.26,
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#7AC143',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.38,
        shadowRadius: 11,
        elevation: 10,
      }}
    >
      <Smile width={size * 0.56} color="#FFFFFF" />
    </LinearGradient>
  );
}
