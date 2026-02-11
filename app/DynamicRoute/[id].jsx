import { Ionicons } from '@expo/vector-icons';
import { Video } from 'expo-av';
import { useLocalSearchParams, useRouter } from 'expo-router';
import * as Speech from 'expo-speech';
import { useEffect, useMemo, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import {
    heightPercentageToDP as hp,
    widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

import { EXERCISE_ASSETS } from '../constants/exerciseAssets';
import { exercises } from '../constants/exerciseData';

export default function ExerciseDetails() {
    const { id } = useLocalSearchParams();
    const router = useRouter();
    const [isSpeaking, setIsSpeaking] = useState(false);

    const mergedExercises = useMemo(() => {
        return exercises.map((exercise) => ({
            ...exercise,
            ...(EXERCISE_ASSETS[exercise.id] || {}),
        }));
    }, []);

    const exercise = mergedExercises.find((ex) => ex.id === id);

    useEffect(() => {
        return () => {
            Speech.stop();
            setIsSpeaking(false);
        };
    }, []);

    if (!exercise) {
        return (
            <View style={styles.center}>
                <Text style={styles.errorText}>Exercise not found</Text>
            </View>
        );
    }

    const handleSpeech = () => {
        if (isSpeaking) {
            Speech.stop();
            setIsSpeaking(false);
        } else {
            Speech.speak(exercise.description, {
                rate: 1.0,
                onDone: () => setIsSpeaking(false),
                onStopped: () => setIsSpeaking(false),
            });
            setIsSpeaking(true);
        }
    };

    return (
        <View style={styles.container}>
            <View style={styles.videoContainer}>
                <Video
                    source={exercise.video}
                    style={styles.video}
                    resizeMode="cover"
                    isLooping
                    shouldPlay
                />

                <View style={styles.videoOverlay} />

                <TouchableOpacity
                    style={styles.backButton}
                    onPress={() => router.back()}
                >
                    <Ionicons
                        name="chevron-back-outline"
                        size={wp(7)}
                        color="#fff"
                    />
                </TouchableOpacity>
            </View>

            <View style={styles.contentBackground}>
                <View style={styles.contentContainer}>
                    <View style={styles.headerRow}>
                        <Text style={styles.title}>{exercise.name}</Text>
                    </View>

                    <Text style={styles.description}>
                        {exercise.description}
                    </Text>

                    <TouchableOpacity
                        style={styles.readButton}
                        onPress={handleSpeech}
                    >
                        <Ionicons
                            name={
                                isSpeaking
                                    ? 'volume-mute-outline'
                                    : 'volume-high-outline'
                            }
                            size={wp(5)}
                            color="#fff"
                            style={styles.soundIcon}
                        />
                        <Text style={styles.readButtonText}>
                            {isSpeaking ? 'Stop Reading' : 'Click to Read'}
                        </Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    videoContainer: {
        width: wp(100),
        height: hp(60),
        overflow: 'hidden',
        position: 'relative',
    },
    video: {
        width: '100%',
        height: '100%',
    },
    videoOverlay: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0,0,0,0.15)', // adjust opacity here
    },
    backButton: {
        position: 'absolute',
        top: hp(7),
        left: wp(5),
        backgroundColor: 'rgba(0,0,0,0.4)',
        padding: wp(2.5),
        borderRadius: wp(8),
    },
    contentBackground: {
        flex: 1,
        backgroundColor: '#f2f2f2',
        borderTopLeftRadius: wp(8),
        borderTopRightRadius: wp(8),
        marginTop: hp(-2.5),
    },
    contentContainer: {
        flex: 1,
        paddingHorizontal: wp(9),
        paddingTop: hp(6),
        paddingBottom: hp(5),
        alignItems: 'center',
    },
    headerRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        width: '100%',
        marginBottom: hp(2),
    },
    title: {
        fontFamily: 'Norwester',
        fontSize: wp(9),
        color: 'black',
        letterSpacing: -1.5,
        textShadowColor: 'rgba(0,0,0,0.2)',
        textShadowOffset: { width: 1, height: 4 },
        textShadowRadius: 1,
    },

    description: {
        fontFamily: 'Karla-Regular',
        fontSize: wp(4.5),
        color: 'black',
        lineHeight: hp(2.5),
        letterSpacing: -1,
        textAlign: 'justify',
        width: '100%',
        marginBottom: hp(3),
        textShadowColor: 'rgba(0,0,0,0.1)',
        textShadowOffset: { width: 2, height: 3 },
        textShadowRadius: 1,
    },
    readButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#f97316',
        paddingVertical: hp(2),
        paddingHorizontal: wp(6),
        borderRadius: wp(6),
        alignSelf: 'flex-start',
    },
    readButtonText: {
        color: '#fff',
        fontSize: wp(4),
        fontWeight: '600',
        fontFamily: 'Karla-Regular',
        textShadowColor: 'rgba(0,0,0,1)',
        textShadowOffset: { width: 1, height: 1 },
        textShadowRadius: 3,
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    errorText: {
        color: 'red',
        fontSize: wp(5),
        textAlign: 'center',
    },
    soundIcon: {
        marginRight: wp(2),
        textShadowColor: 'rgba(0,0,0,1)',
        textShadowOffset: { width: 1, height: 1 },
        textShadowRadius: 3,
    },
});
