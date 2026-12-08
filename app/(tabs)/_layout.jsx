import { Ionicons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import { Tabs, useRouter } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors } from '@/constants/theme';

// Icon for a tab: filled with a light pill when active, outline when not
function tabIcon(name) {
    return function TabIcon({ focused, color }) {
        return (
            <View style={[styles.iconPill, focused && styles.iconPillActive]}>
                <Ionicons name={focused ? name : `${name}-outline`} size={22} color={color} />
            </View>
        );
    };
}

// Frosted glass behind the tabs and the start button.
// On Android it shows as see-through dark gray instead of a blur.
function Glass() {
    return <BlurView intensity={80} tint="dark" style={StyleSheet.absoluteFill} />;
}

// A floating glass pill with the tabs, and a round start button on the right
export default function TabsLayout() {
    const router = useRouter();
    const insets = useSafeAreaInsets();
    const bottom = insets.bottom + 8;

    return (
        <View style={styles.screen}>
            <Tabs
                screenOptions={{
                    headerShown: false,
                    tabBarShowLabel: false,
                    tabBarActiveTintColor: colors.white,
                    tabBarInactiveTintColor: colors.textMuted,
                    tabBarStyle: [styles.tabBar, { bottom }],
                    tabBarBackground: Glass,
                    tabBarItemStyle: styles.tabItem,
                    tabBarIconStyle: styles.tabIcon,
                    sceneStyle: { backgroundColor: colors.background },
                }}
            >
                <Tabs.Screen name="home" options={{ title: 'Home', tabBarIcon: tabIcon('home') }} />
                <Tabs.Screen name="search" options={{ title: 'Search', tabBarIcon: tabIcon('search') }} />
                <Tabs.Screen name="settings" options={{ title: 'Settings', tabBarIcon: tabIcon('settings') }} />
            </Tabs>

            <Pressable
                onPress={() => router.push('/start')}
                accessibilityRole="button"
                accessibilityLabel="Start warm-up"
                style={({ pressed }) => [styles.startButton, { bottom }, pressed && styles.pressed]}
            >
                <Glass />
                <Ionicons name="basketball" size={30} color={colors.white} />
            </Pressable>
        </View>
    );
}

const styles = StyleSheet.create({
    screen: {
        flex: 1,
    },
    tabBar: {
        position: 'absolute',
        // start and end, not left and right: the tab bar library sets start and end itself, and on phones they win over left and right
        start: 16,
        end: 96, // room for the start button
        height: 64,
        paddingBottom: 0,
        overflow: 'hidden', // keeps the glass inside the round corners
        backgroundColor: 'transparent',
        borderWidth: 1,
        borderTopWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.12)',
        borderTopColor: 'rgba(255, 255, 255, 0.12)',
        borderRadius: 32,
    },
    tabItem: {
        height: 62,
        paddingVertical: 0,
        justifyContent: 'center',
    },
    tabIcon: {
        width: 64,
        height: 44,
    },
    iconPill: {
        width: 64,
        height: 44,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 22,
    },
    iconPillActive: {
        backgroundColor: 'rgba(255, 255, 255, 0.14)',
    },
    startButton: {
        position: 'absolute',
        right: 16,
        width: 64,
        height: 64,
        overflow: 'hidden',
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.12)',
        borderRadius: 32,
    },
    pressed: {
        transform: [{ scale: 0.94 }],
    },
});
