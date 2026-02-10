import { Ionicons } from '@expo/vector-icons';
import { Video } from 'expo-av';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useRef, useState } from 'react';
import {
    Platform,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import {
    heightPercentageToDP as hp,
    widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { EXERCISE_ASSETS } from '../constants/exerciseAssets';

const ExerciseScreen = () => {
    const router = useRouter();
    const { type, exercises, intensityValue } = useLocalSearchParams();
    const parsedExercises = exercises ? JSON.parse(exercises) : [];
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isVideoLoaded, setIsVideoLoaded] = useState(false);

    const videoRef = useRef(null);
    const currentExercise = parsedExercises[currentIndex];
    const intensity = currentExercise?.selectedIntensity;

    const videoSource = currentExercise
        ? EXERCISE_ASSETS[currentExercise.id]?.video
        : null;

    if (!currentExercise) {
        return (
            <View style={styles.centered}>
                <Text style={styles.noExerciseText}>No exercise found</Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            {/* Header */}
            <View style={styles.headerRow}>
                <TouchableOpacity
                    style={styles.backButton}
                    onPress={() => router.back()}
                >
                    <Ionicons
                        name="chevron-back-outline"
                        size={28}
                        color="white"
                    />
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
                        source={videoSource}
                        useNativeControls
                        resizeMode="cover"
                        isLooping
                        shouldPlay
                        onLoad={() => setIsVideoLoaded(true)}
                        style={styles.video}
                    />
                ) : (
                    <Text style={styles.noVideoText}>No video available</Text>
                )}

                <View style={styles.overlayCategoryIntensity}>
                    <Text style={styles.categoryText}>
                        Category:{' '}
                        <Text style={styles.categoryValueText}>
                            {type.toUpperCase()}
                        </Text>
                    </Text>
                    <Text style={styles.categoryText}>
                        WarmUp Intensity:{' '}
                        <Text style={styles.categoryValueText}>
                            {intensityValue.toUpperCase()}
                        </Text>
                    </Text>
                </View>

                {/* Bottom Overlay */}
                <View style={styles.bottomOverlay}>
                    <View style={styles.overlayRow}>
                        <Text style={styles.overlayLabel}>
                            Duration:{' '}
                            <Text style={styles.overlayValue}>
                                {intensity?.duration?.min || 0} secs
                            </Text>
                        </Text>

                        <Text style={styles.overlayLabel}>
                            Repetitions:{' '}
                            <Text style={styles.overlayValueBold}>
                                {intensity?.repetitions?.min || 0} secs
                            </Text>
                        </Text>

                        <Text style={styles.overlayLabel}>
                            Rest:{' '}
                            <Text style={styles.overlayValueBold}>
                                {intensity?.restDuration?.min || 0} secs
                            </Text>
                        </Text>
                    </View>
                </View>
            </View>

            {/* Exercise Name */}
            <View style={styles.mainContent}>
                <Text style={styles.exerciseName}>{currentExercise.name}</Text>
                <Text style={styles.description}>
                    {currentExercise.description}
                </Text>
            </View>
        </View>
    );
};

export default ExerciseScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'white',
        alignItems: 'flex-start',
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
        top:
            Platform.OS === 'android'
                ? StatusBar.currentHeight + hp(2)
                : hp(5.5),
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
        height: hp(52),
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
        bottom: hp(2),
        left: wp(5),
        right: wp(5),
        backgroundColor: 'rgba(0,0,0,0.5)',
        paddingVertical: hp(1),
        paddingHorizontal: wp(3),
        borderRadius: wp(3),
    },

    overlayRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    overlayLabel: {
        color: 'white',
        fontFamily: 'Norwester',
        fontSize: wp(3.7),
        textShadowColor: 'rgba(0, 0, 0, 0.7)',
        textShadowOffset: { width: 1, height: 1 },
        textShadowRadius: 2,
    },

    overlayValue: {
        color: '#FFB84D',
        fontFamily: 'Norwester',
        fontSize: wp(3.7),
    },

    overlayValueBold: {
        color: '#FFB84D',
        fontFamily: 'Norwester',
        fontSize: wp(3.7),
    },

    exerciseName: {
        fontSize: wp(7),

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
        lineHeight: hp(1.6),
        textShadowColor: 'rgba(0,0,0,0.2)',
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
});
