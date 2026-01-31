import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import {
    heightPercentageToDP as hp,
    widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

export default function StartModal({ isModalVisible, toggleModal }) {
    const [selected, setSelected] = useState('recommended');

    return (
        <Modal visible={isModalVisible} transparent animationType="fade">
            <GestureHandlerRootView style={styles.flex}>
                {/* Overlay */}
                <View className="flex-1 bg-black/40 justify-center items-center">
                    {/* Modal */}
                    <View
                        className="bg-white rounded-2xl px-5 py-6"
                        style={styles.modal}
                    >
                        {/* Close */}
                        <TouchableOpacity
                            onPress={toggleModal}
                            activeOpacity={0.6}
                            className="absolute right-3 top-2"
                        >
                            <Ionicons name="close" size={25} color="#000" />
                        </TouchableOpacity>

                        {/* Title */}
                        <Text
                            className="text-center tracking-wide my-5"
                            style={styles.title}
                        >
                            CHOOSE YOUR EXERCISE TYPE
                        </Text>

                        {/* OPTIONS */}
                        <OptionCard
                            title="RECOMMENDED (WHOLE BODY EXERCISE)"
                            desc="This is a balanced routine for full-body activation."
                            active={selected === 'recommended'}
                            onPress={() => setSelected('recommended')}
                        />

                        <OptionCard
                            title="CUSTOM EXERCISE"
                            desc="You can rearrange the order of exercises as you prefer."
                            active={selected === 'custom'}
                            onPress={() => setSelected('custom')}
                        />

                        <OptionCard
                            title="PREFERRED ONLY"
                            desc="Select only the body part category you want to perform."
                            active={selected === 'preferred'}
                            onPress={() => setSelected('preferred')}
                        />

                        {/* START BUTTON */}
                        <TouchableOpacity
                            activeOpacity={0.6}
                            onPress={() => {
                                // START ACTION
                            }}
                            className="bg-black rounded-full items-center justify-center self-center mt-6"
                            style={styles.startBtn}
                        >
                            <Text style={styles.startText}>START EXERCISE</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </GestureHandlerRootView>
        </Modal>
    );
}

function OptionCard({ title, desc, active, onPress }) {
    return (
        <TouchableOpacity
            activeOpacity={0.65}
            onPress={onPress}
            className={`flex-row rounded-xl p-4 mb-3 ${
                active
                    ? 'border-2 border-black bg-neutral-100'
                    : 'border border-neutral-300'
            }`}
            style={{
                shadowColor: active ? '#000' : 'transparent',
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: active ? 0.25 : 0,
                shadowRadius: 3,
                elevation: active ? 3 : 0,
            }}
        >
            {/* RADIO */}
            <View className="mr-3 mt-1">
                <View
                    className={`w-5 h-5 rounded-full border-2 items-center justify-center ${
                        active ? 'border-black' : 'border-neutral-400'
                    }`}
                >
                    {active && (
                        <View className="w-2.5 h-2.5 rounded-full bg-black" />
                    )}
                </View>
            </View>

            {/* TEXT */}
            <View className="flex-1">
                <Text style={styles.optionTitle}>{title}</Text>
                <Text style={styles.optionDesc}>{desc}</Text>
            </View>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    flex: {
        flex: 1,
    },
    modal: {
        width: wp(88),
    },
    /* TEXT */
    title: {
        fontFamily: 'Norwester',
        fontSize: hp(2.2),
    },
    optionTitle: {
        fontFamily: 'Norwester',
        fontSize: hp(1.7),
        marginBottom: hp(0.4),
    },
    optionDesc: {
        fontFamily: 'Norwester',
        fontSize: hp(1.45),
        color: '#6b7280',
    },

    /* BUTTON */
    startBtn: {
        width: wp(40),
        height: hp(4.5),
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
        elevation: 6,
    },
    startText: {
        fontFamily: 'Norwester',
        fontSize: hp(1.9),
        color: '#fff',
    },
});
