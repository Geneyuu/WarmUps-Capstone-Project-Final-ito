import { Ionicons } from '@expo/vector-icons';
import { Video } from 'expo-av';

import { useLocalSearchParams, useRouter } from 'expo-router';
import * as Speech from 'expo-speech';
import { useEffect, useRef, useState } from 'react';
import { Alert, Platform, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { AnimatedCircularProgress } from 'react-native-circular-progress';
import { heightPercentageToDP as hp, widthPercentageToDP as wp } from 'react-native-responsive-screen';
import useSounds from '../../hooks/useSounds';
import { EXERCISE_ASSETS } from '../constants/exerciseAssets';
import RestScreen from './RestScreen';

const ExerciseScreen = () => {
    const router = useRouter();
    const { tickSound, soundsLoaded } = useSounds(); // para sa sound
    const { type, exercises, intensityValue } = useLocalSearchParams(); // pinasa ko dito yung params para makuha yung specific exercises base sa pinili na exercise type
    const parsedExercises = exercises ? JSON.parse(exercises) : []; // ni convert ko sa parse para maging object value not json

    const [showStartCountdown, setShowStartCountdown] = useState(false);
    const [startCountdown, setStartCountdown] = useState(0);
    const [remainingReps, setRemainingReps] = useState(0);

    const [currentIndex, setCurrentIndex] = useState(0);
    const [isResting, setIsResting] = useState(false);
    const [isSpeaking, setIsSpeaking] = useState(false);

    const videoRef = useRef(null);
    const currentExercise = parsedExercises[currentIndex];
    const intensity = currentExercise?.selectedIntensity; // kaya may selectedIntensity dito galing yon sa parsedExerices na ang root ay galing parin sa params na exercises para rekta kunin nalang makuha yung value ng duration, rest at restimer

    const videoSpeed = intensity?.speed || 1;
    console.log('this is videoSpeed', videoSpeed);

    const duration = intensity?.duration?.min || 0;
    const restDuration = intensity?.restDuration?.min || 0;

    const [remainingTime, setRemainingTime] = useState(duration);

    const [isPlaying, setIsPlaying] = useState(false);

    const videoSource = currentExercise ? EXERCISE_ASSETS[currentExercise.id]?.video : null;

    const nextPreviewVideoSource = parsedExercises[currentIndex + 1] ? EXERCISE_ASSETS[parsedExercises[currentIndex + 1].id]?.video : null;

    const nextExerciseName = parsedExercises[currentIndex + 1]?.name || null;

    const progressPercentage = duration > 0 ? ((duration - remainingTime) / duration) * 100 : 0;

    let dynamicColor = 'green';
    // const [selectedVoice, setSelectedVoice] = useState(null);

    if (progressPercentage >= 70) {
        dynamicColor = 'red';
    } else if (progressPercentage >= 40) {
        dynamicColor = 'orange';
    } else {
        dynamicColor = 'green';
    }

    useEffect(() => {
        const warmUpTTS = async () => {
            await Speech.stop();
            Speech.speak(' ', { volume: 0 });
        };

        warmUpTTS();
    }, []);

    // Reset remainingTime and repetitions when exercise changes
    useEffect(() => {
        const currentIntensity = parsedExercises[currentIndex]?.selectedIntensity;
        setRemainingTime(currentIntensity?.duration?.min || 0);
        setRemainingReps(currentIntensity?.repetitions?.min || 0);
    }, [currentIndex]);

    useEffect(() => {
        if (!showStartCountdown || isResting) return;

        Speech.stop();

        console.log('Starting countdown TTS');

        Speech.speak('Get Ready', {
            rate: 1.0,
            pitch: 1.0,
        });

        setTimeout(() => {
            setStartCountdown(3);
            Speech.speak('3', { pitch: 1.0, volume: 1.0 });

            setTimeout(() => {
                setStartCountdown(2);
                Speech.speak('2', { pitch: 1.0, volume: 1.0 });

                setTimeout(() => {
                    setStartCountdown(1);
                    Speech.speak('1', { pitch: 1.0, volume: 1.0 });

                    setTimeout(() => {
                        setStartCountdown(0);
                        Speech.speak('Go!', { pitch: 1.0, volume: 1.0 });

                        setShowStartCountdown(false);
                        setIsPlaying(true);
                        videoRef.current?.playAsync();
                    }, 1000);
                }, 1000);
            }, 1000);
        }, 1000);
    }, [showStartCountdown, isResting]);

    const handlePlay = () => {
        if (isPlaying) {
            videoRef.current?.pauseAsync();
            setIsPlaying(false);
            return;
        }
        setShowStartCountdown(true);
        setStartCountdown(3);
    };

    const handleSpeech = () => {
        if (!currentExercise?.description) return;

        if (isSpeaking) {
            Speech.stop();
            setIsSpeaking(false);
        } else {
            setIsSpeaking(true);
            setIsPlaying(false);
            Speech.speak(currentExercise.description, {
                rate: 1.0,
                pitch: 1.0,
                language: 'en-US',
                onDone: () => setIsSpeaking(false),
                onStopped: () => setIsSpeaking(false),
            });
        }
    };

    const handleResetWorkout = () => {
        setIsPlaying(false);
        setIsSpeaking(false);
        Speech.stop();
        Alert.alert('Restart Workout', 'Are you sure you want to restart from the beginning?', [
            {
                text: 'Cancel',
                style: 'cancel',
            },
            {
                text: 'Confirm',
                style: 'destructive',
                onPress: async () => {
                    //  Stop sound safely
                    if (tickSound) {
                        try {
                            const status = await tickSound.getStatusAsync();
                            if (status.isLoaded && status.isPlaying) {
                                await tickSound.pauseAsync();
                            }
                        } catch {}
                    }

                    // Stop video
                    if (videoRef.current) {
                        await videoRef.current.stopAsync();
                    }

                    //  Reset everything
                    setIsPlaying(false);
                    setIsResting(false);
                    setCurrentIndex(0);

                    const firstExercise = parsedExercises[0]?.selectedIntensity;

                    const firstDuration = firstExercise?.duration?.min || 0;

                    setRemainingTime(firstDuration);
                    setRemainingReps(intensity?.repetitions?.min || 0);
                },
            },
        ]);
    };

    useEffect(() => {
        let interval = null;

        if (isPlaying && remainingTime > 0) {
            interval = setInterval(() => {
                setRemainingTime((prev) => prev - 1);
            }, 1000);
        } else if (remainingTime === 0) {
            if (tickSound) {
                tickSound.pauseAsync().catch(() => {});
            }

            setTimeout(() => {
                setIsResting(true);
                setIsPlaying(false);
            }, 2000);
        }

        return () => clearInterval(interval);
    }, [isPlaying, remainingTime]);

    useEffect(() => {
        if (!soundsLoaded || !tickSound) return;

        let isMounted = true;

        const manageSound = async () => {
            try {
                const status = await tickSound.getStatusAsync();
                if (!isMounted) return;

                const shouldPlay = isPlaying || isResting;

                if (shouldPlay) {
                    if (!status.isPlaying) {
                        await tickSound.setIsLoopingAsync(true);
                        await tickSound.playAsync();
                    }
                } else {
                    if (status.isPlaying) {
                        await tickSound.pauseAsync();
                    }
                }
            } catch (e) {
                console.log('Tick error:', e);
            }
        };

        manageSound();

        return () => {
            isMounted = false;
        };
    }, [isPlaying, isResting, soundsLoaded]);

    const handleRestComplete = () => {
        if (tickSound) {
            tickSound.pauseAsync().catch(() => {});
        }

        setTimeout(() => {
            setIsResting(false);
            setIsPlaying(true);

            if (currentIndex + 1 < parsedExercises.length) {
                const nextIndex = currentIndex + 1;
                setCurrentIndex(nextIndex);

                const nextIntensity = parsedExercises[nextIndex]?.selectedIntensity;

                const nextDuration = nextIntensity?.duration?.min || 0;

                setRemainingTime(nextDuration);
            } else {
                router.replace('/Home/HomeIndex');
                setTimeout(() => {
                    Alert.alert('Warm-Up Exercises Completed!', 'Great Job!');
                }, 300);
            }
        }, 2000);
    };

    const handleBackPress = () => {
        setIsPlaying(false);
        setIsSpeaking(false);
        Speech.stop();
        Alert.alert('Leave Workout?', 'Your current progress will be lost. Are you sure you want to go back?', [
            {
                text: 'Stay',
                style: 'cancel',
            },
            {
                text: 'Leave',
                style: 'destructive',
                onPress: async () => {
                    // Stop ticking safely
                    if (tickSound) {
                        try {
                            const status = await tickSound.getStatusAsync();
                            if (status.isLoaded && status.isPlaying) {
                                await tickSound.pauseAsync();
                            }
                        } catch {}
                    }

                    // Stop video
                    if (videoRef.current) {
                        await videoRef.current.stopAsync();
                    }

                    router.back();
                },
            },
        ]);
    };

    useEffect(() => {
        // Countdown when 5 seconds remaining
        if (isPlaying && !isResting && remainingTime <= 5 && remainingTime > 0) {
            Speech.speak(remainingTime.toString(), {
                pitch: 1.0,
                rate: 1.0,
            });
        }

        // Say Time's Up
        if (isPlaying && !isResting && remainingTime === 0) {
            Speech.speak("Time's up", {
                pitch: 1.0,
                rate: 1.0,
            });
        }
    }, [remainingTime]);

    if (!currentExercise) {
        return (
            <View style={styles.centered}>
                <Text style={styles.noExerciseText}>No exercise found</Text>
            </View>
        );
    }

    if (isResting) {
        return <RestScreen restDuration={restDuration} nextPreviewVideoSource={nextPreviewVideoSource} nextExerciseName={nextExerciseName} onRestComplete={handleRestComplete} />;
    }

    return (
        <View style={styles.container}>
            {/* Header */}
            <StatusBar backgroundColor="#FDAD00" barStyle="light-content" />
            <View style={styles.headerRow}>
                <TouchableOpacity style={styles.backButton} onPress={handleBackPress}>
                    <Ionicons name="chevron-back-outline" size={20} color="white" />
                </TouchableOpacity>
                <Text style={styles.progress}>
                    Exercises: {currentIndex + 1} of {parsedExercises.length}
                </Text>
            </View>

            {/* Video Container */}
            <View style={styles.videoContainer}>
                {videoSource ? (
                    <Video
                        ref={videoRef}
                        rate={videoSpeed}
                        source={videoSource}
                        resizeMode="cover"
                        isLooping={false} // detect finish
                        shouldPlay={isPlaying}
                        onPlaybackStatusUpdate={(status) => {
                            if (status.didJustFinish) {
                                setRemainingReps((prev) => {
                                    if (prev > 1) {
                                        videoRef.current?.replayAsync();
                                        return prev - 1;
                                    } else {
                                        // last repetition finished or zero
                                        setIsResting(true);
                                        videoRef.current?.replayAsync(); // replay kahit zero
                                        return 0;
                                    }
                                });
                            }
                        }}
                        style={styles.video}
                    />
                ) : (
                    <Text style={styles.noVideoText}>No video available</Text>
                )}

                <View style={styles.overlayCategoryIntensity}>
                    <Text style={styles.categoryText}>
                        Exercise Type: <Text style={styles.categoryValueText}>{type.toUpperCase()} EXERCISES</Text>
                    </Text>
                    <Text style={styles.categoryText}>
                        WarmUp Intensity: <Text style={styles.categoryValueText}>{intensityValue.toUpperCase()}</Text>
                    </Text>
                </View>

                {/* Bottom Overlay */}
                <View style={styles.bottomOverlay}>
                    <View style={styles.overlayRow}>
                        <View style={{ alignItems: 'center' }}>
                            <Text style={styles.overlayLabel}>
                                Duration: <Text style={styles.overlayValue}>{intensity?.duration?.min || 0} secs</Text>
                            </Text>
                        </View>

                        {/* {remainingReps != null && intensity?.repetitions?.min != null && intensity?.repetitions?.min > 0 && (
                            <View style={{ alignItems: 'center' }}>
                                <Text style={styles.overlayLabel}>
                                    Repetitions:{' '}
                                    <Text style={styles.overlayValueRepetitions} className="animate-pulse">
                                        {remainingReps} reps
                                    </Text>
                                </Text>
                            </View>
                        )} */}
                        <View style={{ alignItems: 'center' }}>
                            <Text style={styles.overlayLabel}>
                                Rest: <Text style={styles.overlayValueBold}>{intensity?.restDuration?.min || 0} secs</Text>
                            </Text>
                        </View>
                    </View>
                </View>
            </View>

            {/* Exercise Name */}
            <View style={styles.mainContent}>
                <View className="flex-row justify-between items-center mr-4">
                    <Text style={styles.exerciseName}>{currentExercise.name}</Text>

                    <TouchableOpacity onPress={handleSpeech}>
                        <Ionicons name={isSpeaking ? 'volume-high' : 'volume-mute'} size={wp(7)} color="black" />
                    </TouchableOpacity>
                </View>

                <Text style={styles.description}>{currentExercise.description}</Text>
            </View>
            <View style={styles.progressWrapper}>
                <AnimatedCircularProgress
                    size={wp(49)}
                    width={wp(3)}
                    fill={duration > 0 ? ((duration - remainingTime) / duration) * 100 : 0}
                    backgroundColor="#D1D1D1"
                    rotation={0}
                    lineCap="butt"
                    tintColor={dynamicColor}
                >
                    {() => (
                        <View style={{ alignItems: 'center' }}>
                            <Text className="font-norwester" style={styles.restRemaining}>
                                {remainingTime}
                            </Text>
                            <Text style={styles.secsText}>secs</Text>
                        </View>
                    )}
                </AnimatedCircularProgress>
                <View style={styles.controlsContainer}>
                    {/* PLAY / PAUSE */}
                    <TouchableOpacity style={[styles.controlButton, isPlaying ? styles.playing : styles.paused]} onPress={handlePlay}>
                        <Ionicons name={isPlaying ? 'pause' : 'play'} size={wp(5)} color="white" />
                        <Text className="font-norwester text-white text-xl" style={styles.playButtonText}>
                            {isPlaying ? 'PAUSE' : 'PLAY'}
                        </Text>
                    </TouchableOpacity>

                    {/* RESET */}
                    <TouchableOpacity style={styles.resetControlButton} onPress={handleResetWorkout}>
                        <Ionicons name="refresh" size={wp(5)} color="white" />
                        <Text style={styles.resetButton} className="font-norwester text-white text-xl">
                            Reset
                        </Text>
                    </TouchableOpacity>

                    {/* NEXT */}
                    {/*            <TouchableOpacity
                        style={[styles.controlButton, { backgroundColor: 'blue', paddingHorizontal: wp(5) }]}
                        onPress={() => {
                            Alert.alert('Skip Exercise?', 'Make sure you finished performing this exercise. Do you want go take a rest?', [
                                {
                                    text: 'Cancel',
                                    style: 'cancel',
                                },
                                {
                                    text: 'Yes',
                                    style: 'destructive',
                                    onPress: async () => {
                                        // Stop video & speech
                                        setIsPlaying(false);
                                        setIsResting(true);
                                    },
                                },
                            ]);
                        }}
                    >
                        <Ionicons name="play-skip-forward-outline" size={wp(5)} color="white" />
                        <Text style={[styles.playButtonText, { fontSize: wp(3.5) }]}>NEXT</Text>
                    </TouchableOpacity> */}
                </View>
            </View>
            {showStartCountdown && (
                <View style={styles.startOverlay}>
                    <Text style={styles.startCountdownText}>{startCountdown}</Text>
                </View>
            )}
        </View>
    );
};

export default ExerciseScreen;
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'white',
        alignItems: 'center',
    },

    centered: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: wp(5),
    },

    noExerciseText: {
        fontSize: wp(5),
        fontWeight: 'bold',
    },

    headerRow: {
        position: 'absolute',
        top: Platform.OS === 'android' ? StatusBar.currentHeight + hp(2) : hp(5.5),
        left: wp(4),
        right: wp(4),
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        zIndex: 10,
    },

    backButton: {
        backgroundColor: 'rgba(0,0,0,0.5)',
        padding: wp(2),
        borderRadius: wp(6),
    },

    progress: {
        fontFamily: 'Norwester',
        fontSize: wp(3),
        color: 'white',
        textShadowColor: 'rgba(0,0,0,0.8)',
        textShadowOffset: { width: 1, height: 1 },
        textShadowRadius: 3,
        backgroundColor: 'rgba(0,0,0,0.5)',
        paddingHorizontal: wp(2),
        paddingVertical: hp(0.5),
        borderRadius: wp(2),
    },

    videoContainer: {
        width: wp(100),
        height: hp(48),
        borderBottomLeftRadius: wp(3),
        borderBottomRightRadius: wp(3),
        overflow: 'hidden',
        position: 'relative',
        backgroundColor: '#000',
    },

    video: {
        width: '100%',
        height: '100%',
    },

    noVideoText: {
        color: 'gray',
        fontSize: wp(4),
        marginTop: hp(2),
        textAlign: 'center',
    },

    bottomOverlay: {
        position: 'absolute',
        bottom: hp(1),
        left: wp(3),
        right: wp(3),
        backgroundColor: 'rgba(0,0,0,0.5)',
        paddingVertical: hp(1),
        paddingHorizontal: wp(3),
        borderRadius: wp(3),
    },

    // overlayRow: {
    //     flexDirection: 'row',
    //     justifyContent: 'space-between',
    //     alignItems: 'center',
    // },
    overlayRow: {
        flexDirection: 'row',
        justifyContent: 'space-evenly',
        alignItems: 'center',
        width: '100%',
    },
    overlayLabel: {
        color: 'white',
        fontFamily: 'Norwester',
        fontSize: wp(3),
        textShadowColor: 'rgba(0, 0, 0, 0.7)',
        textShadowOffset: { width: 1, height: 1 },
        textShadowRadius: 2,
    },

    overlayValue: {
        color: '#FFB84D',
        fontFamily: 'Norwester',
        fontSize: wp(4),
    },
    overlayValueRepetitions: {
        color: '#FFB84D',
        fontFamily: 'Norwester',
        fontSize: wp(4.5),
    },

    overlayValueBold: {
        color: '#FFB84D',
        fontFamily: 'Norwester',
        fontSize: wp(4),
    },

    exerciseName: {
        fontSize: wp(8),
        fontFamily: 'Norwester',
        textShadowColor: 'rgba(0,0,0,0.3)',
        textShadowOffset: { width: 2, height: 2.5 },
        textShadowRadius: 1,
    },
    mainContent: {
        textAlign: 'left',
        padding: 15,
        marginTop: 5,
    },
    description: {
        fontFamily: 'Karla-Regular',
        fontSize: wp(3.5),
        textAlign: 'left',
        marginTop: 8,
        lineHeight: hp(1.8),
        textShadowColor: 'rgba(0,0,0,0.15)',
        textShadowOffset: { width: 1, height: 1 },
        textShadowRadius: 1,
        letterSpacing: -0.3,
    },
    overlayCategoryIntensity: {
        position: 'absolute',
        bottom: hp(7),
        left: wp(7.5),
    },
    categoryText: {
        color: 'white',
        fontFamily: 'Norwester',
        fontSize: wp(3.7),
        marginBottom: 2,
        textShadowColor: 'rgba(0,0,0,0.8)',
        textShadowOffset: { width: 2, height: 2 },
        textShadowRadius: 3,
    },
    categoryValueText: {
        color: 'orange',
    },
    restRemaining: {
        fontSize: wp(9),
        color: '#000',
        marginBottom: hp(0.5),
    },
    secsText: {
        fontFamily: 'Norwester',
        fontSize: wp(4),
        color: '#555',
        marginTop: hp(0.5),
    },
    controlsContainer: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        margnTop: 1,
        gap: 45,
    },
    controlButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'orange',
        paddingVertical: hp(1.2),
        paddingHorizontal: wp(9),
        borderRadius: wp(10),
        gap: 2,
    },
    playing: {
        backgroundColor: 'red',
    },
    paused: {
        backgroundColor: 'orange',
    },
    resetControlButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'gray',
        gap: 2,
        paddingVertical: hp(1.2),
        paddingHorizontal: wp(9),
        borderRadius: wp(10),
    },
    resetButton: {
        color: 'white',
        fontFamily: 'Norwester',
        textShadowColor: 'rgba(0,0,0,2)',
        textShadowOffset: { width: 1, height: 1 },
        textShadowRadius: 1,
        fontSize: wp(4),
    },
    playButtonText: {
        textShadowColor: 'rgba(0,0,0,1)',
        textShadowOffset: { width: 1, height: 1.5 },
        textShadowRadius: 1,
        fontSize: wp(4),
    },
    progressWrapper: {
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: hp(-0.5),
    },
    startOverlay: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0,0,0,0.7)',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 999,
    },

    startCountdownText: {
        fontSize: wp(20),
        color: 'white',
        fontFamily: 'Norwester',
    },
});
