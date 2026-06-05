import React from 'react';
import { View, Text, TouchableOpacity, Animated, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '@/context/ThemeContext';

interface Props {
  entered?: string;
  screenText?: string;
  unlocked?: boolean;
  onDigit?: (d: string) => void;
  onOpen?: () => void;
  onCancel?: () => void;
  onMenu?: () => void;
  size?: number;
  shake?: boolean;
}

export function DialLock({
  entered = '',
  screenText,
  unlocked = false,
  onDigit,
  onOpen,
  onCancel,
  onMenu,
  size = 296,
  shake = false,
}: Props) {
  const { T } = useTheme();
  const shakeAnim = React.useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    if (shake) {
      Animated.sequence([
        Animated.timing(shakeAnim, { toValue: -8, duration: 50, useNativeDriver: true }),
        Animated.timing(shakeAnim, { toValue: 8, duration: 50, useNativeDriver: true }),
        Animated.timing(shakeAnim, { toValue: -5, duration: 50, useNativeDriver: true }),
        Animated.timing(shakeAnim, { toValue: 5, duration: 50, useNativeDriver: true }),
        Animated.timing(shakeAnim, { toValue: 0, duration: 50, useNativeDriver: true }),
      ]).start();
    }
  }, [shake]);

  const R = size / 2;
  const ringInset = size * 0.13;
  const numR = R - ringInset;
  const btn = size * 0.13;
  const digits = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'];
  const start = -52;
  const sweep = 284;

  const getPos = (angleDeg: number) => {
    const rad = (angleDeg * Math.PI) / 180;
    return {
      x: R + numR * Math.cos(rad) - btn / 2,
      y: R + numR * Math.sin(rad) - btn / 2,
    };
  };

  const menuItems = [
    { a: -106, label: '≡', fn: onMenu },
    { a: -74, label: '✕', fn: onCancel },
  ];

  const display =
    screenText !== undefined
      ? screenText
      : entered
      ? '•'.repeat(entered.length)
      : '— — — —';

  return (
    <Animated.View
      style={{
        width: size,
        height: size,
        position: 'relative',
        transform: [{ translateX: shakeAnim }],
      }}
    >
      {/* Outer ring */}
      <View
        style={{
          position: 'absolute',
          top: 0, left: 0, right: 0, bottom: 0,
          borderRadius: size / 2,
          backgroundColor: '#E7EBE3',
          shadowColor: '#283C1E',
          shadowOffset: { width: 0, height: 18 },
          shadowOpacity: 0.18,
          shadowRadius: 22,
          elevation: 12,
          borderWidth: 1,
          borderColor: 'rgba(0,0,0,0.05)',
        }}
      />

      {/* Menu + Cancel buttons (cyan) */}
      {menuItems.map((item, i) => {
        const pos = getPos(item.a);
        return (
          <TouchableOpacity
            key={i}
            onPress={item.fn}
            style={{
              position: 'absolute',
              left: pos.x,
              top: pos.y,
              width: btn,
              height: btn,
              borderRadius: btn / 2,
              backgroundColor: '#2BABE2',
              alignItems: 'center',
              justifyContent: 'center',
              shadowColor: '#2BABE2',
              shadowOffset: { width: 0, height: 3 },
              shadowOpacity: 0.4,
              shadowRadius: 4,
              elevation: 4,
            }}
          >
            <Text style={{ color: '#fff', fontSize: btn * 0.5, fontWeight: '700' }}>
              {item.label}
            </Text>
          </TouchableOpacity>
        );
      })}

      {/* Number buttons */}
      {digits.map((d, i) => {
        const angle = start + (i / (digits.length - 1)) * sweep;
        const pos = getPos(angle);
        return (
          <TouchableOpacity
            key={d}
            onPress={() => !unlocked && onDigit?.(d)}
            activeOpacity={unlocked ? 1 : 0.7}
            style={{
              position: 'absolute',
              left: pos.x,
              top: pos.y,
              width: btn,
              height: btn,
              borderRadius: btn / 2,
              backgroundColor: '#FFFFFF',
              borderWidth: 1,
              borderColor: 'rgba(0,0,0,0.07)',
              alignItems: 'center',
              justifyContent: 'center',
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.08,
              shadowRadius: 2.5,
              elevation: 2,
            }}
          >
            <Text
              style={{
                fontFamily: 'Quicksand_700Bold',
                fontSize: btn * 0.46,
                color: '#3A3B3D',
              }}
            >
              {d}
            </Text>
          </TouchableOpacity>
        );
      })}

      {/* Center hub */}
      <View
        style={{
          position: 'absolute',
          left: size * 0.5 - size * 0.27,
          top: size * 0.5 - size * 0.27,
          width: size * 0.54,
          height: size * 0.54,
          borderRadius: size * 0.27,
          backgroundColor: '#E4E8E0',
          alignItems: 'center',
          justifyContent: 'center',
          gap: size * 0.014,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.08,
          shadowRadius: 3,
          elevation: 3,
        }}
      >
        <Text
          style={{
            fontFamily: 'Quicksand_700Bold',
            fontSize: size * 0.058,
            color: '#3A3B3D',
            letterSpacing: -0.3,
          }}
        >
          tibox
        </Text>

        {/* Mini display screen */}
        <View
          style={{
            minWidth: size * 0.32,
            paddingHorizontal: size * 0.03,
            paddingVertical: size * 0.022,
            borderRadius: size * 0.03,
            backgroundColor: '#15171A',
            minHeight: size * 0.085,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Text
            style={{
              fontFamily: 'Quicksand_700Bold',
              fontSize: unlocked ? size * 0.058 : size * 0.07,
              color: unlocked ? '#8FD14F' : '#FFFFFF',
              letterSpacing: unlocked ? 0 : 4,
              textAlign: 'center',
            }}
          >
            {display}
          </Text>
        </View>

        {/* Abrir button */}
        <TouchableOpacity
          onPress={!unlocked ? onOpen : undefined}
          activeOpacity={unlocked ? 1 : 0.85}
          style={{ marginTop: size * 0.008 }}
        >
          {unlocked ? (
            <View
              style={{
                paddingHorizontal: size * 0.055,
                paddingVertical: size * 0.018,
                borderRadius: 999,
                backgroundColor: '#cfd6cb',
              }}
            >
              <Text style={{ fontFamily: 'PlusJakartaSans_700Bold', fontSize: size * 0.05, color: '#fff' }}>
                ✓ Abrir
              </Text>
            </View>
          ) : (
            <LinearGradient
              colors={['#8FD14F', '#7AC143', '#62A82E']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={{
                paddingHorizontal: size * 0.055,
                paddingVertical: size * 0.018,
                borderRadius: 999,
                shadowColor: '#7AC143',
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.45,
                shadowRadius: 5,
                elevation: 5,
              }}
            >
              <Text
                style={{
                  fontFamily: 'PlusJakartaSans_700Bold',
                  fontSize: size * 0.05,
                  color: '#FFFFFF',
                }}
              >
                ✓ Abrir
              </Text>
            </LinearGradient>
          )}
        </TouchableOpacity>
      </View>
    </Animated.View>
  );
}
