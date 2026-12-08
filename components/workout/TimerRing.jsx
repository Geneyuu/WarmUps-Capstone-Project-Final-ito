import { Easing, StyleSheet, Text, View } from 'react-native';
import { AnimatedCircularProgress } from 'react-native-circular-progress';

import { fonts } from '@/constants/theme';
import { formatTime } from '@/utils/exercises';

// A ring that slowly empties while the time runs out, with the time in the middle.
export default function TimerRing({ size, timeLeft, totalTime, color, trackColor, textColor, label }) {
    return (
        <AnimatedCircularProgress
            size={size}
            width={size * 0.07}
            prefill={100}
            fill={(timeLeft / totalTime) * 100}
            duration={1000}
            easing={Easing.linear}
            rotation={0}
            lineCap="round"
            tintColor={color}
            backgroundColor={trackColor}
        >
            {() => (
                <View style={styles.center}>
                    <Text style={[styles.time, { fontSize: size * 0.26, letterSpacing: size * -0.01, color: textColor }]}>{formatTime(timeLeft)}</Text>
                    <Text style={[styles.label, { color: textColor }]}>{label}</Text>
                </View>
            )}
        </AnimatedCircularProgress>
    );
}

const styles = StyleSheet.create({
    center: {
        alignItems: 'center',
    },
    time: {
        fontFamily: fonts.bold,
        fontVariant: ['tabular-nums'], // every digit has the same width, so the time does not jump
    },
    label: {
        fontFamily: fonts.mono,
        fontSize: 11,
        letterSpacing: 1,
        textTransform: 'uppercase',
        opacity: 0.7,
    },
});
