import React from 'react';
import {
  View, Text, TouchableOpacity, ScrollView, TextInput, StyleSheet,
} from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '@/context/ThemeContext';
import { useGift } from '@/context/GiftContext';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { StepBar } from '@/components/ui/StepBar';
import { GoldButton } from '@/components/ui/GoldButton';
import { FooterCTA } from '@/components/ui/FooterCTA';
import { IconSparkle } from '@/components/ui/Icons';
import type { Mood, MusicGenre } from '@/types';

const MOODS: Array<{ id: Mood; label: string; icon: string; tint: string }> = [
  { id: 'emotive',  label: 'Emotivo',   icon: '◐', tint: '#2E6FB5' },
  { id: 'happy',    label: 'Alegre',    icon: '☼', tint: '#7AC143' },
  { id: 'funny',    label: 'Engraçado', icon: '✦', tint: '#2BABE2' },
  { id: 'romantic', label: 'Romântico', icon: '♥', tint: '#EF6B5E' },
];

const GENRES: MusicGenre[] = ['Pop', 'Sertanejo', 'Gospel', 'Instrumental', 'Surprise me'];

export default function Step4aScreen() {
  const { T } = useTheme();
  const { draft, setDraft } = useGift();
  const insets = useSafeAreaInsets();
  const canContinue = !!draft.mood && !!draft.genre;

  return (
    <View style={[styles.container, { backgroundColor: T.bg }]}>
      <View style={{ paddingTop: insets.top }}>
        <ScreenHeader
          title="Novo presente"
          onBack={() => router.back()}
          right={<Text style={[styles.stepCount, { color: T.textDim }]}>4 / 4</Text>}
        />
        <View style={{ paddingHorizontal: 20, paddingBottom: 18 }}>
          <StepBar step={4} />
        </View>
      </View>

      <ScrollView
        contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 160 }}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={[styles.headline, { color: T.text }]}>O clima do clipe</Text>
        <Text style={[styles.subline, { color: T.textDim }]}>
          Como você quer que essa pessoa se sinta?
        </Text>

        {/* Mood grid 2x2 */}
        <View style={styles.moodGrid}>
          {MOODS.map(m => {
            const sel = draft.mood === m.id;
            return (
              <TouchableOpacity
                key={m.id}
                onPress={() => setDraft({ mood: m.id })}
                style={[
                  styles.moodCard,
                  {
                    backgroundColor: sel ? `${m.tint}18` : T.surface,
                    borderColor: sel ? m.tint : T.border,
                  },
                ]}
              >
                <View style={[styles.moodIcon, { backgroundColor: sel ? m.tint : T.surfaceHi }]}>
                  <Text style={[styles.moodIconText, { color: sel ? '#FFFFFF' : m.tint }]}>{m.icon}</Text>
                </View>
                <Text style={[styles.moodLabel, { color: T.text }]}>{m.label}</Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Music genre */}
        <Text style={[styles.sectionLabel, { color: T.text }]}>Estilo musical</Text>
        <View style={styles.genreRow}>
          {GENRES.map(g => {
            const sel = draft.genre === g;
            return (
              <TouchableOpacity
                key={g}
                onPress={() => setDraft({ genre: g })}
                style={[
                  styles.genreChip,
                  {
                    backgroundColor: sel ? T.goldSoftBg : T.surface,
                    borderColor: sel ? T.gold : T.border,
                  },
                ]}
              >
                {g === 'Surprise me' && <IconSparkle size={12} color={sel ? T.goldHi : T.text} />}
                <Text style={[styles.genreText, { color: sel ? T.goldHi : T.text }]}>{g}</Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Message */}
        <Text style={[styles.relLabel, { color: T.textDim }]}>Mensagem especial (opcional)</Text>
        <View style={[styles.messageBox, { backgroundColor: T.surface, borderColor: T.border }]}>
          <TextInput
            value={draft.message}
            onChangeText={v => setDraft({ message: v })}
            placeholder="ex: Você é minha pessoa favorita..."
            placeholderTextColor={T.textMute}
            multiline
            numberOfLines={3}
            style={[styles.messageInput, { color: T.text }]}
          />
        </View>
      </ScrollView>

      <FooterCTA>
        <GoldButton onPress={() => router.push('/create/step4b')} disabled={!canContinue}>
          Continuar
        </GoldButton>
      </FooterCTA>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  stepCount: { fontFamily: 'PlusJakartaSans_600SemiBold', fontSize: 12 },
  headline: { fontFamily: 'PlusJakartaSans_700Bold', fontSize: 26, letterSpacing: -0.6, lineHeight: 30, marginTop: 6, marginBottom: 8 },
  subline: { fontFamily: 'PlusJakartaSans_400Regular', fontSize: 13, marginBottom: 18 },
  moodGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 28 },
  moodCard: { width: '47.5%', minHeight: 110, padding: 16, borderRadius: 16, borderWidth: 1, justifyContent: 'space-between' },
  moodIcon: { width: 36, height: 36, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  moodIconText: { fontSize: 18, fontWeight: '600' },
  moodLabel: { fontFamily: 'PlusJakartaSans_700Bold', fontSize: 15, letterSpacing: -0.2, marginTop: 16 },
  sectionLabel: { fontFamily: 'PlusJakartaSans_700Bold', fontSize: 18, letterSpacing: -0.4, marginBottom: 12 },
  genreRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 28 },
  genreChip: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 14, paddingVertical: 10, borderRadius: 999, borderWidth: 1 },
  genreText: { fontFamily: 'PlusJakartaSans_600SemiBold', fontSize: 13 },
  relLabel: { fontFamily: 'PlusJakartaSans_600SemiBold', fontSize: 12, textTransform: 'uppercase', letterSpacing: 1.2, marginBottom: 10, marginLeft: 4 },
  messageBox: { borderRadius: 16, padding: 14, borderWidth: 1 },
  messageInput: { fontFamily: 'PlusJakartaSans_400Regular', fontSize: 15, letterSpacing: -0.2, lineHeight: 21, minHeight: 80, textAlignVertical: 'top' },
});
