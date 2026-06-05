import React from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
import { useTheme } from '@/context/ThemeContext';

interface Props {
  label: string;
  value: string;
  onChangeText: (v: string) => void;
  placeholder?: string;
  keyboardType?: 'default' | 'email-address' | 'numeric' | 'phone-pad';
  secureTextEntry?: boolean;
  icon?: React.ReactNode;
  suffix?: React.ReactNode;
  maxLength?: number;
}

export function Field({ label, value, onChangeText, placeholder, keyboardType = 'default', secureTextEntry, icon, suffix, maxLength }: Props) {
  const { T } = useTheme();

  return (
    <View style={{ marginBottom: 14 }}>
      <Text style={[styles.label, { color: T.textDim }]}>{label}</Text>
      <View style={[styles.inputRow, { backgroundColor: T.surface, borderColor: T.border }]}>
        {icon && <View style={{ marginRight: 8 }}>{icon}</View>}
        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={T.textMute}
          keyboardType={keyboardType}
          secureTextEntry={secureTextEntry}
          maxLength={maxLength}
          style={[styles.input, { color: T.text }]}
        />
        {suffix && <View style={{ marginLeft: 8 }}>{suffix}</View>}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  label: {
    fontFamily: 'PlusJakartaSans_600SemiBold',
    fontSize: 12,
    textTransform: 'uppercase',
    letterSpacing: 1.2,
    marginBottom: 8,
    marginLeft: 4,
  },
  inputRow: {
    borderRadius: 16,
    paddingHorizontal: 16,
    height: 54,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
  },
  input: {
    flex: 1,
    fontFamily: 'PlusJakartaSans_500Medium',
    fontSize: 16,
    letterSpacing: -0.2,
  },
});
