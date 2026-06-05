import React, { useState } from 'react';
import {
  View, Text, TouchableOpacity, ScrollView, StyleSheet, Modal,
} from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '@/context/ThemeContext';
import { useGift } from '@/context/GiftContext';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { StepBar } from '@/components/ui/StepBar';
import { GoldButton } from '@/components/ui/GoldButton';
import { FooterCTA } from '@/components/ui/FooterCTA';
import { Badge } from '@/components/ui/Badge';
import { Field } from '@/components/ui/Field';
import { IconFilm, IconFlower, IconCake, IconWine, IconBag, IconLock, IconCheck, IconPin, IconChevronDown, IconStar } from '@/components/ui/Icons';
import type { GiftType } from '@/types';

const TYPES: Array<{
  id: GiftType; icon: React.ReactNode; name: string; desc: string;
  price: string; badge: string; badgeTone: 'success' | 'gold' | 'soon'; locked?: boolean;
}> = [
  { id: 'digital', icon: <IconFilm />, name: 'Tibox Digital', desc: 'Miniclipe personalizado com IA', price: 'Grátis · Pro disponível', badge: 'Disponível em todo Brasil', badgeTone: 'success' },
  { id: 'flowers', icon: <IconFlower />, name: 'Tibox + Flores', desc: 'Clipe IA + buquê entregue em casa', price: 'A partir de R$ 89,90', badge: 'Disponível em Curitiba, SP, RJ', badgeTone: 'gold' },
  { id: 'cake',    icon: <IconCake />,   name: 'Tibox + Bolo',  desc: 'Clipe IA + bolo artesanal de parceiro local', price: 'A partir de R$ 120,00', badge: 'Disponível em Curitiba', badgeTone: 'gold' },
  { id: 'exp',     icon: <IconWine />,   name: 'Tibox + Experiência', desc: 'Clipe IA + jantar, spa ou experiência local', price: 'A partir de R$ 199,00', badge: 'Em breve na sua cidade', badgeTone: 'soon', locked: true },
  { id: 'item',    icon: <IconBag />,    name: 'Tibox + Presente físico', desc: 'Clipe IA + item personalizado (caneca, quadro)', price: 'A partir de R$ 59,90', badge: 'Entrega nacional', badgeTone: 'success' },
];

export default function Step3Screen() {
  const { T } = useTheme();
  const { draft, setDraft } = useGift();
  const insets = useSafeAreaInsets();
  const [partnerOpen, setPartnerOpen] = useState(false);

  return (
    <View style={[styles.container, { backgroundColor: T.bg }]}>
      <View style={{ paddingTop: insets.top }}>
        <ScreenHeader
          title="Novo presente"
          onBack={() => router.back()}
          right={<Text style={[styles.stepCount, { color: T.textDim }]}>3 / 4</Text>}
        />
        <View style={{ paddingHorizontal: 20, paddingBottom: 18 }}>
          <StepBar step={3} />
        </View>
      </View>

      {/* Location pill */}
      <View style={{ paddingHorizontal: 24, paddingBottom: 16 }}>
        <TouchableOpacity style={[styles.locationPill, { backgroundColor: T.surface, borderColor: T.border }]}>
          <IconPin size={13} color={T.goldHi} />
          <Text style={[styles.locationText, { color: T.textDim }]}>
            Entregas para <Text style={{ color: T.text, fontFamily: 'PlusJakartaSans_600SemiBold' }}>Curitiba, PR</Text>
          </Text>
          <IconChevronDown size={12} color={T.textDim} />
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 140 }}
        showsVerticalScrollIndicator={false}
      >
        <Text style={[styles.headline, { color: T.text }]}>
          Que tipo de{'\n'}presente vai ser?
        </Text>
        <Text style={[styles.subline, { color: T.textDim }]}>
          O clipe IA está incluso em todas as opções.
        </Text>

        <View style={{ gap: 10 }}>
          {TYPES.map(t => {
            const sel = draft.giftType === t.id;
            const locked = !!t.locked;
            return (
              <TouchableOpacity
                key={t.id}
                onPress={() => !locked && setDraft({ giftType: t.id })}
                activeOpacity={locked ? 1 : 0.8}
                style={[
                  styles.typeCard,
                  {
                    backgroundColor: sel ? T.goldSoftBg : T.surface,
                    borderColor: sel ? T.gold : T.border,
                    opacity: locked ? 0.5 : 1,
                  },
                ]}
              >
                {locked && (
                  <View style={[styles.lockBadge, { backgroundColor: T.surfaceHi }]}>
                    <IconLock size={14} color={T.textMute} />
                  </View>
                )}
                <View style={{ flexDirection: 'row', gap: 14, alignItems: 'flex-start' }}>
                  <LinearGradient
                    colors={sel ? ['#8FD14F', '#7AC143', '#62A82E'] : [T.surfaceHi, T.surfaceHi]}
                    style={styles.typeIcon}
                  >
                    {React.cloneElement(t.icon as React.ReactElement<any>, { size: 22, color: sel ? '#FFFFFF' : T.goldHi })}
                  </LinearGradient>
                  <View style={{ flex: 1 }}>
                    <Text style={[styles.typeName, { color: T.text }]}>{t.name}</Text>
                    <Text style={[styles.typeDesc, { color: T.textDim }]}>{t.desc}</Text>
                    <View style={styles.typeBottom}>
                      <Text style={[styles.typePrice, { color: sel ? T.goldHi : T.text }]}>{t.price}</Text>
                      <Badge tone={t.badgeTone}>{t.badge}</Badge>
                    </View>
                  </View>
                </View>
                {sel && (
                  <View style={styles.checkBadge}>
                    <LinearGradient colors={['#8FD14F', '#7AC143']} style={styles.checkGrad}>
                      <IconCheck size={14} color="#FFFFFF" strokeWidth={2.5} />
                    </LinearGradient>
                  </View>
                )}
              </TouchableOpacity>
            );
          })}
        </View>

        <View style={{ marginTop: 18, alignItems: 'center' }}>
          <Text style={[styles.partnerText, { color: T.textDim }]}>
            Quer trazer o Tibox para sua cidade?{'\n'}
          </Text>
          <TouchableOpacity onPress={() => setPartnerOpen(true)}>
            <Text style={[styles.partnerLink, { color: T.goldHi }]}>Seja um parceiro →</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      <FooterCTA>
        <GoldButton onPress={() => router.push('/create/step4a')} disabled={!draft.giftType}>
          Continuar
        </GoldButton>
      </FooterCTA>

      <PartnerModal open={partnerOpen} onClose={() => setPartnerOpen(false)} />
    </View>
  );
}

function PartnerModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { T } = useTheme();
  const [biz, setBiz] = useState('');
  const [city, setCity] = useState('');
  const [type, setType] = useState('');
  const [wa, setWa] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = async () => {
    const { submitPartnerLead } = await import('@/lib/gifts');
    await submitPartnerLead({ businessName: biz, city, serviceType: type, whatsapp: wa });
    setSent(true);
  };

  return (
    <Modal visible={open} transparent animationType="slide" onRequestClose={onClose}>
      <TouchableOpacity style={styles.modalBg} activeOpacity={1} onPress={onClose} />
      <View style={[styles.sheet, { backgroundColor: T.bg2 }]}>
        <View style={[styles.sheetHandle, { backgroundColor: T.borderHi }]} />
        {!sent ? (
          <ScrollView keyboardShouldPersistTaps="handled">
            <Badge tone="gold" icon={<IconStar size={11} color={T.goldHi} />} style={{ alignSelf: 'flex-start', marginBottom: 14 }}>SEJA PARCEIRO</Badge>
            <Text style={[styles.sheetTitle, { color: T.text }]}>Leve o Tibox para sua cidade</Text>
            <Text style={[styles.sheetSub, { color: T.textDim }]}>
              Junte seu negócio local ao presente mais emocionante do Brasil.
            </Text>
            <Field label="Nome do negócio" value={biz} onChangeText={setBiz} placeholder="Floricultura Aroma" />
            <Field label="Cidade" value={city} onChangeText={setCity} placeholder="Curitiba, PR" icon={<IconPin size={16} color={T.textDim} />} />
            <Field label="Tipo de produto / serviço" value={type} onChangeText={setType} placeholder="Flores, bolos, experiências..." />
            <Field label="WhatsApp" value={wa} onChangeText={setWa} placeholder="(41) 99999-9999" keyboardType="phone-pad" />
            <GoldButton onPress={handleSubmit} disabled={!biz || !city || !type || !wa}>
              Quero ser parceiro
            </GoldButton>
          </ScrollView>
        ) : (
          <View style={{ alignItems: 'center', padding: 16 }}>
            <View style={[styles.successIcon, { backgroundColor: T.successBg }]}>
              <IconCheck size={32} color={T.success} strokeWidth={2.4} />
            </View>
            <Text style={[styles.sheetTitle, { color: T.text }]}>Recebido!</Text>
            <Text style={[styles.sheetSub, { color: T.textDim, textAlign: 'center', marginBottom: 22 }]}>
              Nosso time vai te chamar pelo WhatsApp em até 48h.
            </Text>
            <GoldButton onPress={onClose}>Fechar</GoldButton>
          </View>
        )}
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  stepCount: { fontFamily: 'PlusJakartaSans_600SemiBold', fontSize: 12 },
  locationPill: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 12, paddingVertical: 8, borderRadius: 999, borderWidth: 1, alignSelf: 'flex-start' },
  locationText: { fontFamily: 'PlusJakartaSans_500Medium', fontSize: 12 },
  headline: { fontFamily: 'PlusJakartaSans_700Bold', fontSize: 24, letterSpacing: -0.6, lineHeight: 28, marginBottom: 8 },
  subline: { fontFamily: 'PlusJakartaSans_400Regular', fontSize: 13, marginBottom: 20 },
  typeCard: { borderRadius: 18, padding: 14, borderWidth: 1, position: 'relative', overflow: 'hidden' },
  typeIcon: { width: 46, height: 46, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  typeName: { fontFamily: 'PlusJakartaSans_700Bold', fontSize: 15, letterSpacing: -0.2 },
  typeDesc: { fontFamily: 'PlusJakartaSans_400Regular', fontSize: 12.5, marginTop: 3, lineHeight: 18 },
  typeBottom: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 10, gap: 8, flexWrap: 'wrap' },
  typePrice: { fontFamily: 'PlusJakartaSans_700Bold', fontSize: 12 },
  lockBadge: { position: 'absolute', top: 12, right: 12, width: 28, height: 28, borderRadius: 14, alignItems: 'center', justifyContent: 'center', zIndex: 2 },
  checkBadge: { position: 'absolute', top: 14, right: 14 },
  checkGrad: { width: 22, height: 22, borderRadius: 11, alignItems: 'center', justifyContent: 'center' },
  partnerText: { fontFamily: 'PlusJakartaSans_400Regular', fontSize: 12, textAlign: 'center', lineHeight: 18 },
  partnerLink: { fontFamily: 'PlusJakartaSans_600SemiBold', fontSize: 12, textDecorationLine: 'underline' },
  // Modal / Sheet
  modalBg: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)' },
  sheet: { borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 20, paddingBottom: 36, maxHeight: '85%' },
  sheetHandle: { width: 36, height: 4, borderRadius: 2, alignSelf: 'center', marginBottom: 16 },
  sheetTitle: { fontFamily: 'PlusJakartaSans_700Bold', fontSize: 24, letterSpacing: -0.6, lineHeight: 28, marginBottom: 8 },
  sheetSub: { fontFamily: 'PlusJakartaSans_400Regular', fontSize: 13, lineHeight: 19, marginBottom: 22 },
  successIcon: { width: 64, height: 64, borderRadius: 32, alignItems: 'center', justifyContent: 'center', marginBottom: 18 },
});
