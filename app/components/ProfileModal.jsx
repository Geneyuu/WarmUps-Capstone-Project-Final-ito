import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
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
import { saveProfileImage } from '../store/thunks/saveProfileImage';

const ProfileModal = ({ visible, onClose }) => {
    const dispatch = useDispatch();

    const userName = useSelector((state) => state.profileData.userName);
    const [tempName, setTempName] = useState(userName);
    const profileImage = useSelector((state) => state.profileData.profileImage);

    const [tempImage, setTempImage] = useState(profileImage);

    const isTooLong = tempName.length > 15;

    const pickImage = async () => {
        const permission =
            await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (!permission.granted) return;

        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: true,
            aspect: [1, 1],
            quality: 0.5,
        });

        if (!result.canceled) {
            const uri = result.assets[0].uri;

            // Check file size
            try {
                const fileInfo = await fetch(uri);
                const blob = await fileInfo.blob();
                const sizeInMB = blob.size / (1024 * 1024);

                if (sizeInMB > 1) {
                    alert(
                        'Image is too big! Please choose an image under 1 MB.',
                    );
                    return; // don't set the image
                }

                setTempImage(uri); // only set if size is ok
            } catch (error) {
                console.log('Error checking image size:', error);
                alert('Something went wrong. Try again.');
            }
        }
    };

    useEffect(() => {
        if (visible) {
            setTempName(userName);
            setTempImage(profileImage);
        }
    }, [visible, userName, profileImage]);

    const handleSave = () => {
        if (isTooLong) return;

        dispatch(saveProfile(tempName));

        if (tempImage) {
            dispatch(saveProfileImage(tempImage));
        }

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
                        <TouchableOpacity onPress={pickImage}>
                            <Image
                                source={
                                    tempImage
                                        ? { uri: tempImage }
                                        : require('../../assets/images/logo/default-logo.webp')
                                }
                                style={styles.profileImage}
                            />

                            {/* TRANSPARENT OVERLAY */}
                            <View style={styles.imageOverlay}>
                                <Ionicons
                                    name="camera-outline"
                                    size={24}
                                    color="#fff"
                                />
                                <Text style={styles.overlayText}>
                                    Change Photo
                                </Text>
                            </View>
                        </TouchableOpacity>
                    </View>

                    {/* ROLE BADGE */}
                    <View className="bg-amber-500 px-4 py-1.5 rounded-full mb-3">
                        <Text style={styles.roleText}>Set your Nickname</Text>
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
                            Maximum of 15 characters only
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
                            Save Profile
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

    // 🔤 TEXT STYLES (ALL NORWESTER)
    norwesterText: {
        fontFamily: 'Norwester',
        fontSize: 18,
        color: '#374151',
    },

    roleText: {
        fontFamily: 'Karla-SemiBold',
        fontSize: 12,
        color: '#fff',
        letterSpacing: -0.5,
    },

    nameInput: {
        width: wp(70),
        marginBottom: 4,
        fontFamily: 'Norwester',
        fontSize: 20,
        textAlign: 'center',
        color: '#000',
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
        fontFamily: 'Karla-SemiBold',
        fontSize: 16,
        color: '#374151',
        letterSpacing: -0.6,
    },

    saveTextDisabled: {
        color: '#9CA3AF',
    },

    // IMAGE OVERLAY
    imageOverlay: {
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        backgroundColor: 'rgba(0,0,0,0.4)',
        borderRadius: wp(12.5),
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'column',
    },

    overlayText: {
        color: '#fff',
        fontFamily: 'Karla-Regular',
        fontSize: 10,
        marginTop: 4,
        letterSpacing: -0.3,
    },
});
