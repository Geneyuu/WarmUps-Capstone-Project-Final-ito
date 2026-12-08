import { LinearGradient } from 'expo-linear-gradient';
import { useLocalSearchParams, useRouter } from 'expo-router';
import * as Speech from 'expo-speech';
import { useVideoPlayer, VideoView } from 'expo-video';
import { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useSelector } from 'react-redux';

import Button from '@/components/Button';
import IconButton from '@/components/IconButton';
import { categories } from '@/constants/categories';
import { exerciseAssets } from '@/constants/exerciseAssets';
import { intensityLevels } from '@/constants/intensity';
import { colors, fonts, textStyles } from '@/constants/theme';
import { getTimes } from '@/utils/exercises';

export default function ExerciseDetailScreen() {
    const { id } = useLocalSearchParams();
    const router = useRouter();
    const insets = useSafeAreaInsets();
    const exercise = useSelector((state) => state.exercises.list.find((item) => item.id === id));
    const intensity = useSelector((state) => state.exercises.intensity) ?? 'beginner';
    const [isReading, setIsReading] = useState(false);

    const player = useVideoPlayer(exerciseAssets[id].video, (newPlayer) => {
        newPlayer.loop = true;
        newPlayer.muted = true;
        newPlayer.play();
    });

    // Stop reading aloud when the user leaves this screen
    useEffect(() => {
        return () => Speech.stop();
    }, []);

    function toggleReading() {
        if (isReading) {
            Speech.stop();
            setIsReading(false);
            return;
        }
        setIsReading(true);
        Speech.speak(exercise.description, {
            onDone: () => setIsReading(false),
            onStopped: () => setIsReading(false),
        });
    }

    const times = getTimes(exercise, intensity);
    const category = categories.find((item) => item.id === exercise.category[0]);
    const level = intensityLevels.find((item) => item.id === intensity);

    return (
        <View style={styles.screen}>
            <ScrollView contentContainerStyle={{ paddingBottom: insets.bottom + 24 }} showsVerticalScrollIndicator={false}>
                <View style={styles.videoBox}>
                    <VideoView player={player} style={styles.fill} contentFit="cover" nativeControls={false} />
                    <LinearGradient colors={['rgba(0, 0, 0, 0.5)', 'transparent']} style={styles.topShade} />
                    <View style={[styles.backButton, { top: insets.top + 8 }]}>
                        <IconButton icon="chevron-back" label="Go back" variant="glass" onPress={() => router.back()} />
                    </View>
                </View>

                <View style={styles.sheet}>
                    <Text style={textStyles.eyebrow}>{category.title}</Text>
                    <Text style={styles.title}>{exercise.name}</Text>

                    <View style={styles.stats}>
                        <Stat value={`${times.duration}s`} label="Work" />
                        <Stat value={`${times.rest}s`} label="Rest" />
                        <Stat value={level.label} label="Level" />
                    </View>

                    <Text style={styles.sectionTitle}>How to do it</Text>
                    <Text style={styles.description}>{exercise.description}</Text>

                    <Button title={isReading ? 'Stop reading' : 'Read aloud'} icon={isReading ? 'stop' : 'volume-high'} variant="secondary" onPress={toggleReading} style={styles.readButton} />
                </View>
            </ScrollView>
        </View>
    );
}

function Stat({ value, label }) {
    return (
        <View style={styles.stat}>
            <Text style={styles.statValue}>{value}</Text>
            <Text style={textStyles.caption}>{label}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    // Fills the parent. Width and height are set so it also works on the web.
    // The parent must have no padding: on phones, 100% leaves the padding out and the picture comes out too small.
    fill: {
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
    },
    screen: {
        flex: 1,
        backgroundColor: colors.background,
    },
    videoBox: {
        height: 420,
        backgroundColor: colors.card,
    },
    topShade: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: 120,
    },
    backButton: {
        position: 'absolute',
        left: 20,
    },
    sheet: {
        marginTop: -28,
        padding: 24,
        backgroundColor: colors.background,
        borderTopLeftRadius: 28,
        borderTopRightRadius: 28,
    },
    title: {
        ...textStyles.title,
        marginTop: 4,
        fontSize: 36,
        lineHeight: 40,
        letterSpacing: -1.2,
    },
    stats: {
        marginTop: 20,
        flexDirection: 'row',
        gap: 10,
    },
    stat: {
        flex: 1,
        paddingVertical: 14,
        alignItems: 'center',
        backgroundColor: colors.card,
        borderRadius: 18,
    },
    statValue: {
        fontFamily: fonts.bold,
        fontSize: 22,
        lineHeight: 28,
        letterSpacing: -0.5,
        color: colors.text,
    },
    sectionTitle: {
        ...textStyles.heading,
        marginTop: 28,
        marginBottom: 8,
    },
    description: {
        ...textStyles.body,
        color: colors.textMuted,
    },
    readButton: {
        marginTop: 24,
    },
});
