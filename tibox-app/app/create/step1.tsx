import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '@/context/ThemeContext';
import { useGift } from '@/context/GiftContext';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { StepBar } from '@/components/ui/StepBar';
import { Field } from '@/components/ui/Field';
import { GoldButton } from '@/components/ui/GoldButton';
import { FooterCTA } from '@/components/ui/FooterCTA';

const RELATIONS = ['Amigo', 'Família', 'Colega', 'Amor', 'Outro'] as const;

export default function Step1Screen() {
  const { T } = useTheme();
  const { draft, setDraft } = useGift();
  const insets = useSafeAreaInsets();
  const canContinue = draft.recipientName.trim().length > 0 && draft.relation !== '';

  return (
    <View style={[styles.container, { backgroundColor: T.bg }]}>
      <View style={{ paddingTop: insets.top }}>
        <ScreenHeader
          title="Novo presente"
          onBack={() => router.back()}
          right={<Text style={[styles.stepCount, { color: T.textDim }]}>1 / 4</Text>}
        />
        <View style={{ paddingHorizontal: 20, paddingBottom: 24 }}>
          <StepBar step={1} />
        </View>
      </View>

      <ScrollView
        contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 120 }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <Text style={[styles.headline, { color: T.text }]}>
          Para quem é{'\n'}esse presente?
        </Text>
        <Text style={[styles.subline, { color: T.textDim }]}>
          Vamos personalizar tudo para essa pessoa especial.
        </Text>

        <Field
          label="Nome"
          value={draft.recipientName}
          onChangeText={v => setDraft({ recipientName: v })}
          placeholder="ex: Mariana"
        />
        <Field
          label="Aniversário"
          value={draft.birthday}
          onChangeText={v => setDraft({ birthday: v })}
          placeholder="15 / 06 / 1992"
        />

        <Text style={[styles.relLabel, { color: T.textDim }]}>Sua relação</Text>
        <View style={styles.chips}>
          {RELATIONS.map(r => {
            const sel = draft.relation === r;
            return (
              <TouchableOpacity
                key={r}
                onPress={() => setDraft({ relation: r })}
                style={[
                  styles.chip,
                  {
                    backgroundColor: sel ? T.goldSoftBg : T.surface,
                    borderColor: sel ? T.gold : T.border,
                  },
                ]}
              >
                <Text style={[styles.chipText, { color: sel ? T.goldHi : T.text }]}>{r}</Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>

      <FooterCTA>
        <GoldButton onPress={() => router.push('/create/step2')} disabled={!canContinue}>
          Continuar
        </GoldButton>
      </FooterCTA>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  stepCount: { fontFamily: 'PlusJakartaSans_600SemiBold', fontSize: 12 },
  headline: { fontFamily: 'PlusJakartaSans_700Bold', fontSize: 28, letterSpacing: -0.7, lineHeight: 31, marginTop: 12, marginBottom: 10 },
  subline: { fontFamily: 'PlusJakartaSans_400Regular', fontSize: 14, marginBottom: 32 },
  relLabel: { fontFamily: 'PlusJakartaSans_600SemiBold', fontSize: 12, textTransform: 'uppercase', letterSpacing: 1.2, marginBottom: 10, marginLeft: 4, marginTop: 6 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: { paddingHorizontal: 16, paddingVertical: 11, borderRadius: 999, borderWidth: 1 },
  chipText: { fontFamily: 'PlusJakartaSans_600SemiBold', fontSize: 13 },
});
