import React from 'react';
import Svg, { Path } from 'react-native-svg';

interface Props {
  width?: number;
  color?: string;
}

export function Smile({ width = 64, color = '#7AC143' }: Props) {
  const height = width * 0.5;
  return (
    <Svg width={width} height={height} viewBox="0 0 120 60">
      <Path
        d="M7 9 C 42 4 78 4 113 9 C 109 53 92 57 60 57 C 28 57 11 53 7 9 Z"
        fill={color}
      />
    </Svg>
  );
}
