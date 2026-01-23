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

    useEffect(() => {
        if (visible) {
            setTempName(userName);
        }
    }, [visible, userName]);

    const handleSave = () => {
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
                        <Text className="text-lg text-gray-700">✕</Text>
                    </TouchableOpacity>

                    {/* PROFILE IMAGE */}
                    <View className="relative mb-3">
                        <Image
                            source={require('../../assets/images/logo/applogo_modified.png')}
                            style={styles.profileImage}
                        />
                        <View className="absolute bottom-1 right-1 bg-white rounded-full p-1 shadow">
                            <Text className="text-xs">📷</Text>
                        </View>
                    </View>

                    {/* ROLE BADGE */}
                    <View className="bg-amber-500 px-4 py-1.5 rounded-full mb-3">
                        <Text className="text-[11px] font-bold text-white">
                            APPLICATION OWNER
                        </Text>
                    </View>

                    {/* NAME INPUT */}
                    <TextInput
                        value={tempName}
                        onChangeText={setTempName}
                        maxLength={12}
                        placeholder="Enter your name"
                        placeholderTextColor="#999"
                        className="text-xl font-bold mb-4 text-center text-black"
                        style={styles.nameInput}
                    />

                    {/* SAVE BUTTON */}
                    <TouchableOpacity
                        className="bg-gray-200 rounded-xl items-center"
                        style={styles.saveBtn}
                        activeOpacity={0.8}
                        onPress={handleSave}
                    >
                        <Text className="font-bold text-gray-700 text-sm">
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
    },
    saveBtn: {
        width: '85%',
        paddingVertical: hp(1.6),
    },
});
