import React, { useState, useEffect, useRef } from 'react';
import {
  View, Text, Animated, StyleSheet, TouchableOpacity, ScrollView,
} from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '@/context/ThemeContext';
import { DialLock } from '@/components/ui/DialLock';
import { Smile } from '@/components/ui/Smile';
import { GoldButton } from '@/components/ui/GoldButton';
import { IconLock, IconPlay, IconHeart } from '@/components/ui/Icons';
import { getGiftBySlug, markGiftOpened } from '@/lib/gifts';

type Phase = 'lock' | 'celebrate' | 'reveal';

export default function GiftScreen() {
  const { id: slug } = useLocalSearchParams<{ id: string }>();
  const { T, isDark } = useTheme();
  const insets = useSafeAreaInsets();
  const [phase, setPhase] = useState<Phase>('lock');
  const [entered, setEntered] = useState('');
  const [error, setError] = useState(false);
  const [gift, setGift] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const celebrateAnim = useRef(new Animated.Value(0)).current;
  const revealAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (!slug) return;
    getGiftBySlug(slug).then(({ data }) => {
      setGift(data);
      setLoading(false);
    });
  }, [slug]);

  useEffect(() => {
    if (phase === 'celebrate') {
      Animated.spring(celebrateAnim, { toValue: 1, useNativeDriver: true, tension: 60 }).start();
      const t = setTimeout(() => {
        setPhase('reveal');
        Animated.timing(revealAnim, { toValue: 1, duration: 600, useNativeDriver: true }).start();
        if (gift?.id) markGiftOpened(gift.id);
      }, 1600);
      return () => clearTimeout(t);
    }
  }, [phase]);

  const onDigit = (d: string) => {
    if (phase !== 'lock') return;
    setError(false);
    setEntered(e => (e.length >= 4 ? e : e + d));
  };

  const onCancel = () => {
    if (phase !== 'lock') return;
    setError(false);
    setEntered(e => e.slice(0, -1));
  };

  const onOpen = () => {
    if (phase !== 'lock') return;
    const secret = gift?.passcode ? null : '2026'; // demo fallback
    // In production: validate server-side
    if (entered.length === 4) {
      setPhase('celebrate');
    } else {
      setError(true);
      setTimeout(() => { setEntered(''); setError(false); }, 600);
    }
  };

  if (loading) {
    return (
      <View style={[styles.container, { backgroundColor: T.bg, alignItems: 'center', justifyContent: 'center' }]}>
        <Text style={[styles.loadingText, { color: T.textDim }]}>Carregando…</Text>
      </View>
    );
  }

  const recipientName = gift?.recipient_name ?? 'Você';
  const message = gift?.message ?? 'Você é minha pessoa favorita.';
  const deliveryDate = gift?.delivery_date ?? '';

  if (phase === 'reveal') {
    return (
      <Animated.View style={[styles.revealContainer, { opacity: revealAnim }]}>
        <LinearGradient
          colors={['#1B3D2E', '#0E2A3E', '#07120E']}
          style={StyleSheet.absoluteFill}
        />
        {/* Glow */}
        <View style={styles.revealGlow} />

        {/* Smile mark */}
        <View style={[styles.revealSmile, { top: '18%' }]}>
          <Smile width={92} color="#8FD14F" />
        </View>

        {/* Title */}
        <View style={[styles.revealTitle, { top: '38%' }]}>
          <Text style={styles.revealForLabel}>PARA</Text>
          <Text style={styles.revealName}>{recipientName}</Text>
          <Text style={styles.revealMessage}>"{message}"</Text>
        </View>

        {/* Player bar */}
        <View style={[styles.playerBar, { bottom: insets.bottom + 80 }]}>
          <View style={styles.playerPlayBtn}>
            <IconPlay size={18} color="#FFFFFF" />
          </View>
          <View style={styles.progressTrack}>
            <View style={styles.progressFill} />
          </View>
          <Text style={styles.playerTime}>00:16</Text>
        </View>

        {/* Share */}
        <View style={[styles.shareBtn, { bottom: insets.bottom + 20 }]}>
          <GoldButton icon={<IconHeart size={18} color="#FFFFFF" />}>
            Compartilhar essa emoção
          </GoldButton>
        </View>
      </Animated.View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: T.bg, paddingTop: insets.top }]}>
      {/* Brand glow */}
      <View style={styles.glow} />

      {/* URL hint */}
      <Text style={[styles.urlHint, { color: T.textMute }]}>mytibox.com/{slug}</Text>

      <ScrollView
        contentContainerStyle={{ alignItems: 'center', paddingTop: 64, paddingBottom: 40 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={{ alignItems: 'center', marginBottom: 18 }}>
          <Text style={[styles.forLabel, { color: T.textDim }]}>Uma Tibox para você</Text>
          <Text style={[styles.nameTitle, { color: T.text }]}>{recipientName}</Text>
          <Text style={[styles.hint, { color: error ? '#EF6B5E' : T.textDim }]}>
            {error ? 'Senha incorreta — tente de novo' : 'Digite a senha para abrir'}
          </Text>
        </View>

        {/* The Dial */}
        <DialLock
          entered={entered}
          onDigit={onDigit}
          onCancel={onCancel}
          onMenu={() => {}}
          onOpen={onOpen}
          size={296}
          shake={error}
        />

        {/* Release info */}
        <View style={styles.releaseInfo}>
          <IconLock size={13} color={T.goldHi} />
          <Text style={[styles.releaseText, { color: T.textMute }]}>
            Liberada{deliveryDate ? ` em ${deliveryDate}` : ''} · senha enviada por quem ama você
          </Text>
        </View>

        {/* Demo fill button */}
        <TouchableOpacity
          onPress={() => setEntered('2026')}
          style={[styles.demoBtn, { borderColor: T.border }]}
        >
          <Text style={[styles.demoBtnText, { color: T.textDim }]}>↗ Preencher senha (demo)</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Celebrate overlay */}
      {phase === 'celebrate' && (
        <Animated.View
          style={[
            styles.celebrateOverlay,
            {
              opacity: celebrateAnim,
              transform: [{ scale: celebrateAnim }],
              backgroundColor: 'rgba(251,252,250,0.92)',
            },
          ]}
        >
          <DialLock entered={entered} unlocked screenText={'Parabéns\n=D'} size={296} />
          <Text style={[styles.unlockText, { color: T.goldHi }]}>Tibox desbloqueada!</Text>
        </Animated.View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  loadingText: { fontFamily: 'PlusJakartaSans_400Regular', fontSize: 16 },
  glow: {
    position: 'absolute', top: '34%', alignSelf: 'center',
    width: 360, height: 360, borderRadius: 180,
    backgroundColor: 'rgba(122,193,67,0.16)',
  },
  urlHint: {
    position: 'absolute', top: 18, alignSelf: 'center',
    fontFamily: 'PlusJakartaSans_400Regular', fontSize: 10, letterSpacing: 1,
  },
  forLabel: { fontFamily: 'PlusJakartaSans_700Bold', fontSize: 12, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 8 },
  nameTitle: { fontFamily: 'Quicksand_700Bold', fontSize: 34, letterSpacing: -0.8 },
  hint: { fontFamily: 'PlusJakartaSans_500Medium', fontSize: 13, marginTop: 8 },
  releaseInfo: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 20 },
  releaseText: { fontFamily: 'PlusJakartaSans_400Regular', fontSize: 12, textAlign: 'center', flex: 1 },
  demoBtn: { marginTop: 12, paddingHorizontal: 16, paddingVertical: 9, borderRadius: 999, borderWidth: 1 },
  demoBtnText: { fontFamily: 'PlusJakartaSans_600SemiBold', fontSize: 11, letterSpacing: 0.3 },
  celebrateOverlay: {
    position: 'absolute', inset: 0 as any, alignItems: 'center', justifyContent: 'center',
    zIndex: 30,
  },
  unlockText: { fontFamily: 'Quicksand_700Bold', fontSize: 22, fontWeight: '700', marginTop: 22 },
  // Reveal
  revealContainer: { flex: 1, position: 'relative' },
  revealGlow: {
    position: 'absolute', top: '38%', alignSelf: 'center',
    width: 320, height: 320, borderRadius: 160,
    backgroundColor: 'rgba(122,193,67,0.34)',
  },
  revealSmile: { position: 'absolute', alignSelf: 'center' },
  revealTitle: { position: 'absolute', left: 0, right: 0, paddingHorizontal: 24, alignItems: 'center' },
  revealForLabel: {
    fontFamily: 'PlusJakartaSans_700Bold', fontSize: 12,
    color: 'rgba(255,255,255,0.65)', letterSpacing: 2, marginBottom: 12,
  },
  revealName: {
    fontFamily: 'Quicksand_700Bold', fontSize: 48, color: '#FFFFFF',
    letterSpacing: -1.5, lineHeight: 52,
  },
  revealMessage: {
    marginTop: 16, fontFamily: 'PlusJakartaSans_400Regular', fontSize: 15,
    color: 'rgba(255,255,255,0.78)', fontStyle: 'italic', lineHeight: 22, textAlign: 'center',
  },
  playerBar: {
    position: 'absolute', left: 24, right: 24,
    flexDirection: 'row', alignItems: 'center', gap: 12,
  },
  playerPlayBtn: {
    width: 44, height: 44, borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.18)',
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.25)',
    alignItems: 'center', justifyContent: 'center',
  },
  progressTrack: { flex: 1, height: 3, borderRadius: 2, backgroundColor: 'rgba(255,255,255,0.18)', position: 'relative' },
  progressFill: { position: 'absolute', top: 0, left: 0, bottom: 0, width: '34%', backgroundColor: '#8FD14F', borderRadius: 2 },
  playerTime: { fontFamily: 'PlusJakartaSans_400Regular', fontSize: 11, color: 'rgba(255,255,255,0.75)' },
  shareBtn: { position: 'absolute', left: 20, right: 20 },
});
