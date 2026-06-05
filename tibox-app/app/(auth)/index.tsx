import React, { useState } from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet, ScrollView, TextInput, Alert,
  KeyboardAvoidingView, Platform, Animated,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Logo } from '@/components/ui/Logo';
import { LogoMark } from '@/components/ui/LogoMark';
import { GoldButton } from '@/components/ui/GoldButton';
import { GhostButton } from '@/components/ui/GhostButton';
import { useTheme } from '@/context/ThemeContext';
import { signInWithEmail, verifyOtp } from '@/lib/auth';
import Svg, { Path } from 'react-native-svg';

type Step = 'landing' | 'email' | 'otp';

export default function OnboardingScreen() {
  const { T, isDark } = useTheme();
  const insets = useSafeAreaInsets();
  const [step, setStep] = useState<Step>('landing');
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);

  const floatAnim = React.useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(floatAnim, { toValue: -8, duration: 2000, useNativeDriver: true }),
        Animated.timing(floatAnim, { toValue: 0, duration: 2000, useNativeDriver: true }),
      ])
    ).start();
  }, []);

  const handleEmailSubmit = async () => {
    if (!email.trim()) return;
    setLoading(true);
    const { error } = await signInWithEmail(email.trim());
    setLoading(false);
    if (error) {
      Alert.alert('Erro', error.message);
      return;
    }
    setStep('otp');
  };

  const handleOtpVerify = async () => {
    if (otp.length !== 6) return;
    setLoading(true);
    const { error } = await verifyOtp(email.trim(), otp.trim());
    setLoading(false);
    if (error) {
      Alert.alert('Código inválido', 'Verifique o código e tente de novo.');
      return;
    }
    router.replace('/(tabs)');
  };

  const handleGoogleSignIn = async () => {
    // In production: use GoogleSignin to get idToken, then call signInWithGoogle(idToken)
    // For demo, navigate directly
    router.replace('/(tabs)');
  };

  return (
    <View style={[styles.container, { backgroundColor: T.bg }]}>
      {/* Ambient glow */}
      <View style={[styles.glow, { top: '20%' }]} />

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={[styles.scroll, { paddingTop: insets.top + 48, paddingBottom: insets.bottom + 36 }]}
          keyboardShouldPersistTaps="handled"
        >
          {/* Logo section */}
          <View style={styles.logoSection}>
            <Animated.View style={{ transform: [{ translateY: floatAnim }] }}>
              <View style={{ position: 'relative' }}>
                <LogoMark size={96} />
                <View style={[styles.orbitDot, { backgroundColor: T.goldHi }]} />
              </View>
            </Animated.View>

            <View style={{ marginTop: 24 }}>
              <Logo size={42} />
            </View>

            <Text style={[styles.tagline, { color: T.textDim }]}>
              Presentes que emocionam,{'\n'}entregues na{' '}
              <Text style={{ fontStyle: 'italic', color: T.goldHi, fontWeight: '500' }}>hora certa</Text>.
            </Text>
          </View>

          {/* Auth forms */}
          <View style={styles.authSection}>
            {step === 'landing' && (
              <>
                <GoldButton
                  size="lg"
                  onPress={handleGoogleSignIn}
                  icon={<GoogleIcon />}
                >
                  Entrar com Google
                </GoldButton>

                <View style={{ height: 12 }} />

                <GhostButton size="lg" onPress={() => setStep('email')}>
                  Entrar com email
                </GhostButton>
              </>
            )}

            {step === 'email' && (
              <>
                <Text style={[styles.formTitle, { color: T.text }]}>Qual é o seu email?</Text>
                <View style={[styles.inputRow, { backgroundColor: T.surface, borderColor: T.border }]}>
                  <TextInput
                    value={email}
                    onChangeText={setEmail}
                    placeholder="seu@email.com"
                    placeholderTextColor={T.textMute}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    autoFocus
                    style={[styles.textInput, { color: T.text }]}
                  />
                </View>
                <View style={{ height: 12 }} />
                <GoldButton size="lg" onPress={handleEmailSubmit} disabled={!email.trim() || loading}>
                  {loading ? 'Enviando…' : 'Continuar'}
                </GoldButton>
                <View style={{ height: 12 }} />
                <GhostButton size="md" onPress={() => setStep('landing')}>Voltar</GhostButton>
              </>
            )}

            {step === 'otp' && (
              <>
                <Text style={[styles.formTitle, { color: T.text }]}>Código de verificação</Text>
                <Text style={[styles.formSubtitle, { color: T.textDim }]}>
                  Enviamos um código de 6 dígitos para {email}
                </Text>
                <View style={[styles.inputRow, { backgroundColor: T.surface, borderColor: T.border }]}>
                  <TextInput
                    value={otp}
                    onChangeText={setOtp}
                    placeholder="000000"
                    placeholderTextColor={T.textMute}
                    keyboardType="numeric"
                    maxLength={6}
                    autoFocus
                    style={[styles.textInput, { color: T.text, letterSpacing: 8, textAlign: 'center', fontSize: 24 }]}
                  />
                </View>
                <View style={{ height: 12 }} />
                <GoldButton size="lg" onPress={handleOtpVerify} disabled={otp.length !== 6 || loading}>
                  {loading ? 'Verificando…' : 'Entrar'}
                </GoldButton>
                <View style={{ height: 12 }} />
                <GhostButton onPress={() => { setStep('email'); setOtp(''); }}>Reenviar código</GhostButton>
              </>
            )}

            <Text style={[styles.terms, { color: T.textMute }]}>
              Ao continuar, você concorda com os{' '}
              <Text style={{ color: T.textDim, textDecorationLine: 'underline' }}>Termos de Uso</Text>
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

function GoogleIcon() {
  return (
    <Svg width={18} height={18} viewBox="0 0 24 24">
      <Path fill="#FFFFFF" d="M21.6 12.2c0-.7-.1-1.4-.2-2H12v3.9h5.4c-.2 1.3-1 2.3-2 3v2.5h3.3c2-1.8 3-4.5 2.9-7.4z" />
      <Path fill="#FFFFFF" d="M12 22c2.7 0 5-.9 6.7-2.4l-3.3-2.5c-.9.6-2.1 1-3.4 1-2.6 0-4.8-1.8-5.6-4.2H3v2.6A10 10 0 0 0 12 22Z" />
      <Path fill="#FFFFFF" d="M6.4 13.9c-.2-.6-.3-1.3-.3-2s.1-1.4.3-2V7.4H3a10 10 0 0 0 0 9z" />
      <Path fill="#FFFFFF" d="M12 6c1.5 0 2.8.5 3.8 1.5l2.9-2.9A10 10 0 0 0 3 7.4l3.4 2.6C7.2 7.7 9.4 6 12 6Z" />
    </Svg>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  glow: {
    position: 'absolute', alignSelf: 'center',
    width: 320, height: 320, borderRadius: 160,
    backgroundColor: 'rgba(122,193,67,0.22)',
  },
  scroll: {
    flexGrow: 1, paddingHorizontal: 28,
  },
  logoSection: {
    flex: 1, alignItems: 'center', justifyContent: 'center',
    paddingBottom: 40,
  },
  orbitDot: {
    position: 'absolute', width: 10, height: 10, borderRadius: 5,
    top: -4, right: -4,
  },
  tagline: {
    marginTop: 18, textAlign: 'center',
    fontSize: 17, lineHeight: 24,
    fontFamily: 'PlusJakartaSans_400Regular',
    letterSpacing: -0.2,
  },
  authSection: { gap: 0 },
  formTitle: {
    fontFamily: 'PlusJakartaSans_700Bold',
    fontSize: 22, letterSpacing: -0.5,
    marginBottom: 12,
  },
  formSubtitle: {
    fontFamily: 'PlusJakartaSans_400Regular',
    fontSize: 14, lineHeight: 20, marginBottom: 16,
  },
  inputRow: {
    borderRadius: 16, paddingHorizontal: 16, height: 56,
    flexDirection: 'row', alignItems: 'center', borderWidth: 1,
    marginBottom: 0,
  },
  textInput: {
    flex: 1, fontFamily: 'PlusJakartaSans_500Medium',
    fontSize: 16, letterSpacing: -0.2,
  },
  terms: {
    textAlign: 'center', marginTop: 16,
    fontFamily: 'PlusJakartaSans_400Regular', fontSize: 12,
  },
});
