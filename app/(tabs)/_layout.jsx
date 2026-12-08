import { BlurView } from 'expo-blur';
import { Tabs, useRouter } from 'expo-router';
import { House, Search, Settings } from 'lucide-react-native';
import { Image, Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors } from '@/constants/theme';

// The icon and name of each tab, by its file name in app/(tabs)/
const tabs = {
    home: { icon: House, label: 'Home' },
    search: { icon: Search, label: 'Search' },
    settings: { icon: Settings, label: 'Settings' },
};

export default function TabsLayout() {
    return (
        <Tabs tabBar={(props) => <TabBar {...props} />} screenOptions={{ headerShown: false, sceneStyle: { backgroundColor: colors.background } }}>
            <Tabs.Screen name="home" />
            <Tabs.Screen name="search" />
            <Tabs.Screen name="settings" />
        </Tabs>
    );
}

// Our own tab bar: a floating glass pill with the three tabs, and a round start button on the right.
// Both are 64 tall and sit on the same line, and every tab gets the same width.
function TabBar({ state, navigateToTab }) {
    const router = useRouter();
    const insets = useSafeAreaInsets();

    return (
        <View style={[styles.bar, { bottom: insets.bottom + 8 }]}>
            <View style={styles.pill}>
                <Glass />
                {state.routes.map((route, index) => {
                    const Icon = tabs[route.name].icon;
                    const isActive = state.index === index;
                    return (
                        <Pressable
                            key={route.key}
                            onPress={() => navigateToTab(route.key)}
                            accessibilityRole="tab"
                            accessibilityLabel={tabs[route.name].label}
                            accessibilityState={{ selected: isActive }}
                            style={[styles.tab, isActive && styles.tabActive]}
                        >
                            <Icon size={22} color={isActive ? colors.white : colors.textMuted} />
                        </Pressable>
                    );
                })}
            </View>

            <Pressable onPress={() => router.push('/start')} accessibilityRole="button" accessibilityLabel="Start warm-up" style={({ pressed }) => [styles.startButton, pressed && styles.pressed]}>
                <Glass />
                <Image source={require('@/assets/images/logo/logo-white.png')} style={styles.ball} />
            </Pressable>
        </View>
    );
}

// Frosted glass. On Android it shows as see-through dark gray instead of a blur.
function Glass() {
    return <BlurView intensity={80} tint="dark" style={StyleSheet.absoluteFill} />;
}

const styles = StyleSheet.create({
    bar: {
        position: 'absolute',
        left: 16,
        right: 16,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    pill: {
        flex: 1,
        height: 64,
        paddingHorizontal: 8,
        flexDirection: 'row',
        alignItems: 'center',
        overflow: 'hidden', // keeps the glass inside the round corners
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.12)',
        borderRadius: 32,
    },
    tab: {
        flex: 1, // every tab gets the same width
        height: 46,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 23,
    },
    tabActive: {
        backgroundColor: 'rgba(255, 255, 255, 0.14)',
    },
    startButton: {
        width: 64,
        height: 64,
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.12)',
        borderRadius: 32,
    },
    ball: {
        width: 30,
        height: 30,
    },
    pressed: {
        transform: [{ scale: 0.94 }],
    },
});
