import React from 'react';
import { Tabs } from 'expo-router';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '@/context/ThemeContext';
import {
  IconHome, IconPlus, IconCalendar, IconUser,
} from '@/components/ui/Icons';
type BottomTabBarProps = {
  state: { index: number; routes: Array<{ name: string; key: string }> };
  navigation: { navigate: (name: string) => void };
  descriptors: Record<string, unknown>;
};

function TiboxTabBar({ state, descriptors, navigation }: BottomTabBarProps) {
  const { T } = useTheme();
  const insets = useSafeAreaInsets();

  const tabs = [
    { name: 'index', label: 'Início', Icon: IconHome },
    { name: 'create-tab', label: 'Criar', Icon: IconPlus, primary: true },
    { name: 'agenda', label: 'Agenda', Icon: IconCalendar },
    { name: 'profile', label: 'Perfil', Icon: IconUser },
  ];

  return (
    <View
      style={[
        styles.barOuter,
        {
          paddingBottom: Math.max(insets.bottom, 14),
          backgroundColor: T.bg,
        },
      ]}
    >
      <View style={[styles.barInner, { backgroundColor: T.navBg, borderColor: T.border }]}>
        {tabs.map((tab, index) => {
          const routeIndex = state.routes.findIndex((r: { name: string }) =>
            tab.name === 'create-tab' ? r.name === 'index' : r.name === tab.name
          );
          const focused = state.index === routeIndex;
          const { Icon } = tab;

          if (tab.primary) {
            return (
              <TouchableOpacity
                key={tab.name}
                onPress={() => navigation.navigate('create/step1')}
                style={styles.tabBtn}
                accessibilityLabel="Criar presente"
              >
                <LinearGradient
                  colors={['#8FD14F', '#7AC143', '#62A82E']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.primaryBtn}
                >
                  <Icon size={20} color="#FFFFFF" strokeWidth={2.2} />
                </LinearGradient>
                <Text style={[styles.tabLabel, { color: T.goldHi }]}>{tab.label}</Text>
              </TouchableOpacity>
            );
          }

          const color = focused ? T.text : T.textMute;
          const route = state.routes.find((r: { name: string }) => r.name === tab.name);

          return (
            <TouchableOpacity
              key={tab.name}
              onPress={() => route && navigation.navigate(route.name)}
              style={styles.tabBtn}
              accessibilityLabel={tab.label}
            >
              <Icon size={22} color={color} />
              <Text style={[styles.tabLabel, { color }]}>{tab.label}</Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

export default function TabsLayout() {
  return (
    <Tabs
      tabBar={(props) => <TiboxTabBar {...props} />}
      screenOptions={{ headerShown: false }}
    >
      <Tabs.Screen name="index" />
      <Tabs.Screen name="agenda" />
      <Tabs.Screen name="profile" />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  barOuter: {
    paddingHorizontal: 14,
    paddingTop: 8,
  },
  barInner: {
    flexDirection: 'row',
    borderRadius: 22,
    borderWidth: 1,
    padding: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 6,
  },
  tabBtn: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 6,
    gap: 3,
  },
  tabLabel: {
    fontFamily: 'PlusJakartaSans_500Medium',
    fontSize: 10,
    letterSpacing: 0.2,
  },
  primaryBtn: {
    width: 40, height: 40, borderRadius: 12,
    alignItems: 'center', justifyContent: 'center',
    shadowColor: '#7AC143',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 9,
    elevation: 8,
  },
});
