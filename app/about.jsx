import { Ionicons } from '@expo/vector-icons';
import Constants from 'expo-constants';
import { useRouter } from 'expo-router';
import { Image, Linking, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import Avatar from '@/components/Avatar';
import IconButton from '@/components/IconButton';
import { colors, fonts, textStyles } from '@/constants/theme';

const developers = [
    { name: 'Christian Bajao', email: 'christian.bajao@cvsu.edu.ph' },
    { name: 'Eugene Escario', email: 'eugene.escario@cvsu.edu.ph' },
    { name: 'James Lennard Sabellano', email: 'james.sabellano@cvsu.edu.ph' },
];

// Opened from the Settings tab
export default function AboutScreen() {
    const router = useRouter();

    return (
        <SafeAreaView edges={['top']} style={styles.screen}>
            <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
                <IconButton icon="chevron-back" label="Go back" onPress={() => router.back()} />
                <Text style={[textStyles.title, styles.title]}>About us</Text>

                <View style={styles.brandCard}>
                    <Image source={require('@/assets/images/logo/applogo_modified.png')} style={styles.logo} />
                    <View style={styles.flex}>
                        <Text style={styles.wordmark}>WarmUps</Text>
                        <Text style={styles.brandText}>Basketball warm-up exercises</Text>
                    </View>
                    <View style={styles.version}>
                        <Text style={styles.versionText}>v{Constants.expoConfig.version}</Text>
                    </View>
                </View>

                <Text style={styles.sectionTitle}>About the app</Text>
                <Text style={styles.paragraph}>WarmUps guides basketball players through a proper warm-up before every game, with video demos, a voice coach, and timers that match your level.</Text>

                <Text style={styles.sectionTitle}>Developers</Text>
                <View style={styles.card}>
                    {developers.map((developer, index) => (
                        <Pressable
                            key={developer.email}
                            onPress={() => Linking.openURL(`mailto:${developer.email}`)}
                            accessibilityRole="button"
                            accessibilityLabel={`Email ${developer.name}`}
                            style={({ pressed }) => [styles.developer, index > 0 && styles.divider, pressed && styles.pressed]}
                        >
                            <Avatar name={developer.name} size={44} />
                            <View style={styles.flex}>
                                <Text style={textStyles.label}>{developer.name}</Text>
                                <Text style={textStyles.caption}>{developer.email}</Text>
                            </View>
                            <Ionicons name="mail-outline" size={20} color={colors.textMuted} />
                        </Pressable>
                    ))}
                </View>

                <View style={styles.footer}>
                    <Image source={require('@/assets/images/logo/cvsulogo.png')} style={styles.schoolLogo} />
                    <Text style={textStyles.label}>Cavite State University</Text>
                    <Text style={textStyles.caption}>© 2025 Cavite State University. All rights reserved.</Text>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: colors.background,
    },
    content: {
        padding: 20,
        paddingBottom: 48,
    },
    title: {
        marginTop: 16,
    },
    flex: {
        flex: 1,
    },
    brandCard: {
        marginTop: 16,
        padding: 20,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 14,
        backgroundColor: colors.white,
        borderRadius: 24,
    },
    logo: {
        width: 56,
        height: 56,
    },
    wordmark: {
        fontFamily: fonts.bold,
        fontSize: 26,
        lineHeight: 30,
        letterSpacing: -1,
        color: colors.black,
    },
    brandText: {
        fontFamily: fonts.medium,
        fontSize: 13,
        color: colors.black,
    },
    version: {
        paddingHorizontal: 10,
        paddingVertical: 4,
        backgroundColor: colors.black,
        borderRadius: 10,
    },
    versionText: {
        fontFamily: fonts.bold,
        fontSize: 12,
        color: colors.white,
    },
    sectionTitle: {
        ...textStyles.heading,
        marginTop: 28,
        marginBottom: 10,
    },
    paragraph: {
        ...textStyles.body,
        color: colors.textMuted,
    },
    card: {
        paddingHorizontal: 16,
        backgroundColor: colors.card,
        borderRadius: 22,
    },
    developer: {
        paddingVertical: 14,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    divider: {
        borderTopWidth: 1,
        borderTopColor: colors.border,
    },
    pressed: {
        opacity: 0.6,
    },
    footer: {
        marginTop: 36,
        alignItems: 'center',
        gap: 4,
    },
    schoolLogo: {
        width: 56,
        height: 49,
        marginBottom: 6,
    },
});
