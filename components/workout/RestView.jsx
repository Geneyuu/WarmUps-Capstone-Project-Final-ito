import { Ionicons } from '@expo/vector-icons';
import * as Speech from 'expo-speech';
import { StatusBar } from 'expo-status-bar';
import { useVideoPlayer, VideoView } from 'expo-video';
import { useEffect } from 'react';
import { StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import IconButton from '@/components/IconButton';
import TimerRing from '@/components/workout/TimerRing';
import { exerciseAssets } from '@/constants/exerciseAssets';
import { colors, textStyles } from '@/constants/theme';

// The rest screen between exercises. `nextExercise` is missing after the last exercise.
export default function RestView({ timeLeft, totalTime, nextExercise, onExit }) {
    const { height } = useWindowDimensions();

    // Say what comes next once, when the rest starts
    useEffect(() => {
        Speech.stop();
        if (nextExercise) {
            Speech.speak(`Time's up. Take a rest. Next exercise, ${nextExercise.name}`);
        } else {
            Speech.speak("Time's up. Warm-ups are complete. Kindly wait for the rest timer to finish before playing basketball.");
        }
    }, [nextExercise]);

    return (
        <SafeAreaView style={styles.screen}>
            <StatusBar style="dark" />

            <View style={styles.topBar}>
                <Text style={styles.eyebrow}>Rest</Text>
                <IconButton icon="close" label="Leave workout" onPress={onExit} />
            </View>

            <View style={styles.center}>
                <TimerRing
                    size={Math.min(240, height * 0.28)}
                    timeLeft={timeLeft}
                    totalTime={totalTime}
                    color={colors.black}
                    trackColor="rgba(0, 0, 0, 0.1)"
                    textColor={colors.black}
                    label="seconds left"
                />
                <Text style={styles.title}>{nextExercise ? 'Catch your breath' : 'Warm-up done!'}</Text>
                <Text style={styles.subtitle}>{nextExercise ? 'The next exercise starts by itself.' : 'Cool down a little before you start playing.'}</Text>
            </View>

            {nextExercise && <UpNextCard exercise={nextExercise} />}
        </SafeAreaView>
    );
}

function UpNextCard({ exercise }) {
    const player = useVideoPlayer(exerciseAssets[exercise.id].video, (newPlayer) => {
        newPlayer.loop = true;
        newPlayer.muted = true;
        newPlayer.play();
    });

    return (
        <View style={styles.card}>
            <View style={styles.video}>
                <VideoView player={player} style={styles.fill} contentFit="cover" nativeControls={false} />
            </View>
            <View style={styles.cardText}>
                <Text style={styles.upNext}>Up next</Text>
                <Text style={styles.cardTitle}>{exercise.name}</Text>
            </View>
            <Ionicons name="play-forward" size={22} color={colors.white} />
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
        paddingHorizontal: 20,
        paddingBottom: 12,
        backgroundColor: colors.white, // white rest screen, the opposite of the black workout screen
    },
    topBar: {
        paddingTop: 8,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    eyebrow: {
        ...textStyles.eyebrow,
        fontSize: 14,
        color: colors.black,
    },
    center: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    title: {
        ...textStyles.title,
        marginTop: 24,
        color: colors.black,
    },
    subtitle: {
        ...textStyles.body,
        marginTop: 4,
        textAlign: 'center',
        color: 'rgba(10, 10, 10, 0.7)',
    },
    card: {
        padding: 12,
        paddingRight: 20,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 14,
        backgroundColor: colors.black,
        borderRadius: 24,
    },
    video: {
        width: 120,
        height: 80,
        borderRadius: 16,
        overflow: 'hidden',
    },
    cardText: {
        flex: 1,
        gap: 2,
    },
    upNext: {
        ...textStyles.eyebrow,
        color: colors.whiteMuted,
    },
    cardTitle: {
        ...textStyles.heading,
    },
});
