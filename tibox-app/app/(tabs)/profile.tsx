import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '@/context/ThemeContext';
import { IconSparkle, IconWhats, IconStar, IconLayers, IconChevron, IconSun, IconMoon } from '@/components/ui/Icons';
import { supabase } from '@/lib/supabase';
import { signOut } from '@/lib/auth';

export default function ProfileScreen() {
  const { T, theme, setTheme } = useTheme();
  const insets = useSafeAreaInsets();
  const [profile, setProfile] = useState<{ name: string; email: string; plan: string }>({
    name: '', email: '', plan: 'Free',
  });

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      const u = data.user;
      if (!u) return;
      setProfile({
        name: u.user_metadata?.full_name ?? u.email ?? 'Usuário',
        email: u.email ?? '',
        plan: 'Free',
      });
    });
  }, []);

  const stats = [
    { v: '0', l: 'Presentes' },
    { v: '0', l: 'Pessoas' },
    { v: profile.plan, l: 'Plano' },
  ];

  const items = [
    { icon: <IconSparkle size={18} color="#FFFFFF" />, title: 'Upgrade para Pro', sub: 'HD, sem marca, ilimitado', route: '/upgrade', gold: true },
    { icon: <IconWhats size={18} color={T.goldHi} />, title: 'Conectar WhatsApp', sub: null },
    { icon: <IconStar size={18} color={T.goldHi} />, title: 'Ser parceiro local', sub: 'Adicione seu negócio' },
    { icon: <IconLayers size={18} color={T.goldHi} />, title: 'Histórico completo', sub: null },
  ];

  const handleLogout = () => {
    Alert.alert('Sair', 'Deseja sair da sua conta?', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Sair', style: 'destructive', onPress: async () => {
        await signOut();
        router.replace('/(auth)');
      }},
    ]);
  };

  return (
    <View style={[styles.container, { backgroundColor: T.bg }]}>
      <ScrollView
        contentContainerStyle={{ padding: 20, paddingTop: insets.top + 8, paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Profile header */}
        <View style={styles.profileHeader}>
          <LinearGradient
            colors={['#7AC143', '#2E6FB5']}
            style={styles.bigAvatar}
          >
            <Text style={styles.bigAvatarText}>{profile.name[0]?.toUpperCase() ?? 'T'}</Text>
          </LinearGradient>
          <View style={{ flex: 1 }}>
            <Text style={[styles.profileName, { color: T.text }]}>{profile.name}</Text>
            <Text style={[styles.profileEmail, { color: T.textDim }]}>{profile.email}</Text>
          </View>
        </View>

        {/* Stats */}
        <View style={styles.statsRow}>
          {stats.map(s => (
            <View key={s.l} style={[styles.statCard, { backgroundColor: T.surface, borderColor: T.border }]}>
              <Text style={[styles.statValue, { color: s.l === 'Plano' ? T.goldHi : T.text }]}>{s.v}</Text>
              <Text style={[styles.statLabel, { color: T.textDim }]}>{s.l}</Text>
            </View>
          ))}
        </View>

        {/* Theme toggle */}
        <View style={[styles.themeRow, { backgroundColor: T.surface, borderColor: T.border }]}>
          <Text style={[styles.themeLabel, { color: T.text }]}>Tema</Text>
          <View style={styles.themePills}>
            {(['light', 'dark'] as const).map(m => (
              <TouchableOpacity
                key={m}
                onPress={() => setTheme(m)}
                style={[
                  styles.themePill,
                  { backgroundColor: theme === m ? 'rgba(122,193,67,0.15)' : 'transparent' },
                ]}
              >
                {m === 'light'
                  ? <IconSun size={14} color={theme === m ? T.goldHi : T.textDim} />
                  : <IconMoon size={14} color={theme === m ? T.goldHi : T.textDim} />
                }
                <Text style={[styles.themePillLabel, { color: theme === m ? T.goldHi : T.textDim }]}>
                  {m === 'light' ? 'Claro' : 'Escuro'}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Menu items */}
        <View style={{ gap: 10 }}>
          {items.map((it, i) => (
            <TouchableOpacity
              key={i}
              onPress={() => it.route && router.push(it.route as any)}
              style={[
                styles.menuItem,
                {
                  backgroundColor: it.gold ? 'rgba(122,193,67,0.08)' : T.surface,
                  borderColor: it.gold ? 'rgba(122,193,67,0.25)' : T.border,
                },
              ]}
            >
              <LinearGradient
                colors={it.gold ? ['#8FD14F', '#7AC143', '#62A82E'] : [T.surfaceHi, T.surfaceHi]}
                style={styles.menuIcon}
              >
                {it.icon}
              </LinearGradient>
              <View style={{ flex: 1 }}>
                <Text style={[styles.menuTitle, { color: T.text }]}>{it.title}</Text>
                {it.sub && <Text style={[styles.menuSub, { color: T.textDim }]}>{it.sub}</Text>}
              </View>
              <IconChevron size={16} color={T.textMute} />
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity onPress={handleLogout} style={styles.logoutBtn}>
          <Text style={[styles.logoutText, { color: T.textMute }]}>Sair da conta</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  profileHeader: { flexDirection: 'row', alignItems: 'center', gap: 14, marginBottom: 22 },
  bigAvatar: { width: 62, height: 62, borderRadius: 31, alignItems: 'center', justifyContent: 'center' },
  bigAvatarText: { fontFamily: 'PlusJakartaSans_700Bold', fontSize: 22, color: '#fff' },
  profileName: { fontFamily: 'PlusJakartaSans_700Bold', fontSize: 20, letterSpacing: -0.4 },
  profileEmail: { fontFamily: 'PlusJakartaSans_400Regular', fontSize: 13, marginTop: 2 },
  statsRow: { flexDirection: 'row', gap: 10, marginBottom: 16 },
  statCard: { flex: 1, padding: 14, borderRadius: 16, borderWidth: 1, alignItems: 'center' },
  statValue: { fontFamily: 'PlusJakartaSans_700Bold', fontSize: 22, letterSpacing: -0.4 },
  statLabel: { fontFamily: 'PlusJakartaSans_400Regular', fontSize: 11, marginTop: 4, letterSpacing: 0.4 },
  themeRow: { flexDirection: 'row', alignItems: 'center', padding: 12, borderRadius: 16, borderWidth: 1, marginBottom: 16 },
  themeLabel: { flex: 1, fontFamily: 'PlusJakartaSans_600SemiBold', fontSize: 14, letterSpacing: -0.2 },
  themePills: { flexDirection: 'row', gap: 4 },
  themePill: { flexDirection: 'row', alignItems: 'center', gap: 5, paddingVertical: 6, paddingHorizontal: 10, borderRadius: 999 },
  themePillLabel: { fontFamily: 'PlusJakartaSans_600SemiBold', fontSize: 11, letterSpacing: 0.3 },
  menuItem: { flexDirection: 'row', alignItems: 'center', gap: 14, padding: 14, borderRadius: 16, borderWidth: 1 },
  menuIcon: { width: 38, height: 38, borderRadius: 11, alignItems: 'center', justifyContent: 'center' },
  menuTitle: { fontFamily: 'PlusJakartaSans_600SemiBold', fontSize: 14, letterSpacing: -0.2 },
  menuSub: { fontFamily: 'PlusJakartaSans_400Regular', fontSize: 12, marginTop: 2 },
  logoutBtn: { marginTop: 24, alignItems: 'center', padding: 12 },
  logoutText: { fontFamily: 'PlusJakartaSans_500Medium', fontSize: 13 },
});
