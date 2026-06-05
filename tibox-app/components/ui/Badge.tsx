import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '@/context/ThemeContext';

type Tone = 'default' | 'success' | 'gold' | 'dim' | 'soon';

interface Props {
  children: React.ReactNode;
  tone?: Tone;
  style?: object;
  icon?: React.ReactNode;
}

export function Badge({ children, tone = 'default', style, icon }: Props) {
  const { T } = useTheme();

  const tones: Record<Tone, { bg: string; fg: string; border: string }> = {
    default: { bg: T.surfaceHi, fg: T.text, border: T.border },
    success: { bg: T.successBg, fg: T.success, border: T.successBorder },
    gold:    { bg: T.goldSoftBg, fg: T.goldHi, border: T.goldSoftBorder },
    dim:     { bg: T.surface, fg: T.textMute, border: T.border },
    soon:    { bg: T.surface, fg: T.textDim, border: T.border },
  };

  const t = tones[tone];

  return (
    <View style={[styles.badge, { backgroundColor: t.bg, borderColor: t.border }, style]}>
      {icon && <View style={{ marginRight: 4 }}>{icon}</View>}
      <Text style={[styles.text, { color: t.fg }]}>{children}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 999,
    borderWidth: 1,
  },
  text: {
    fontFamily: 'PlusJakartaSans_600SemiBold',
    fontSize: 11,
    letterSpacing: 0.2,
  },
});
