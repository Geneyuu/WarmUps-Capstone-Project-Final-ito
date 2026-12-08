import { useState } from 'react';
import { Image, Modal, StyleSheet, Text, View } from 'react-native';
import { useDispatch } from 'react-redux';

import Button from '@/components/Button';
import IntensityOption from '@/components/IntensityOption';
import { intensityLevels } from '@/constants/intensity';
import { colors, textStyles } from '@/constants/theme';
import { saveIntensity } from '@/store/exercisesSlice';

// Shown on the Home screen until the user picks a warm-up level.
export default function IntensityModal({ visible }) {
    const dispatch = useDispatch();
    const [selected, setSelected] = useState('beginner');

    return (
        <Modal visible={visible} transparent animationType="fade" statusBarTranslucent>
            <View style={styles.backdrop}>
                <View style={styles.card}>
                    <View style={styles.icon}>
                        <Image source={require('@/assets/images/logo/applogo_modified.png')} style={styles.logo} />
                    </View>
                    <Text style={[textStyles.title, styles.center]}>What is your level?</Text>
                    <Text style={[textStyles.caption, styles.center, styles.subtitle]}>We use it to set the timers and video speed of every exercise.</Text>

                    {intensityLevels.map((level) => (
                        <IntensityOption key={level.id} level={level} isSelected={selected === level.id} onPress={() => setSelected(level.id)} />
                    ))}

                    <Button title="Continue" onPress={() => dispatch(saveIntensity(selected))} style={styles.button} />
                    <Text style={[textStyles.caption, styles.center]}>You can change this anytime in Settings.</Text>
                </View>
            </View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    backdrop: {
        flex: 1,
        padding: 20,
        justifyContent: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.75)',
    },
    card: {
        padding: 24,
        backgroundColor: colors.background,
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: 28,
    },
    icon: {
        width: 60,
        height: 60,
        marginBottom: 16,
        alignSelf: 'center',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: colors.white,
        borderRadius: 30,
    },
    logo: {
        width: 32,
        height: 32,
    },
    center: {
        textAlign: 'center',
    },
    subtitle: {
        marginTop: 6,
        marginBottom: 20,
    },
    button: {
        marginTop: 8,
        marginBottom: 14,
    },
});
