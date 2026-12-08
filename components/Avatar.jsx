import { Ionicons } from '@expo/vector-icons';
import { Image, StyleSheet, Text, View } from 'react-native';

import { colors, fonts } from '@/constants/theme';

// Round profile picture. Without a photo it shows the first letter of the name.
export default function Avatar({ name, image, size }) {
    const circle = { width: size, height: size, borderRadius: size / 2 };

    if (image) {
        return <Image source={{ uri: image }} style={circle} accessibilityLabel="Profile photo" />;
    }

    return (
        <View style={[styles.placeholder, circle]}>
            {name ? <Text style={[styles.initial, { fontSize: size * 0.42 }]}>{name[0].toUpperCase()}</Text> : <Ionicons name="person" size={size / 2} color={colors.black} />}
        </View>
    );
}

const styles = StyleSheet.create({
    placeholder: {
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: colors.white,
    },
    initial: {
        fontFamily: fonts.bold,
        color: colors.black,
    },
});
