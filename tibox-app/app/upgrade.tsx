import React from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet, Alert,
} from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '@/context/ThemeContext';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { GoldButton } from '@/components/ui/GoldButton';
import { FooterCTA } from '@/components/ui/FooterCTA';
import { Badge } from '@/components/ui/Badge';
import { IconSparkle } from '@/components/ui/Icons';

const ROWS = [
  ['Presentes por mês',      '1',        'Ilimitados'],
  ['Marca Tibox no clipe',   'Sim',      'Sem marca'],
  ['Resolução',              'Padrão',   'Full HD'],
  ['Agendamento',            '—',        'Datas futuras'],
  ['Notificação WhatsApp',   '—',        'Incluída'],
  ['Trilhas exclusivas',     '—',        'Acervo Pro'],
];

export default function UpgradeScreen() {
  const { T } = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { backgroundColor: T.bg }]}>
      <View style={{ paddingTop: insets.top }}>
        <ScreenHeader
          onBack={() => router.back()}
          right={
            <TouchableOpacity onPress={() => router.back()}>
              <Text style={[styles.skipText, { color: T.textDim }]}>Pular</Text>
            </TouchableOpacity>
          }
        />
      </View>

      <ScrollView
        contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 140 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={{ alignItems: 'center', marginBottom: 28 }}>
          <Badge tone="gold" icon={<IconSparkle size={11} color={T.goldHi} />} style={{ marginBottom: 14 }}>
            TIBOX PRO
          </Badge>
          <Text style={[styles.headline, { color: T.text }]}>
            Presentes sem{'\n'}limites.
          </Text>
          <Text style={[styles.subline, { color: T.textDim }]}>
            Crie quantos quiser, em HD, sem marca e com agendamento.
          </Text>
        </View>

        {/* Compare table */}
        <View style={[styles.table, { backgroundColor: T.surface, borderColor: T.border }]}>
          <View style={[styles.tableHeader, { borderColor: T.border }]}>
            <View style={{ flex: 1.5 }} />
            <Text style={[styles.colFree, { color: T.textDim }]}>Free</Text>
            <Text style={[styles.colPro, { color: T.goldHi }]}>Pro</Text>
          </View>
          {ROWS.map((r, i) => (
            <View
              key={i}
              style={[
                styles.tableRow,
                {
                  borderBottomColor: T.border,
                  borderBottomWidth: i < ROWS.length - 1 ? 1 : 0,
                },
              ]}
            >
              <Text style={[styles.rowLabel, { color: T.text, flex: 1.5 }]}>{r[0]}</Text>
              <Text style={[styles.rowFree, { color: T.textDim }]}>{r[1]}</Text>
              <Text style={[styles.rowPro, { color: T.text }]}>{r[2]}</Text>
            </View>
          ))}
        </View>

        {/* Price */}
        <View style={{ marginTop: 22, alignItems: 'center' }}>
          <Text style={[styles.priceLabel, { color: T.textDim }]}>Apenas</Text>
          <Text style={[styles.price, { color: T.text }]}>
            R$ 19<Text style={{ fontSize: 22, color: T.textDim }}>,90</Text>
            <Text style={{ fontSize: 14, color: T.textDim, fontWeight: '500' }}> / mês</Text>
          </Text>
          <Text style={[styles.priceNote, { color: T.textMute }]}>Cancele quando quiser</Text>
        </View>
      </ScrollView>

      <FooterCTA>
        <GoldButton
          size="lg"
          icon={<IconSparkle size={18} color="#FFFFFF" />}
          onPress={() => Alert.alert('Em breve', 'Assinatura Pro em breve!')}
        >
          Assinar o Pro
        </GoldButton>
      </FooterCTA>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  skipText: { fontFamily: 'PlusJakartaSans_600SemiBold', fontSize: 12 },
  headline: { fontFamily: 'PlusJakartaSans_700Bold', fontSize: 30, letterSpacing: -0.8, lineHeight: 32, textAlign: 'center', marginBottom: 10 },
  subline: { fontFamily: 'PlusJakartaSans_400Regular', fontSize: 14, textAlign: 'center', maxWidth: 280 },
  table: { borderRadius: 22, overflow: 'hidden', borderWidth: 1 },
  tableHeader: { flexDirection: 'row', padding: 14, paddingHorizontal: 16, borderBottomWidth: 1 },
  colFree: { flex: 1, textAlign: 'center', fontFamily: 'PlusJakartaSans_600SemiBold', fontSize: 12, letterSpacing: 1, textTransform: 'uppercase' },
  colPro: { flex: 1, textAlign: 'center', fontFamily: 'PlusJakartaSans_700Bold', fontSize: 12, letterSpacing: 1, textTransform: 'uppercase' },
  tableRow: { flexDirection: 'row', padding: 12, paddingHorizontal: 16, alignItems: 'center' },
  rowLabel: { fontFamily: 'PlusJakartaSans_500Medium', fontSize: 12.5, letterSpacing: -0.1 },
  rowFree: { flex: 1, textAlign: 'center', fontFamily: 'PlusJakartaSans_400Regular', fontSize: 12 },
  rowPro: { flex: 1, textAlign: 'center', fontFamily: 'PlusJakartaSans_600SemiBold', fontSize: 12 },
  priceLabel: { fontFamily: 'PlusJakartaSans_400Regular', fontSize: 13, marginBottom: 4 },
  price: { fontFamily: 'PlusJakartaSans_700Bold', fontSize: 40, letterSpacing: -1.2 },
  priceNote: { fontFamily: 'PlusJakartaSans_400Regular', fontSize: 11, marginTop: 6 },
});
