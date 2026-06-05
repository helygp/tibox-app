import React from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet, Share, Alert,
} from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import * as Clipboard from 'expo-clipboard';
import { useTheme } from '@/context/ThemeContext';
import { useGift } from '@/context/GiftContext';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { GoldButton } from '@/components/ui/GoldButton';
import { FooterCTA } from '@/components/ui/FooterCTA';
import { Badge } from '@/components/ui/Badge';
import {
  IconCalendar, IconWhats, IconLink, IconQR, IconShare,
  IconPlay, IconFlower, IconCake, IconBag, IconCheck,
} from '@/components/ui/Icons';
import QRCode from 'react-native-qrcode-svg';

const APP_URL = process.env.EXPO_PUBLIC_APP_URL ?? 'https://mytibox.com';

export default function ReadyScreen() {
  const { T } = useTheme();
  const { draft } = useGift();
  const insets = useSafeAreaInsets();
  const { giftId, slug, clipUrl } = useLocalSearchParams<{
    giftId: string; slug: string; clipUrl: string;
  }>();

  const giftUrl = `${APP_URL}/g/${slug}`;
  const physical = ['flowers', 'cake', 'item'].includes(draft.giftType);

  const handleShare = async () => {
    try {
      await Share.share({ message: `Abri uma Tibox para você! ${giftUrl}`, url: giftUrl });
    } catch {}
  };

  const handleCopyLink = async () => {
    await Clipboard.setStringAsync(giftUrl);
    Alert.alert('Link copiado!', giftUrl);
  };

  const handleWhatsApp = () => {
    const msg = `Olá! Criei uma Tibox especial para você 🎁\nAbra aqui: ${giftUrl}`;
    Share.share({ message: msg });
  };

  return (
    <View style={[styles.container, { backgroundColor: T.bg }]}>
      <View style={{ paddingTop: insets.top }}>
        <ScreenHeader title="Presente pronto" onBack={() => router.replace('/(tabs)')} />
      </View>

      <ScrollView
        contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 120 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Preview player */}
        <LinearGradient
          colors={['#16352A', '#0E2438']}
          style={styles.previewPlayer}
        >
          <View style={styles.filmTexture} />
          <View style={styles.glowOverlay} />
          <View style={styles.playCenter}>
            <View style={styles.playBtn}>
              <IconPlay size={28} color="#FFFFFF" />
            </View>
          </View>
          <View style={styles.playerBottom}>
            <View>
              <Text style={styles.playerLabel}>PARA</Text>
              <Text style={styles.playerName}>{draft.recipientName || 'Mariana'}</Text>
            </View>
            <Text style={styles.playerDuration}>00:47</Text>
          </View>
        </LinearGradient>

        {/* Status */}
        <View style={{ alignItems: 'center', marginBottom: 22 }}>
          <Badge tone="gold" icon={<IconCalendar size={11} color={T.goldHi} />}>
            Agendado para {draft.deliveryDate || 'hoje'}
          </Badge>
        </View>

        {/* QR + link */}
        <View style={[styles.qrCard, { backgroundColor: T.surface, borderColor: T.border }]}>
          <View style={styles.qrWrapper}>
            <QRCode value={giftUrl} size={90} />
          </View>
          <View style={{ flex: 1, minWidth: 0 }}>
            <Text style={[styles.linkLabel, { color: T.textDim }]}>Link único</Text>
            <Text style={[styles.linkText, { color: T.text }]}>
              mytibox.com/<Text style={{ color: T.goldHi }}>{slug}</Text>
            </Text>
          </View>
        </View>

        {/* Action tiles */}
        <View style={styles.actionsGrid}>
          <TouchableOpacity onPress={handleWhatsApp} style={[styles.actionTile, { backgroundColor: T.surface, borderColor: T.border }]}>
            <IconWhats size={20} color={T.goldHi} />
            <Text style={[styles.actionLabel, { color: T.text }]}>WhatsApp</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={handleCopyLink} style={[styles.actionTile, { backgroundColor: T.surface, borderColor: T.border }]}>
            <IconLink size={20} color={T.goldHi} />
            <Text style={[styles.actionLabel, { color: T.text }]}>Copiar link</Text>
          </TouchableOpacity>
        </View>
        <TouchableOpacity
          style={[styles.actionTileWide, { backgroundColor: T.surface, borderColor: T.border }]}
          onPress={handleShare}
        >
          <IconQR size={20} color={T.goldHi} />
          <Text style={[styles.actionLabel, { color: T.text }]}>Baixar QR code</Text>
        </TouchableOpacity>

        {/* Physical tracker */}
        {physical && (
          <View style={[styles.tracker, { backgroundColor: T.goldSoftBg, borderColor: T.goldSoftBorder }]}>
            <View style={styles.trackerHeader}>
              <LinearGradient
                colors={['#8FD14F', '#7AC143']}
                style={styles.trackerIcon}
              >
                {draft.giftType === 'flowers' ? <IconFlower size={18} color="#FFFFFF" />
                  : draft.giftType === 'cake' ? <IconCake size={18} color="#FFFFFF" />
                  : <IconBag size={18} color="#FFFFFF" />}
              </LinearGradient>
              <View style={{ flex: 1 }}>
                <Text style={[styles.trackerName, { color: T.text }]}>
                  {draft.giftType === 'flowers' ? 'Buquê Floricultura Aroma'
                    : draft.giftType === 'cake' ? 'Bolo da Padaria Maria'
                    : 'Item personalizado'}
                </Text>
                <Text style={[styles.trackerPartner, { color: T.textDim }]}>Parceiro · Curitiba</Text>
              </View>
              <Badge tone="gold">Confirmado</Badge>
            </View>
            <TrackBar steps={['Pedido', 'Preparo', 'Em rota', 'Entregue']} active={1} />
          </View>
        )}
      </ScrollView>

      <FooterCTA>
        <GoldButton
          icon={<IconShare size={18} color="#FFFFFF" />}
          onPress={() => router.push({ pathname: '/gift/[id]', params: { id: slug } })}
        >
          Ver como o destinatário vai receber
        </GoldButton>
      </FooterCTA>
    </View>
  );
}

function TrackBar({ steps, active }: { steps: string[]; active: number }) {
  const { T } = useTheme();
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
      {steps.map((s, i) => (
        <React.Fragment key={s}>
          <View style={{ alignItems: 'center', gap: 6 }}>
            <View style={[styles.trackDot, {
              backgroundColor: i <= active ? T.gold : T.surfaceHi,
            }]}>
              {i < active ? <IconCheck size={10} color="#FFFFFF" strokeWidth={3} /> : null}
            </View>
            <Text style={{ fontFamily: 'PlusJakartaSans_500Medium', fontSize: 10, color: i <= active ? T.text : T.textMute }}>{s}</Text>
          </View>
          {i < steps.length - 1 && (
            <View style={[styles.trackLine, { backgroundColor: i < active ? T.gold : T.surfaceHi }]} />
          )}
        </React.Fragment>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  previewPlayer: {
    borderRadius: 24, aspectRatio: 9 / 13,
    marginBottom: 18, overflow: 'hidden', position: 'relative',
  },
  filmTexture: {
    position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: 'transparent',
  },
  glowOverlay: {
    position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: 'rgba(122,193,67,0.1)',
  },
  playCenter: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, alignItems: 'center', justifyContent: 'center' },
  playBtn: {
    width: 72, height: 72, borderRadius: 36,
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.3)',
    alignItems: 'center', justifyContent: 'center',
  },
  playerBottom: { position: 'absolute', bottom: 16, left: 16, right: 16, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end' },
  playerLabel: { fontFamily: 'PlusJakartaSans_700Bold', fontSize: 11, color: 'rgba(255,255,255,0.6)', letterSpacing: 1.2 },
  playerName: { fontFamily: 'PlusJakartaSans_700Bold', fontSize: 22, color: '#fff', letterSpacing: -0.4, marginTop: 2 },
  playerDuration: { fontFamily: 'PlusJakartaSans_400Regular', fontSize: 11, color: 'rgba(255,255,255,0.5)' },
  qrCard: { flexDirection: 'row', alignItems: 'center', gap: 16, padding: 18, borderRadius: 20, borderWidth: 1, marginBottom: 16 },
  qrWrapper: { backgroundColor: '#FFFFFF', padding: 6, borderRadius: 10 },
  linkLabel: { fontFamily: 'PlusJakartaSans_600SemiBold', fontSize: 12, textTransform: 'uppercase', letterSpacing: 1 },
  linkText: { fontFamily: 'PlusJakartaSans_400Regular', fontSize: 12, marginTop: 4 },
  actionsGrid: { flexDirection: 'row', gap: 10, marginBottom: 10 },
  actionTile: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, padding: 14, paddingVertical: 14, borderRadius: 14, borderWidth: 1 },
  actionTileWide: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, padding: 14, borderRadius: 14, borderWidth: 1, marginBottom: 10 },
  actionLabel: { fontFamily: 'PlusJakartaSans_600SemiBold', fontSize: 14 },
  tracker: { marginTop: 20, padding: 16, borderRadius: 18, borderWidth: 1 },
  trackerHeader: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 12 },
  trackerIcon: { width: 36, height: 36, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  trackerName: { fontFamily: 'PlusJakartaSans_700Bold', fontSize: 13, letterSpacing: -0.2 },
  trackerPartner: { fontFamily: 'PlusJakartaSans_400Regular', fontSize: 11, marginTop: 2 },
  trackDot: { width: 18, height: 18, borderRadius: 9, alignItems: 'center', justifyContent: 'center' },
  trackLine: { flex: 1, height: 2, borderRadius: 1, marginBottom: 16 },
});
