import { Ionicons } from '@expo/vector-icons';
import { useAudioPlayer } from 'expo-audio';
import * as Haptics from 'expo-haptics';
import { useKeepAwake } from 'expo-keep-awake';
import { LinearGradient } from 'expo-linear-gradient';
import { useLocalSearchParams, useRouter } from 'expo-router';
import * as Speech from 'expo-speech';
import { StatusBar } from 'expo-status-bar';
import { useVideoPlayer, VideoView } from 'expo-video';
import { useEffect, useState } from 'react';
import { Alert, Animated, BackHandler, Pressable, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useSelector } from 'react-redux';

import IconButton from '@/components/IconButton';
import DoneView from '@/components/workout/DoneView';
import RestView from '@/components/workout/RestView';
import TimerRing from '@/components/workout/TimerRing';
import { categories } from '@/constants/categories';
import { exerciseAssets } from '@/constants/exerciseAssets';
import { intensityLevels } from '@/constants/intensity';
import { colors, fonts, textStyles } from '@/constants/theme';
import { getCategoryExercises, getTimes, getTotalMinutes } from '@/utils/exercises';

// Green at the start, amber in the middle, red near the end
function getTimerColor(timeLeft, totalTime) {
    const part = timeLeft / totalTime;
    if (part > 0.6) return colors.green;
    if (part > 0.3) return colors.amber;
    return colors.red;
}

// The workout player. It goes: exercise -> rest -> next exercise -> rest ... -> done
export default function WorkoutScreen() {
    useKeepAwake(); // keep the phone screen on during the workout

    const router = useRouter();
    const insets = useSafeAreaInsets();
    const { height } = useWindowDimensions();
    const { order } = useLocalSearchParams(); // "lower,upper,dynamic" for a custom order, empty for recommended
    const allExercises = useSelector((state) => state.exercises.list);
    const intensity = useSelector((state) => state.exercises.intensity) ?? 'beginner';

    // The exercises of this workout, decided once when it starts
    const [exercises] = useState(() => {
        if (!order) return allExercises;
        return order.split(',').flatMap((categoryId) => getCategoryExercises(allExercises, categoryId));
    });

    const [index, setIndex] = useState(0); // which exercise we are on
    const [phase, setPhase] = useState('exercise'); // 'exercise', 'rest' or 'done'
    const [isPlaying, setIsPlaying] = useState(false);
    const [countdown, setCountdown] = useState(0); // 3, 2, 1 before the timer starts
    const [timeLeft, setTimeLeft] = useState(() => getTimes(exercises[0], intensity).duration);
    const [isReading, setIsReading] = useState(false);

    const tickSound = useAudioPlayer(require('@/assets/sounds/ticking-sound-v3.mp3'));

    const exercise = exercises[index];
    const nextExercise = exercises[index + 1]; // undefined after the last exercise
    const times = getTimes(exercise, intensity);
    const level = intensityLevels.find((item) => item.id === intensity);
    const isTimerRunning = phase === 'rest' || (phase === 'exercise' && isPlaying);

    // 3, 2, 1, Go!
    useEffect(() => {
        if (countdown === 0) return;

        Speech.speak(String(countdown));
        const timer = setTimeout(() => {
            if (countdown === 1) {
                Speech.speak('Go!');
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
                setIsPlaying(true);
            }
            setCountdown(countdown - 1);
        }, 1000);

        return () => clearTimeout(timer);
    }, [countdown]);

    // Every second while the timer runs: count down, and move on when the time is up
    useEffect(() => {
        if (!isTimerRunning) return;

        const timer = setTimeout(() => {
            if (timeLeft > 0) {
                const newTimeLeft = timeLeft - 1;
                if (newTimeLeft > 0 && newTimeLeft <= 5) {
                    Speech.speak(String(newTimeLeft));
                }
                setTimeLeft(newTimeLeft);
            } else if (phase === 'exercise') {
                // Exercise finished: take a rest
                Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
                setPhase('rest');
                setTimeLeft(times.rest);
            } else if (nextExercise) {
                // Rest finished: the next exercise starts right away
                Speech.speak('Go!');
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
                setIndex(index + 1);
                setPhase('exercise');
                setTimeLeft(getTimes(nextExercise, intensity).duration);
            } else {
                // Rest after the last exercise finished: all done
                Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
                setPhase('done');
            }
        }, 1000);

        return () => clearTimeout(timer);
    }, [isTimerRunning, timeLeft, phase, index, nextExercise, times.rest, intensity]);

    // Ticking sound while the timer runs
    useEffect(() => {
        tickSound.loop = true;
        if (isTimerRunning) {
            tickSound.play();
        } else {
            tickSound.pause();
        }
    }, [isTimerRunning, tickSound]);

    // Stop talking when the user leaves the workout
    useEffect(() => {
        return () => Speech.stop();
    }, []);

    // The Android back button asks before leaving, like the close button.
    // No dependency list: it re-subscribes after every render so it always uses the latest handleExit.
    useEffect(() => {
        const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
            handleExit();
            return true;
        });
        return () => subscription.remove();
    });

    function handlePlayPress() {
        if (isPlaying) {
            setIsPlaying(false);
            return;
        }
        Speech.stop();
        setIsReading(false);
        Speech.speak('Get ready');
        setCountdown(3);
    }

    function toggleReading() {
        if (isReading) {
            Speech.stop();
            setIsReading(false);
            return;
        }
        setIsPlaying(false); // pause while the instructions are read
        setIsReading(true);
        Speech.speak(exercise.description, {
            onDone: () => setIsReading(false),
            onStopped: () => setIsReading(false),
        });
    }

    function handleRestart() {
        setIsPlaying(false);
        Alert.alert('Restart workout?', 'You will start again from the first exercise.', [
            { text: 'Cancel', style: 'cancel' },
            {
                text: 'Restart',
                style: 'destructive',
                onPress: () => {
                    setIndex(0);
                    setTimeLeft(getTimes(exercises[0], intensity).duration);
                },
            },
        ]);
    }

    function handleExit() {
        if (phase === 'done') {
            router.back();
            return;
        }
        setIsPlaying(false);
        Alert.alert('Leave workout?', 'Your progress will be lost.', [
            { text: 'Stay', style: 'cancel' },
            { text: 'Leave', style: 'destructive', onPress: () => router.back() },
        ]);
    }

    if (phase === 'done') {
        return <DoneView exerciseCount={exercises.length} minutes={getTotalMinutes(exercises, intensity)} levelLabel={level.label} onFinish={() => router.back()} />;
    }

    if (phase === 'rest') {
        return <RestView timeLeft={timeLeft} totalTime={times.rest} nextExercise={nextExercise} onExit={handleExit} />;
    }

    const category = categories.find((item) => item.id === exercise.category[0]);

    return (
        <View style={styles.screen}>
            <StatusBar style="light" />

            <View style={[styles.videoBox, { height: height * 0.42 }]}>
                <ExerciseVideo exerciseId={exercise.id} speed={times.speed} isPlaying={isPlaying} />
                <LinearGradient colors={['rgba(18, 18, 20, 0.7)', 'transparent']} style={styles.topShade} />

                <View style={[styles.topBar, { top: insets.top + 8 }]}>
                    {/* One bar per exercise. Amber bars are done or in progress. */}
                    <View style={styles.progress}>
                        {exercises.map((item, itemIndex) => (
                            <View key={item.id} style={[styles.progressBar, itemIndex <= index && styles.progressBarDone]} />
                        ))}
                    </View>
                    <View style={styles.headerRow}>
                        <IconButton icon="close" label="Leave workout" variant="glass" onPress={handleExit} />
                        <Text style={styles.counter}>
                            {index + 1} / {exercises.length}
                        </Text>
                    </View>
                </View>
            </View>

            <View style={styles.info}>
                <Text style={styles.eyebrow}>
                    {category.title} · {level.label}
                </Text>
                <Text style={styles.name}>{exercise.name}</Text>
                <Text style={styles.description} numberOfLines={3}>
                    {exercise.description}
                </Text>
            </View>

            <View style={[styles.timerArea, { paddingBottom: insets.bottom + 16 }]}>
                <TimerRing
                    size={Math.min(200, height * 0.22)}
                    timeLeft={timeLeft}
                    totalTime={times.duration}
                    color={getTimerColor(timeLeft, times.duration)}
                    trackColor={colors.inkLight}
                    textColor={colors.white}
                    label="seconds left"
                />
                <View style={styles.controls}>
                    <IconButton icon="refresh" label="Restart workout" variant="dark" size={56} onPress={handleRestart} />
                    <Pressable
                        onPress={handlePlayPress}
                        accessibilityRole="button"
                        accessibilityLabel={isPlaying ? 'Pause' : 'Play'}
                        style={({ pressed }) => [styles.playButton, pressed && styles.pressed]}
                    >
                        <Ionicons name={isPlaying ? 'pause' : 'play'} size={36} color={colors.ink} style={!isPlaying && styles.playIcon} />
                    </Pressable>
                    <IconButton icon={isReading ? 'stop' : 'volume-high'} label={isReading ? 'Stop reading' : 'Read instructions aloud'} variant="dark" size={56} onPress={toggleReading} />
                </View>
            </View>

            {countdown > 0 && <CountdownOverlay value={countdown} />}
        </View>
    );
}

// The exercise video. It plays only while the timer runs, at the speed of the chosen level.
function ExerciseVideo({ exerciseId, speed, isPlaying }) {
    const player = useVideoPlayer(exerciseAssets[exerciseId].video, (newPlayer) => {
        newPlayer.loop = true;
        newPlayer.muted = true;
        newPlayer.playbackRate = speed;
    });

    useEffect(() => {
        if (isPlaying) {
            player.play();
        } else {
            player.pause();
        }
    }, [isPlaying, player]);

    return <VideoView player={player} style={styles.fill} contentFit="cover" nativeControls={false} />;
}

// Full-screen 3, 2, 1 before the timer starts. Each number pops in.
function CountdownOverlay({ value }) {
    const [scale] = useState(() => new Animated.Value(1));

    useEffect(() => {
        scale.setValue(1.6);
        Animated.spring(scale, { toValue: 1, friction: 4, useNativeDriver: true }).start();
    }, [value, scale]);

    return (
        <View style={styles.overlay}>
            <Text style={styles.overlayLabel}>Get ready</Text>
            <Animated.Text style={[styles.overlayNumber, { transform: [{ scale }] }]}>{value}</Animated.Text>
        </View>
    );
}

const styles = StyleSheet.create({
    // Fills the parent. Width and height are set so it also works on the web.
    fill: {
        position: 'absolute',
        width: '100%',
        height: '100%',
    },
    screen: {
        flex: 1,
        backgroundColor: colors.ink,
    },
    videoBox: {
        overflow: 'hidden',
        backgroundColor: colors.inkLight,
        borderBottomLeftRadius: 32,
        borderBottomRightRadius: 32,
    },
    topShade: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: 140,
    },
    topBar: {
        position: 'absolute',
        left: 16,
        right: 16,
    },
    progress: {
        marginBottom: 12,
        flexDirection: 'row',
        gap: 3,
    },
    progressBar: {
        flex: 1,
        height: 4,
        backgroundColor: 'rgba(255, 255, 255, 0.3)',
        borderRadius: 2,
    },
    progressBarDone: {
        backgroundColor: colors.amber,
    },
    headerRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    counter: {
        paddingHorizontal: 12,
        paddingVertical: 6,
        overflow: 'hidden',
        backgroundColor: 'rgba(0, 0, 0, 0.35)',
        borderRadius: 14,
        fontFamily: fonts.bold,
        fontSize: 14,
        color: colors.white,
    },
    info: {
        paddingHorizontal: 24,
        paddingTop: 20,
    },
    eyebrow: {
        ...textStyles.eyebrow,
        color: colors.amber,
    },
    name: {
        marginTop: 4,
        fontFamily: fonts.title,
        fontSize: 36,
        lineHeight: 40,
        textTransform: 'uppercase',
        color: colors.white,
    },
    description: {
        ...textStyles.body,
        marginTop: 6,
        fontSize: 15,
        lineHeight: 22,
        color: colors.whiteMuted,
    },
    timerArea: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'space-evenly',
    },
    controls: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 28,
    },
    playButton: {
        width: 84,
        height: 84,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: colors.amber,
        borderRadius: 42,
    },
    playIcon: {
        marginLeft: 4, // the play triangle looks centered with a small nudge
    },
    pressed: {
        transform: [{ scale: 0.95 }],
    },
    overlay: {
        ...StyleSheet.absoluteFillObject,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'rgba(18, 18, 20, 0.88)',
    },
    overlayLabel: {
        ...textStyles.eyebrow,
        fontSize: 16,
        color: colors.amber,
    },
    overlayNumber: {
        fontFamily: fonts.title,
        fontSize: 160,
        lineHeight: 176,
        color: colors.white,
    },
});
