import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '@/context/ThemeContext';
import { IconChevron } from '@/components/ui/Icons';

const EVENTS = [
  { day: 'HOJE',   name: 'Lembrete: ligar para Pai',    tone: 'gold' },
  { day: 'AMANHÃ', name: 'Aniversário · Bia',            tone: 'default' },
  { day: '15 JUN', name: 'Mariana abre o presente',      tone: 'gold' },
  { day: '24 JUN', name: 'Aniversário · João',           tone: 'default' },
  { day: '11 JUL', name: 'Aniversário · Ana',            tone: 'default' },
];

export default function AgendaScreen() {
  const { T } = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { backgroundColor: T.bg }]}>
      <ScrollView
        contentContainerStyle={{ padding: 20, paddingTop: insets.top + 8, paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
      >
        <Text style={[styles.title, { color: T.text }]}>Agenda</Text>
        <View style={{ gap: 10 }}>
          {EVENTS.map((e, i) => (
            <TouchableOpacity key={i} style={[styles.row, { backgroundColor: T.surface, borderColor: T.border }]}>
              <View style={[styles.dayBadge, {
                backgroundColor: e.tone === 'gold' ? 'rgba(122,193,67,0.12)' : T.surfaceHi,
                borderColor: e.tone === 'gold' ? 'rgba(122,193,67,0.2)' : T.border,
              }]}>
                <Text style={[styles.dayText, { color: e.tone === 'gold' ? T.goldHi : T.textDim }]}>
                  {e.day}
                </Text>
              </View>
              <Text style={[styles.eventName, { color: T.text }]}>{e.name}</Text>
              <IconChevron size={16} color={T.textMute} />
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  title: { fontFamily: 'PlusJakartaSans_700Bold', fontSize: 28, letterSpacing: -0.7, marginBottom: 22 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 14, padding: 14, borderRadius: 16, borderWidth: 1 },
  dayBadge: { minWidth: 64, padding: 10, paddingHorizontal: 8, borderRadius: 12, borderWidth: 1, alignItems: 'center' },
  dayText: { fontFamily: 'PlusJakartaSans_600SemiBold', fontSize: 10, letterSpacing: 1 },
  eventName: { flex: 1, fontFamily: 'PlusJakartaSans_500Medium', fontSize: 14, letterSpacing: -0.2 },
});
