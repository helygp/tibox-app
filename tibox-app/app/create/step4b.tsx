import React from 'react';
import {
  View, Text, TouchableOpacity, ScrollView, StyleSheet, Switch,
} from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '@/context/ThemeContext';
import { useGift } from '@/context/GiftContext';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { StepBar } from '@/components/ui/StepBar';
import { Field } from '@/components/ui/Field';
import { GoldButton } from '@/components/ui/GoldButton';
import { FooterCTA } from '@/components/ui/FooterCTA';
import { IconSparkle, IconLock, IconPin } from '@/components/ui/Icons';

const DAYS = ['12 Jun', '13 Jun', '14 Jun', '15 Jun', '16 Jun', '17 Jun', '18 Jun'];

export default function Step4bScreen() {
  const { T, isDark } = useTheme();
  const { draft, setDraft } = useGift();
  const insets = useSafeAreaInsets();
  const needsAddress = ['flowers', 'cake', 'item'].includes(draft.giftType);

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
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <Text style={[styles.headline, { color: T.text }]}>Quando entregar?</Text>
        <Text style={[styles.subline, { color: T.textDim }]}>Programe o momento mágico.</Text>

        {/* Delivery mode segmented */}
        <View style={[styles.segmented, { backgroundColor: T.surface, borderColor: T.border }]}>
          {(['Enviar agora', 'Agendar'] as const).map(o => {
            const sel = (draft.deliveryMode || 'Agendar') === o;
            return (
              <TouchableOpacity
                key={o}
                onPress={() => setDraft({ deliveryMode: o })}
                style={[styles.segBtn, { backgroundColor: sel ? T.surfaceHi : 'transparent' }]}
              >
                <Text style={[styles.segText, { color: sel ? T.text : T.textDim }]}>{o}</Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Date picker */}
        {(draft.deliveryMode === 'Agendar' || !draft.deliveryMode) && (
          <View style={[styles.datePicker, { backgroundColor: T.surface, borderColor: T.border }]}>
            <View style={styles.datePickerHeader}>
              <Text style={[styles.datePickerMonth, { color: T.text }]}>Junho 2026</Text>
            </View>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              <View style={{ flexDirection: 'row', gap: 6 }}>
                {DAYS.map(d => {
                  const sel = (draft.deliveryDate || '15 Jun') === d;
                  const [num, mon] = d.split(' ');
                  return (
                    <TouchableOpacity
                      key={d}
                      onPress={() => setDraft({ deliveryDate: d })}
                      style={{ borderRadius: 12, overflow: 'hidden', width: 52 }}
                    >
                      {sel ? (
                        <LinearGradient
                          colors={['#8FD14F', '#7AC143', '#62A82E']}
                          style={styles.dateCell}
                        >
                          <Text style={[styles.dateMon, { color: 'rgba(255,255,255,0.7)' }]}>{mon.toUpperCase()}</Text>
                          <Text style={[styles.dateNum, { color: '#FFFFFF' }]}>{num}</Text>
                        </LinearGradient>
                      ) : (
                        <View style={[styles.dateCell, { backgroundColor: T.surfaceHi, borderWidth: 1, borderColor: T.border }]}>
                          <Text style={[styles.dateMon, { color: T.textMute }]}>{mon.toUpperCase()}</Text>
                          <Text style={[styles.dateNum, { color: T.text }]}>{num}</Text>
                        </View>
                      )}
                    </TouchableOpacity>
                  );
                })}
              </View>
            </ScrollView>
          </View>
        )}

        {/* WhatsApp toggle */}
        <View style={[styles.toggleRow, { backgroundColor: T.surface, borderColor: T.border }]}>
          <View style={{ flex: 1 }}>
            <Text style={[styles.toggleLabel, { color: T.text }]}>Notificar pelo WhatsApp</Text>
            <Text style={[styles.toggleSub, { color: T.textDim }]}>Avisamos o destinatário quando o presente abrir</Text>
          </View>
          <Switch
            value={draft.notifyWhats}
            onValueChange={v => setDraft({ notifyWhats: v })}
            trackColor={{ false: T.surfaceHi, true: T.gold }}
            thumbColor="#FFFFFF"
          />
        </View>

        {draft.notifyWhats && (
          <Field
            label="WhatsApp do destinatário"
            value={draft.recipientPhone}
            onChangeText={v => setDraft({ recipientPhone: v })}
            placeholder="(41) 99999-9999"
            keyboardType="phone-pad"
          />
        )}

        {/* Passcode */}
        <View style={{ marginTop: 18, marginBottom: 10, flexDirection: 'row', alignItems: 'center', gap: 6 }}>
          <IconLock size={12} color={T.goldHi} />
          <Text style={[styles.sectionLabel, { color: T.goldHi }]}>Senha de abertura da Tibox</Text>
        </View>
        <Field
          label="Código de 4 dígitos"
          value={draft.passcode}
          onChangeText={v => setDraft({ passcode: v.replace(/\D/g, '').slice(0, 4) })}
          placeholder="2026"
          keyboardType="numeric"
          maxLength={4}
          icon={<IconLock size={16} color={T.textDim} />}
        />
        <Text style={[styles.hint, { color: T.textMute }]}>
          O destinatário digita essa senha no disco da Tibox para desbloquear o presente.
        </Text>

        {/* Address (physical gifts) */}
        {needsAddress && (
          <>
            <View style={{ marginTop: 18, marginBottom: 10, flexDirection: 'row', alignItems: 'center', gap: 6 }}>
              <IconPin size={12} color={T.goldHi} />
              <Text style={[styles.sectionLabel, { color: T.goldHi }]}>Entrega física selecionada</Text>
            </View>
            <Field
              label="Endereço de entrega"
              value={draft.address}
              onChangeText={v => setDraft({ address: v })}
              placeholder="Rua, número, bairro"
            />
          </>
        )}
      </ScrollView>

      <FooterCTA>
        <GoldButton
          size="lg"
          icon={<IconSparkle size={18} color="#FFFFFF" />}
          onPress={() => router.push('/create/generating')}
        >
          Gerar meu presente com IA
        </GoldButton>
      </FooterCTA>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  stepCount: { fontFamily: 'PlusJakartaSans_600SemiBold', fontSize: 12 },
  headline: { fontFamily: 'PlusJakartaSans_700Bold', fontSize: 26, letterSpacing: -0.6, lineHeight: 30, marginBottom: 8 },
  subline: { fontFamily: 'PlusJakartaSans_400Regular', fontSize: 13, marginBottom: 22 },
  segmented: { flexDirection: 'row', padding: 4, borderRadius: 14, borderWidth: 1, marginBottom: 18 },
  segBtn: { flex: 1, height: 40, alignItems: 'center', justifyContent: 'center', borderRadius: 10 },
  segText: { fontFamily: 'PlusJakartaSans_600SemiBold', fontSize: 13, letterSpacing: -0.1 },
  datePicker: { borderRadius: 18, padding: 16, borderWidth: 1, marginBottom: 18 },
  datePickerHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 },
  datePickerMonth: { fontFamily: 'PlusJakartaSans_600SemiBold', fontSize: 14 },
  dateCell: { paddingVertical: 10, alignItems: 'center', borderRadius: 12 },
  dateMon: { fontFamily: 'PlusJakartaSans_600SemiBold', fontSize: 11, letterSpacing: 0.5 },
  dateNum: { fontFamily: 'PlusJakartaSans_700Bold', fontSize: 18, letterSpacing: -0.3, marginTop: 2 },
  toggleRow: { flexDirection: 'row', alignItems: 'center', gap: 14, padding: 14, borderRadius: 16, borderWidth: 1, marginBottom: 12 },
  toggleLabel: { fontFamily: 'PlusJakartaSans_600SemiBold', fontSize: 14, letterSpacing: -0.2 },
  toggleSub: { fontFamily: 'PlusJakartaSans_400Regular', fontSize: 12, marginTop: 3 },
  sectionLabel: { fontFamily: 'PlusJakartaSans_700Bold', fontSize: 12, textTransform: 'uppercase', letterSpacing: 1.2 },
  hint: { fontFamily: 'PlusJakartaSans_400Regular', fontSize: 11.5, marginTop: -4, marginLeft: 4, lineHeight: 16 },
});
