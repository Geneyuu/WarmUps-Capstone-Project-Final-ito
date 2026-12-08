import { useRouter } from 'expo-router';
import * as Speech from 'expo-speech';
import { useEffect, useState } from 'react';
import { Animated, Image, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch } from 'react-redux';

import { colors, fonts, textStyles } from '@/constants/theme';
import { loadSavedData } from '@/store/loadSavedData';

const INTRO_TIME = 1500; // milliseconds

// Intro screen: shows the logo while the saved data loads, then opens the app.
export default function IntroScreen() {
    const router = useRouter();
    const dispatch = useDispatch();
    const [progress] = useState(() => new Animated.Value(0));

    useEffect(() => {
        // Wake up the text-to-speech engine early so the first spoken words are not delayed
        Speech.speak(' ', { volume: 0 });

        Animated.timing(progress, { toValue: 1, duration: INTRO_TIME, useNativeDriver: false }).start();

        async function start() {
            const waitForIntro = new Promise((resolve) => setTimeout(resolve, INTRO_TIME));
            const [hasSeenOnboarding] = await Promise.all([dispatch(loadSavedData()), waitForIntro]);
            router.replace(hasSeenOnboarding ? '/home' : '/onboarding');
        }
        start();
    }, [dispatch, router, progress]);

    const barWidth = progress.interpolate({ inputRange: [0, 1], outputRange: ['0%', '100%'] });

    return (
        <SafeAreaView style={styles.screen}>
            <View style={styles.center}>
                <Image source={require('@/assets/images/logo/logo-white.png')} style={styles.logo} />
                <Text style={styles.wordmark}>WarmUps</Text>
                <Text style={styles.tagline}>Basketball warm-up exercises</Text>

                <View style={styles.track}>
                    <Animated.View style={[styles.bar, { width: barWidth }]} />
                </View>
            </View>

            <View style={styles.footer}>
                <Image source={require('@/assets/images/logo/cvsulogo.png')} style={styles.schoolLogo} />
                <Text style={styles.school}>Cavite State University</Text>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: colors.background,
    },
    center: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    logo: {
        width: 112,
        height: 112,
        marginBottom: 20,
    },
    wordmark: {
        fontFamily: fonts.bold,
        fontSize: 52,
        lineHeight: 60,
        letterSpacing: -2,
        color: colors.white,
    },
    tagline: {
        ...textStyles.eyebrow,
        fontSize: 13,
    },
    track: {
        width: 160,
        height: 6,
        marginTop: 40,
        overflow: 'hidden',
        backgroundColor: colors.cardLight,
        borderRadius: 3,
    },
    bar: {
        height: '100%',
        backgroundColor: colors.white,
        borderRadius: 3,
    },
    footer: {
        paddingBottom: 16,
        alignItems: 'center',
        gap: 6,
    },
    schoolLogo: {
        width: 48,
        height: 42,
    },
    school: {
        ...textStyles.caption,
    },
});
