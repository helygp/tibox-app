import React, { useEffect, useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet,
} from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '@/context/ThemeContext';
import { Badge } from '@/components/ui/Badge';
import { IconGift, IconPlus, IconCalendar, IconChevron } from '@/components/ui/Icons';
import { supabase } from '@/lib/supabase';
import { getGiftsByUser } from '@/lib/gifts';
import type { Gift } from '@/types';

const MOCK_BIRTHDAYS = [
  { name: 'Mariana', initial: 'M', days: 18, hue: '#7AC143' },
  { name: 'Bia',     initial: 'B', days: 24, hue: '#2E6FB5' },
  { name: 'João',    initial: 'J', days: 41, hue: '#2BABE2' },
  { name: 'Ana',     initial: 'A', days: 55, hue: '#EF6B5E' },
];

function statusTone(s: string): 'gold' | 'success' | 'default' {
  if (s === 'draft' || s === 'ready') return 'gold';
  if (s === 'opened') return 'success';
  return 'default';
}

function statusLabel(s: string) {
  const map: Record<string, string> = {
    draft: 'Rascunho', generating: 'Gerando', ready: 'Agendado',
    delivered: 'Entregue', opened: 'Aberto',
  };
  return map[s] ?? s;
}

export default function HomeScreen() {
  const { T } = useTheme();
  const insets = useSafeAreaInsets();
  const [userName, setUserName] = useState('');
  const [gifts, setGifts] = useState<Gift[]>([]);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      const name = data.user?.user_metadata?.full_name ?? data.user?.email ?? 'Você';
      setUserName(name.split(' ')[0]);
    });
  }, []);

  useEffect(() => {
    supabase.auth.getUser().then(async ({ data }) => {
      if (!data.user) return;
      const { data: gs } = await getGiftsByUser(data.user.id);
      if (gs) setGifts(gs as any);
    });
  }, []);

  return (
    <View style={[styles.container, { backgroundColor: T.bg }]}>
      <ScrollView
        contentContainerStyle={{ padding: 20, paddingTop: insets.top + 8, paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={[styles.hiLabel, { color: T.textDim }]}>Olá,</Text>
            <Text style={[styles.hiName, { color: T.text }]}>
              {userName} <Text style={{ color: T.goldHi }}>✦</Text>
            </Text>
          </View>
          <LinearGradient
            colors={['#7AC143', '#2E6FB5']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.avatar}
          >
            <Text style={styles.avatarText}>{userName[0] ?? 'T'}</Text>
          </LinearGradient>
        </View>

        {/* Hero CTA */}
        <TouchableOpacity onPress={() => router.push('/create/step1')} activeOpacity={0.88}>
          <LinearGradient
            colors={['#8FD14F', '#7AC143', '#62A82E']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.heroBanner}
          >
            <View style={styles.heroOrb} />
            <View style={{ position: 'relative' }}>
              <Text style={styles.heroLabel}>NOVO</Text>
              <Text style={styles.heroTitle}>Crie um presente{'\n'}que emociona</Text>
              <View style={styles.heroBottom}>
                <Text style={styles.heroSub}>Miniclipe IA · QR · Entrega</Text>
                <View style={styles.heroPlusBadge}>
                  <IconPlus size={20} color="#7AC143" strokeWidth={2.2} />
                </View>
              </View>
            </View>
          </LinearGradient>
        </TouchableOpacity>

        {/* Sent gifts */}
        <SectionHeader title="Seus presentes" action="Ver todos" />
        <View style={{ gap: 10, marginBottom: 28 }}>
          {gifts.length === 0 ? (
            <View style={[styles.emptyState, { backgroundColor: T.surface, borderColor: T.border }]}>
              <Text style={[styles.emptyText, { color: T.textMute }]}>Nenhum presente ainda. Crie o primeiro!</Text>
            </View>
          ) : (
            gifts.slice(0, 3).map((g) => (
              <View key={g.id} style={[styles.giftRow, { backgroundColor: T.surface, borderColor: T.border }]}>
                <View style={[styles.giftIcon, { backgroundColor: T.surfaceHi }]}>
                  <IconGift size={20} color={T.goldHi} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={[styles.giftName, { color: T.text }]}>Para {g.recipientName}</Text>
                  <Text style={[styles.giftDate, { color: T.textDim }]}>{g.deliveryDate ?? g.createdAt?.split('T')[0]}</Text>
                </View>
                <Badge tone={statusTone(g.status)}>{statusLabel(g.status)}</Badge>
              </View>
            ))
          )}
        </View>

        {/* Birthdays */}
        <SectionHeader title="Aniversários próximos" action="Agenda" onAction={() => router.push('/(tabs)/agenda')} />
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ gap: 12, paddingBottom: 16, paddingHorizontal: 2 }}
        >
          {MOCK_BIRTHDAYS.map((b, i) => (
            <View key={i} style={[styles.bday, { backgroundColor: T.surface, borderColor: T.border }]}>
              <LinearGradient
                colors={[b.hue, b.hue + '99']}
                style={styles.bdayAvatar}
              >
                <Text style={styles.bdayInitial}>{b.initial}</Text>
              </LinearGradient>
              <Text style={[styles.bdayName, { color: T.text }]}>{b.name}</Text>
              <Text style={[styles.bdayDays, { color: T.textDim }]}>em {b.days}d</Text>
            </View>
          ))}
        </ScrollView>
      </ScrollView>
    </View>
  );
}

function SectionHeader({ title, action, onAction }: { title: string; action?: string; onAction?: () => void }) {
  const { T } = useTheme();
  return (
    <View style={styles.sectionHeader}>
      <Text style={[styles.sectionTitle, { color: T.text }]}>{title}</Text>
      {action && (
        <TouchableOpacity onPress={onAction}>
          <Text style={[styles.sectionAction, { color: T.goldHi }]}>{action}</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingBottom: 24 },
  hiLabel: { fontFamily: 'PlusJakartaSans_500Medium', fontSize: 13 },
  hiName: { fontFamily: 'PlusJakartaSans_700Bold', fontSize: 26, letterSpacing: -0.6, marginTop: 2 },
  avatar: { width: 42, height: 42, borderRadius: 21, alignItems: 'center', justifyContent: 'center' },
  avatarText: { fontFamily: 'PlusJakartaSans_700Bold', fontSize: 14, color: '#fff' },
  heroBanner: {
    borderRadius: 24, padding: 20, marginBottom: 28, overflow: 'hidden',
    shadowColor: '#7AC143', shadowOffset: { width: 0, height: 16 }, shadowOpacity: 0.28, shadowRadius: 20, elevation: 10,
  },
  heroOrb: {
    position: 'absolute', right: -30, top: -30, width: 160, height: 160,
    borderRadius: 80, backgroundColor: 'rgba(255,255,255,0.18)',
  },
  heroLabel: { fontFamily: 'PlusJakartaSans_700Bold', fontSize: 11, letterSpacing: 1.4, color: 'rgba(255,255,255,0.7)' },
  heroTitle: { fontFamily: 'PlusJakartaSans_700Bold', fontSize: 26, lineHeight: 29, letterSpacing: -0.6, color: '#fff', marginTop: 6 },
  heroBottom: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 16 },
  heroSub: { fontFamily: 'PlusJakartaSans_500Medium', fontSize: 13, color: 'rgba(255,255,255,0.75)' },
  heroPlusBadge: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#FFFFFF', alignItems: 'center', justifyContent: 'center' },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 },
  sectionTitle: { fontFamily: 'PlusJakartaSans_600SemiBold', fontSize: 14, letterSpacing: -0.1 },
  sectionAction: { fontFamily: 'PlusJakartaSans_600SemiBold', fontSize: 12 },
  giftRow: { flexDirection: 'row', alignItems: 'center', gap: 14, padding: 14, borderRadius: 16, borderWidth: 1 },
  giftIcon: { width: 44, height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  giftName: { fontFamily: 'PlusJakartaSans_600SemiBold', fontSize: 15, letterSpacing: -0.2 },
  giftDate: { fontFamily: 'PlusJakartaSans_400Regular', fontSize: 12, marginTop: 2 },
  emptyState: { padding: 20, borderRadius: 16, borderWidth: 1, alignItems: 'center' },
  emptyText: { fontFamily: 'PlusJakartaSans_500Medium', fontSize: 13 },
  bday: { width: 96, alignItems: 'center', padding: 14, paddingHorizontal: 8, borderRadius: 18, borderWidth: 1 },
  bdayAvatar: { width: 52, height: 52, borderRadius: 26, alignItems: 'center', justifyContent: 'center', marginBottom: 10 },
  bdayInitial: { fontFamily: 'PlusJakartaSans_700Bold', fontSize: 18, color: '#fff' },
  bdayName: { fontFamily: 'PlusJakartaSans_600SemiBold', fontSize: 13 },
  bdayDays: { fontFamily: 'PlusJakartaSans_400Regular', fontSize: 11, marginTop: 2 },
});
