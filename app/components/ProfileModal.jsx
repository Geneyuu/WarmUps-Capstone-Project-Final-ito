import { useEffect, useState } from 'react';
import {
    Image,
    Modal,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import {
    heightPercentageToDP as hp,
    widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { useDispatch, useSelector } from 'react-redux';
import { saveProfile } from '../store/thunks/saveProfile';

const ProfileModal = ({ visible, onClose }) => {
    const dispatch = useDispatch();

    const userName = useSelector(state => state.profileData.userName);
    const [tempName, setTempName] = useState(userName);

    // 🔴 validation
    const isTooLong = tempName.length > 10;

    useEffect(() => {
        if (visible) {
            setTempName(userName);
        }
    }, [visible, userName]);

    const handleSave = () => {
        if (isTooLong) return;
        dispatch(saveProfile(tempName));
        onClose();
    };

    return (
        <Modal
            visible={visible}
            transparent
            animationType="fade"
            statusBarTranslucent
        >
            {/* BACKDROP */}
            <View className="flex-1 bg-black/40 justify-center items-center">
                {/* CARD */}
                <View
                    className="bg-white rounded-2xl items-center relative"
                    style={styles.card}
                >
                    {/* CLOSE */}
                    <TouchableOpacity
                        className="absolute top-3 right-3 z-10"
                        onPress={onClose}
                    >
                        <Text style={styles.norwesterText}>✕</Text>
                    </TouchableOpacity>

                    {/* PROFILE IMAGE */}
                    <View className="relative mb-3">
                        <Image
                            source={require('../../assets/images/logo/applogo_modified.png')}
                            style={styles.profileImage}
                        />
                        <View className="absolute bottom-1 right-1 bg-white rounded-full p-1 shadow">
                            <Text style={styles.norwesterTextSmall}>📷</Text>
                        </View>
                    </View>

                    {/* ROLE BADGE */}
                    <View className="bg-amber-500 px-4 py-1.5 rounded-full mb-3">
                        <Text style={styles.roleText}>SET YOUR NICKNAME</Text>
                    </View>

                    {/* NAME INPUT */}
                    <TextInput
                        value={tempName}
                        onChangeText={setTempName}
                        placeholder="Enter your name"
                        placeholderTextColor="#999"
                        style={styles.nameInput}
                    />

                    {/* ERROR TEXT */}
                    {isTooLong && (
                        <Text style={styles.errorText}>
                            Maximum of 10 characters only
                        </Text>
                    )}

                    {/* SAVE BUTTON */}
                    <TouchableOpacity
                        style={[
                            styles.saveBtn,
                            isTooLong && styles.saveBtnDisabled,
                        ]}
                        activeOpacity={0.8}
                        onPress={handleSave}
                        disabled={isTooLong}
                    >
                        <Text
                            style={[
                                styles.saveText,
                                isTooLong && styles.saveTextDisabled,
                            ]}
                        >
                            SAVE PROFILE
                        </Text>
                    </TouchableOpacity>
                </View>
            </View>
        </Modal>
    );
};

export default ProfileModal;

const styles = StyleSheet.create({
    card: {
        width: wp(80),
        paddingVertical: hp(3),
    },

    profileImage: {
        width: wp(25),
        height: wp(25),
        borderRadius: wp(12.5),
    },

    nameInput: {
        width: wp(70),
        marginBottom: 4,
        fontFamily: 'Norwester',
        fontSize: 20,
        textAlign: 'center',
        color: '#000',
    },

    // 🔤 TEXT STYLES (ALL NORWESTER)
    norwesterText: {
        fontFamily: 'Norwester',
        fontSize: 18,
        color: '#374151',
    },

    norwesterTextSmall: {
        fontFamily: 'Norwester',
        fontSize: 12,
    },

    roleText: {
        fontFamily: 'Norwester',
        fontSize: 11,
        color: '#fff',
        letterSpacing: 1,
    },

    errorText: {
        fontFamily: 'Norwester',
        color: 'red',
        fontSize: 12,
        marginBottom: 8,
    },

    saveBtn: {
        width: '85%',
        paddingVertical: hp(1.6),
        marginTop: hp(1),
        backgroundColor: '#E5E7EB',
        borderRadius: 12,
        alignItems: 'center',
    },

    saveBtnDisabled: {
        backgroundColor: '#D1D5DB',
    },

    saveText: {
        fontFamily: 'Norwester',
        fontSize: 14,
        color: '#374151',
    },

    saveTextDisabled: {
        color: '#9CA3AF',
    },
});
