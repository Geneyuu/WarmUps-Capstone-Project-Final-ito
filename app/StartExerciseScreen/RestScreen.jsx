import { Video } from 'expo-av';
import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { AnimatedCircularProgress } from 'react-native-circular-progress';
import {
    heightPercentageToDP as hp,
    widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

const RestScreen = ({
    restDuration,
    nextPreviewVideoSource,
    nextExerciseName,
    onRestComplete,
}) => {
    const [restTime, setRestTime] = useState(restDuration);

    useEffect(() => {
        if (restTime < 0) return;

        if (restTime === 0) {
            const timeout = setTimeout(() => {
                onRestComplete();
            }, 1000);

            return () => clearTimeout(timeout);
        }

        const interval = setInterval(() => {
            setRestTime((prev) => prev - 1);
        }, 1000);

        return () => clearInterval(interval);
    }, [restTime]);

    useEffect(() => {
        setRestTime(restDuration);
    }, [restDuration]);

    return (
        <View style={styles.container}>
            <Text style={styles.restingTitle}>Take a Rest</Text>

            <AnimatedCircularProgress
                size={wp(60)}
                width={wp(5)}
                fill={restDuration > 0 ? (restTime / restDuration) * 100 : 0}
                tintColor="green"
                backgroundColor="#D1D1D1"
                rotation={0}
                lineCap="square"
            >
                {() => (
                    <View style={{ alignItems: 'center' }}>
                        <Text style={styles.restingTimer}>{restTime}</Text>
                        <Text style={styles.restingSecs}>secs</Text>
                    </View>
                )}
            </AnimatedCircularProgress>

            <Text style={styles.restingSubtitle}>Next Exercise:</Text>

            <View style={styles.nextExercisePreview}>
                <Video
                    style={styles.nextExerciseVideo}
                    source={nextPreviewVideoSource}
                    resizeMode="cover"
                    shouldPlay
                    isLooping
                />
                <Text style={styles.nextExerciseName}>{nextExerciseName}</Text>
            </View>
        </View>
    );
};

export default RestScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    restingTitle: {
        fontFamily: 'Norwester',
        fontSize: wp(8),
        marginBottom: hp(5),
    },
    restingTimer: {
        fontFamily: 'Norwester',
        fontSize: wp(11),
    },
    restingSecs: {
        fontFamily: 'Norwester',
        fontSize: wp(4),
    },
    restingSubtitle: {
        alignSelf: 'flex-start',
        marginLeft: wp(8),
        marginTop: hp(3),
        fontSize: wp(4.5),
        fontFamily: 'Norwester',
    },
    nextExercisePreview: {
        marginTop: hp(2),
        alignItems: 'center',
    },
    nextExerciseVideo: {
        width: wp(70),
        height: hp(20),
        borderRadius: wp(4),
    },
    nextExerciseName: {
        fontFamily: 'Norwester',
        fontSize: wp(6),
        marginTop: hp(2),
    },
});
