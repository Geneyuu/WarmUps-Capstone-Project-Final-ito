import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { useState } from 'react';
import { KeyboardAvoidingView, Modal, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';

import Avatar from '@/components/Avatar';
import Button from '@/components/Button';
import { colors, fonts, textStyles } from '@/constants/theme';
import { saveProfile } from '@/store/profileSlice';

const MAX_NAME_LENGTH = 15;

// Lets the user change their name and photo.
// The parent only renders it while it is open, so it always starts from the saved profile.
export default function ProfileModal({ onClose }) {
    const dispatch = useDispatch();
    const profile = useSelector((state) => state.profile);
    const [name, setName] = useState(profile.name);
    const [image, setImage] = useState(profile.image);

    async function pickImage() {
        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ['images'],
            allowsEditing: true,
            aspect: [1, 1],
            quality: 0.5, // smaller file, still sharp for a profile picture
        });

        if (!result.canceled) {
            setImage(result.assets[0].uri);
        }
    }

    function handleSave() {
        dispatch(saveProfile({ name: name.trim(), image }));
        onClose();
    }

    return (
        <Modal visible transparent animationType="fade" statusBarTranslucent onRequestClose={onClose}>
            <KeyboardAvoidingView behavior="padding" style={styles.backdrop}>
                <View style={styles.card}>
                    <Text style={[textStyles.title, styles.center]}>Your profile</Text>

                    <Pressable onPress={pickImage} accessibilityRole="button" accessibilityLabel="Change photo" style={styles.avatar}>
                        <Avatar name={name} image={image} size={104} />
                        <View style={styles.cameraBadge}>
                            <Ionicons name="camera" size={18} color={colors.black} />
                        </View>
                    </Pressable>

                    <View style={styles.labelRow}>
                        <Text style={textStyles.eyebrow}>Nickname</Text>
                        <Text style={textStyles.caption}>
                            {name.length}/{MAX_NAME_LENGTH}
                        </Text>
                    </View>
                    <TextInput
                        value={name}
                        onChangeText={setName}
                        maxLength={MAX_NAME_LENGTH}
                        placeholder="Enter your nickname"
                        placeholderTextColor={colors.textMuted}
                        style={styles.input}
                        keyboardAppearance="dark"
                    />

                    <View style={styles.buttons}>
                        <Button title="Cancel" variant="secondary" onPress={onClose} style={styles.flex} />
                        <Button title="Save" onPress={handleSave} disabled={name.trim() === ''} style={styles.flex} />
                    </View>
                </View>
            </KeyboardAvoidingView>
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
    center: {
        textAlign: 'center',
    },
    avatar: {
        marginTop: 20,
        marginBottom: 24,
        alignSelf: 'center',
    },
    cameraBadge: {
        position: 'absolute',
        right: 0,
        bottom: 0,
        width: 36,
        height: 36,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: colors.white,
        borderWidth: 3,
        borderColor: colors.background,
        borderRadius: 18,
    },
    labelRow: {
        marginBottom: 8,
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    input: {
        height: 54,
        paddingHorizontal: 16,
        backgroundColor: colors.card,
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: 16,
        fontFamily: fonts.semibold,
        fontSize: 17,
        color: colors.text,
    },
    buttons: {
        marginTop: 24,
        flexDirection: 'row',
        gap: 12,
    },
    flex: {
        flex: 1,
    },
});
