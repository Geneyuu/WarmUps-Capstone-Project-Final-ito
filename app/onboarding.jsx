import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import Button from '@/components/Button';
import { colors, textStyles } from '@/constants/theme';
import { KEYS, saveItem } from '@/utils/storage';

const slides = [
    {
        title: 'Warm-ups made for basketball',
        text: 'Get basketball-specific warm-up routines that prepare your muscles and reduce injury risks on the court.',
        image: require('@/assets/images/exercises/KneeHugs.jpg'),
    },
    {
        title: 'Follow along with videos',
        text: 'Each exercise comes with a video demo and a voice coach to guide your movements step by step.',
        image: require('@/assets/images/exercises/JumpingJacks.jpg'),
    },
    {
        title: 'Make it your routine',
        text: 'Pick your level and adjust the work and rest timers to fit you.',
        image: require('@/assets/images/exercises/Defensive Slides.jpg'),
    },
];

// First-time intro. Shown once, then the app goes straight to Home.
export default function OnboardingScreen() {
    const router = useRouter();
    const [index, setIndex] = useState(0);
    const slide = slides[index];
    const isLastSlide = index === slides.length - 1;

    async function finish() {
        await saveItem(KEYS.hasSeenOnboarding, true);
        router.replace('/home');
    }

    return (
        <View style={styles.screen}>
            <Image source={slide.image} style={styles.image} />

            <SafeAreaView edges={['bottom']} style={styles.content}>
                <View style={styles.dots}>
                    {slides.map((item, dotIndex) => (
                        <View key={item.title} style={[styles.dot, dotIndex === index && styles.dotActive]} />
                    ))}
                </View>

                <Text style={styles.title}>{slide.title}</Text>
                <Text style={styles.text}>{slide.text}</Text>

                <View style={styles.buttons}>
                    {isLastSlide ? (
                        <Button title="Get started" icon="basketball" variant="amber" onPress={finish} style={styles.flex} />
                    ) : (
                        <>
                            <Pressable onPress={finish} accessibilityRole="button" hitSlop={12} style={styles.skip}>
                                <Text style={styles.skipText}>Skip</Text>
                            </Pressable>
                            <Button title="Next" icon="arrow-forward" onPress={() => setIndex(index + 1)} style={styles.flex} />
                        </>
                    )}
                </View>
            </SafeAreaView>
        </View>
    );
}

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: colors.background,
    },
    image: {
        width: '100%',
        height: '56%',
        borderBottomLeftRadius: 36,
        borderBottomRightRadius: 36,
    },
    content: {
        flex: 1,
        padding: 24,
        paddingBottom: 12,
    },
    dots: {
        marginBottom: 20,
        flexDirection: 'row',
        gap: 6,
    },
    dot: {
        width: 8,
        height: 8,
        backgroundColor: colors.border,
        borderRadius: 4,
    },
    dotActive: {
        width: 28,
        backgroundColor: colors.ink,
    },
    title: {
        ...textStyles.title,
        fontSize: 38,
        lineHeight: 40,
        textTransform: 'uppercase',
    },
    text: {
        ...textStyles.body,
        marginTop: 12,
        color: colors.textMuted,
    },
    buttons: {
        marginTop: 'auto',
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
    },
    skip: {
        paddingHorizontal: 12,
    },
    skipText: {
        ...textStyles.label,
        color: colors.textMuted,
    },
    flex: {
        flex: 1,
    },
});
