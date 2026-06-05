import React, { useEffect, useState } from 'react';
import { View, Text, Animated, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '@/context/ThemeContext';
import { useGift } from '@/context/GiftContext';
import { LogoMark } from '@/components/ui/LogoMark';
import { IconCheck } from '@/components/ui/Icons';
import { supabase } from '@/lib/supabase';
import { createGift, uploadGiftMedia } from '@/lib/gifts';
import { startVideoGeneration, waitForCompletion } from '@/lib/replicate';
import { updateGiftStatus } from '@/lib/gifts';

const STEPS = [
  'Analisando suas fotos',
  'Compondo a música',
  'Montando o clipe',
];

export default function GeneratingScreen() {
  const { T } = useTheme();
  const { draft, setDraft } = useGift();
  const insets = useSafeAreaInsets();
  const [activeStep, setActiveStep] = useState(0);
  const [giftId, setGiftId] = useState<string | null>(null);
  const spinAnim = React.useRef(new Animated.Value(0)).current;
  const pulseAnim = React.useRef(new Animated.Value(0.6)).current;

  useEffect(() => {
    // Spin animation
    Animated.loop(
      Animated.timing(spinAnim, { toValue: 1, duration: 2000, useNativeDriver: true })
    ).start();
    // Pulse
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, { toValue: 1, duration: 1200, useNativeDriver: true }),
        Animated.timing(pulseAnim, { toValue: 0.6, duration: 1200, useNativeDriver: true }),
      ])
    ).start();
  }, []);

  useEffect(() => {
    generateGift();
  }, []);

  const generateGift = async () => {
    try {
      // Step 0: Analyze photos / create gift record
      setActiveStep(0);
      const { data: user } = await supabase.auth.getUser();
      if (!user.user) { router.replace('/'); return; }

      const { data: gift, error } = await createGift(user.user.id, draft);
      if (error || !gift) { router.back(); return; }
      setGiftId(gift.id);
      setDraft({ ...(draft as any), giftId: gift.id });

      // Upload photos
      let firstImageUrl: string | null = null;
      for (let i = 0; i < (draft.photoUris?.length ?? 0); i++) {
        const url = await uploadGiftMedia(gift.id, draft.photoUris[i], i);
        if (i === 0) firstImageUrl = url;
      }

      // Step 1: Start video generation
      setActiveStep(1);
      let clipUrl: string | null = null;

      if (firstImageUrl && process.env.EXPO_PUBLIC_REPLICATE_TOKEN) {
        try {
          const pred = await startVideoGeneration({
            imageUrl: firstImageUrl,
            mood: draft.mood,
            message: draft.message,
            recipientName: draft.recipientName,
          });

          // Step 2: Wait for completion
          setActiveStep(2);
          clipUrl = await waitForCompletion(pred.id, (step) => {
            // optional progress
          });
        } catch (e) {
          console.warn('Replicate generation failed, continuing without clip:', e);
        }
      } else {
        // Mock: just wait
        await new Promise(r => setTimeout(r, 2000));
        setActiveStep(2);
        await new Promise(r => setTimeout(r, 2000));
      }

      // Update status
      await updateGiftStatus(gift.id, 'ready', clipUrl ?? undefined);

      router.replace({
        pathname: '/create/ready',
        params: { giftId: gift.id, slug: gift.slug, clipUrl: clipUrl ?? '' },
      });
    } catch (e) {
      console.error(e);
      router.back();
    }
  };

  const spin = spinAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return (
    <View style={[styles.container, { backgroundColor: T.bg, paddingTop: insets.top }]}>
      {/* Pulsing aura */}
      <Animated.View
        style={[
          styles.aura,
          { opacity: pulseAnim, transform: [{ scale: pulseAnim }] },
        ]}
      />

      {/* Spinning ring + logo */}
      <View style={styles.spinnerWrapper}>
        <Animated.View style={[styles.outerRing, { transform: [{ rotate: spin }], borderColor: T.gold }]} />
        <Animated.View style={[styles.innerRing, { borderColor: T.goldSoftBorder }]} />
        <LogoMark size={72} />
      </View>

      <Text style={[styles.title, { color: T.text }]}>Criando algo mágico…</Text>
      <Text style={[styles.subtitle, { color: T.textDim }]}>Pronto em ~60 segundos</Text>

      {/* Steps */}
      <View style={styles.stepsContainer}>
        {STEPS.map((s, i) => {
          const done = i < activeStep;
          const cur = i === activeStep;
          return (
            <View
              key={i}
              style={[
                styles.stepRow,
                {
                  backgroundColor: cur ? T.goldSoftBg : T.surfaceLo,
                  borderColor: cur ? T.goldSoftBorder : T.border,
                },
              ]}
            >
              <View style={[styles.stepDot, {
                backgroundColor: done ? T.success : cur ? T.gold : T.surfaceHi,
              }]}>
                {done ? <IconCheck size={12} color="#FFFFFF" strokeWidth={3} /> : null}
              </View>
              <Text style={[styles.stepText, {
                color: cur ? T.text : done ? T.textDim : T.textMute,
              }]}>
                {s}…
              </Text>
            </View>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 32 },
  aura: {
    position: 'absolute', top: '32%', width: 280, height: 280, borderRadius: 140,
    backgroundColor: 'rgba(122,193,67,0.28)',
  },
  spinnerWrapper: {
    width: 140, height: 140, alignItems: 'center', justifyContent: 'center',
    marginBottom: 50, marginTop: -40,
  },
  outerRing: {
    position: 'absolute', inset: 0 as any,
    width: 140, height: 140, borderRadius: 70,
    borderWidth: 1.5, borderTopColor: 'transparent', borderRightColor: 'transparent',
  },
  innerRing: {
    position: 'absolute',
    width: 120, height: 120, borderRadius: 60,
    borderWidth: 1, borderBottomColor: 'transparent',
  },
  title: { fontFamily: 'PlusJakartaSans_700Bold', fontSize: 22, letterSpacing: -0.5, textAlign: 'center', marginBottom: 6 },
  subtitle: { fontFamily: 'PlusJakartaSans_400Regular', fontSize: 13, marginBottom: 30 },
  stepsContainer: { width: '100%', maxWidth: 320, gap: 12 },
  stepRow: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12, paddingHorizontal: 16, borderRadius: 14, borderWidth: 1 },
  stepDot: { width: 22, height: 22, borderRadius: 11, alignItems: 'center', justifyContent: 'center' },
  stepText: { fontFamily: 'PlusJakartaSans_500Medium', fontSize: 14 },
});
