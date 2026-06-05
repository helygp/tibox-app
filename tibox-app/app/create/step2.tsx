import React, { useState } from 'react';
import {
  View, Text, TouchableOpacity, ScrollView, StyleSheet, Alert, Image,
} from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as ImagePicker from 'expo-image-picker';
import { useTheme } from '@/context/ThemeContext';
import { useGift } from '@/context/GiftContext';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { StepBar } from '@/components/ui/StepBar';
import { GoldButton } from '@/components/ui/GoldButton';
import { GhostButton } from '@/components/ui/GhostButton';
import { FooterCTA } from '@/components/ui/FooterCTA';
import { IconCamera, IconImage, IconPlus, IconSparkle } from '@/components/ui/Icons';

const MAX_PHOTOS = 9;

export default function Step2Screen() {
  const { T } = useTheme();
  const { draft, setDraft } = useGift();
  const insets = useSafeAreaInsets();
  const [photos, setPhotos] = useState<string[]>(draft.photoUris ?? []);

  const addPhotos = async (mode: 'camera' | 'gallery') => {
    const perm = mode === 'camera'
      ? await ImagePicker.requestCameraPermissionsAsync()
      : await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (perm.status !== 'granted') {
      Alert.alert('Permissão necessária', 'Ative o acesso nas configurações.');
      return;
    }

    const result = mode === 'camera'
      ? await ImagePicker.launchCameraAsync({ allowsEditing: true, aspect: [1, 1], quality: 0.8 })
      : await ImagePicker.launchImageLibraryAsync({
          mediaTypes: ['images'],
          allowsMultipleSelection: true,
          selectionLimit: MAX_PHOTOS - photos.length,
          quality: 0.8,
        });

    if (!result.canceled) {
      const uris = result.assets.map(a => a.uri);
      const updated = [...photos, ...uris].slice(0, MAX_PHOTOS);
      setPhotos(updated);
      setDraft({ photoUris: updated, photoCount: updated.length });
    }
  };

  const removePhoto = (idx: number) => {
    const updated = photos.filter((_, i) => i !== idx);
    setPhotos(updated);
    setDraft({ photoUris: updated, photoCount: updated.length });
  };

  return (
    <View style={[styles.container, { backgroundColor: T.bg }]}>
      <View style={{ paddingTop: insets.top }}>
        <ScreenHeader
          title="Novo presente"
          onBack={() => router.back()}
          right={<Text style={[styles.stepCount, { color: T.textDim }]}>2 / 4</Text>}
        />
        <View style={{ paddingHorizontal: 20, paddingBottom: 24 }}>
          <StepBar step={2} />
        </View>
      </View>

      <ScrollView
        contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 120 }}
        showsVerticalScrollIndicator={false}
      >
        <Text style={[styles.headline, { color: T.text }]}>
          Suas fotos{'\n'}contam a história
        </Text>
        <Text style={[styles.subline, { color: T.textDim }]}>
          Adicione até {MAX_PHOTOS} fotos ou um vídeo curto.
        </Text>

        {/* 3x3 photo grid */}
        <View style={styles.grid}>
          {Array.from({ length: MAX_PHOTOS }).map((_, i) => {
            const uri = photos[i];
            return (
              <TouchableOpacity
                key={i}
                onLongPress={uri ? () => removePhoto(i) : undefined}
                onPress={!uri ? () => addPhotos('gallery') : undefined}
                style={[
                  styles.cell,
                  {
                    backgroundColor: uri
                      ? 'transparent'
                      : T.surface,
                    borderColor: T.border,
                    borderStyle: uri ? 'solid' : 'dashed',
                  },
                ]}
              >
                {uri ? (
                  <Image source={{ uri }} style={styles.cellImage} />
                ) : (
                  <IconPlus size={20} color={T.textMute} />
                )}
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Tip */}
        <View style={[styles.tip, { backgroundColor: T.goldSoftBg, borderColor: T.goldSoftBorder }]}>
          <IconSparkle size={14} color={T.goldHi} />
          <Text style={[styles.tipText, { color: T.goldHi }]}>
            Quanto mais fotos, mais rico o clipe. {photos.length}/{MAX_PHOTOS} adicionadas.
          </Text>
        </View>

        <View style={{ gap: 10 }}>
          <GhostButton onPress={() => addPhotos('camera')} icon={<IconCamera size={18} color={T.text} />}>
            Tirar foto agora
          </GhostButton>
          <GhostButton onPress={() => addPhotos('gallery')} icon={<IconImage size={18} color={T.text} />}>
            Escolher da galeria
          </GhostButton>
        </View>
      </ScrollView>

      <FooterCTA>
        <GoldButton onPress={() => router.push('/create/step3')} disabled={photos.length === 0}>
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
  subline: { fontFamily: 'PlusJakartaSans_400Regular', fontSize: 14, marginBottom: 24 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 18 },
  cell: {
    width: '30.5%', aspectRatio: 1, borderRadius: 12,
    borderWidth: 1, alignItems: 'center', justifyContent: 'center',
    overflow: 'hidden',
  },
  cellImage: { width: '100%', height: '100%', borderRadius: 12 },
  tip: { flexDirection: 'row', alignItems: 'center', gap: 8, padding: 10, paddingHorizontal: 14, borderRadius: 12, borderWidth: 1, marginBottom: 18 },
  tipText: { fontFamily: 'PlusJakartaSans_500Medium', fontSize: 12, flex: 1 },
});
