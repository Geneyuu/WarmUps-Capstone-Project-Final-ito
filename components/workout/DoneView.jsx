import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import Button from '@/components/Button';
import { colors, fonts, textStyles } from '@/constants/theme';

// Celebration screen at the end of the workout.
export default function DoneView({ exerciseCount, minutes, levelLabel, onFinish }) {
    // The trophy grows in with a small bounce
    const [scale] = useState(() => new Animated.Value(0));

    useEffect(() => {
        Animated.spring(scale, { toValue: 1, friction: 5, useNativeDriver: true }).start();
    }, [scale]);

    return (
        <SafeAreaView style={styles.screen}>
            <StatusBar style="light" />

            <View style={styles.center}>
                <Animated.View style={[styles.trophy, { transform: [{ scale }] }]}>
                    <Ionicons name="trophy" size={56} color={colors.ink} />
                </Animated.View>
                <Text style={styles.title}>Warm-up complete!</Text>
                <Text style={styles.subtitle}>Your body is ready. Time to hit the court.</Text>

                <View style={styles.stats}>
                    <Stat value={exerciseCount} label="Exercises" />
                    <Stat value={minutes} label="Minutes" />
                    <Stat value={levelLabel} label="Level" />
                </View>
            </View>

            <Button title="Finish" icon="checkmark" variant="amber" onPress={onFinish} />
        </SafeAreaView>
    );
}

function Stat({ value, label }) {
    return (
        <View style={styles.stat}>
            <Text style={styles.statValue}>{value}</Text>
            <Text style={styles.statLabel}>{label}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        paddingHorizontal: 20,
        paddingBottom: 12,
        backgroundColor: colors.ink,
    },
    center: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    trophy: {
        width: 128,
        height: 128,
        marginBottom: 28,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: colors.amber,
        borderRadius: 64,
    },
    title: {
        fontFamily: fonts.title,
        fontSize: 42,
        lineHeight: 46,
        textAlign: 'center',
        textTransform: 'uppercase',
        color: colors.white,
    },
    subtitle: {
        ...textStyles.body,
        marginTop: 6,
        textAlign: 'center',
        color: colors.whiteMuted,
    },
    stats: {
        marginTop: 36,
        alignSelf: 'stretch',
        flexDirection: 'row',
        gap: 10,
    },
    stat: {
        flex: 1,
        paddingVertical: 16,
        alignItems: 'center',
        backgroundColor: colors.inkLight,
        borderRadius: 18,
    },
    statValue: {
        fontFamily: fonts.title,
        fontSize: 26,
        color: colors.white,
    },
    statLabel: {
        ...textStyles.caption,
        color: colors.whiteMuted,
    },
});
