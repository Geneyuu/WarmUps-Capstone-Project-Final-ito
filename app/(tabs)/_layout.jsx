import { Ionicons } from '@expo/vector-icons';
import { Tabs, useRouter } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { cardShadow, colors, fonts } from '@/constants/theme';

// Icon for a tab: filled with a soft highlight when active, outline when not
function tabIcon(name) {
    return function TabIcon({ focused, color }) {
        return (
            <View style={[styles.iconPill, focused && styles.iconPillActive]}>
                <Ionicons name={focused ? name : `${name}-outline`} size={22} color={color} />
            </View>
        );
    };
}

export default function TabsLayout() {
    const router = useRouter();
    const insets = useSafeAreaInsets();

    return (
        <View style={styles.screen}>
            <Tabs
                screenOptions={{
                    headerShown: false,
                    tabBarActiveTintColor: colors.ink,
                    tabBarInactiveTintColor: colors.textMuted,
                    tabBarLabelStyle: styles.label,
                    tabBarStyle: [styles.tabBar, { height: 68 + insets.bottom, paddingBottom: insets.bottom }],
                    sceneStyle: { backgroundColor: colors.background },
                }}
            >
                <Tabs.Screen name="home" options={{ title: 'Home', tabBarIcon: tabIcon('home') }} />
                <Tabs.Screen name="search" options={{ title: 'Search', tabBarIcon: tabIcon('search'), tabBarItemStyle: styles.leftOfButton }} />
                <Tabs.Screen name="about" options={{ title: 'About us', tabBarIcon: tabIcon('people'), tabBarItemStyle: styles.rightOfButton }} />
                <Tabs.Screen name="settings" options={{ title: 'Settings', tabBarIcon: tabIcon('settings') }} />
            </Tabs>

            {/* Big start button in the middle of the tab bar */}
            <Pressable
                onPress={() => router.push('/start')}
                accessibilityRole="button"
                accessibilityLabel="Start warm-up"
                style={({ pressed }) => [styles.startButton, { bottom: insets.bottom + 30 }, pressed && styles.pressed]}
            >
                <Ionicons name="basketball" size={36} color={colors.amber} />
            </Pressable>
        </View>
    );
}

const styles = StyleSheet.create({
    screen: {
        flex: 1,
    },
    tabBar: {
        paddingTop: 8,
        backgroundColor: colors.card,
        borderTopWidth: 0,
        boxShadow: cardShadow,
    },
    label: {
        marginTop: 4,
        fontFamily: fonts.semibold,
        fontSize: 11,
    },
    iconPill: {
        width: 52,
        height: 30,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 15,
    },
    iconPillActive: {
        backgroundColor: colors.amberLight,
    },
    leftOfButton: {
        marginRight: 40,
    },
    rightOfButton: {
        marginLeft: 40,
    },
    startButton: {
        position: 'absolute',
        alignSelf: 'center',
        width: 68,
        height: 68,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: colors.ink,
        borderWidth: 4,
        borderColor: colors.background,
        borderRadius: 34,
        boxShadow: '0 6px 16px rgba(18, 18, 20, 0.25)',
    },
    pressed: {
        transform: [{ scale: 0.94 }],
    },
});
