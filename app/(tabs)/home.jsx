import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useFocusEffect, useRouter } from 'expo-router';
import { useVideoPlayer, VideoView } from 'expo-video';
import { useCallback, useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSelector } from 'react-redux';

import Avatar from '@/components/Avatar';
import Button from '@/components/Button';
import IntensityModal from '@/components/IntensityModal';
import ProfileModal from '@/components/ProfileModal';
import { categories } from '@/constants/categories';
import { exerciseAssets } from '@/constants/exerciseAssets';
import { intensityLevels } from '@/constants/intensity';
import { colors, fonts, textStyles } from '@/constants/theme';
import { getCategoryExercises, getTimes, getTotalMinutes } from '@/utils/exercises';

function getGreeting() {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
}

export default function HomeScreen() {
    const router = useRouter();
    const exercises = useSelector((state) => state.exercises.list);
    const savedIntensity = useSelector((state) => state.exercises.intensity);
    const profile = useSelector((state) => state.profile);
    const [isProfileOpen, setIsProfileOpen] = useState(false);

    // 6 random exercises, picked once when the screen opens
    const [featured] = useState(() => [...exercises].sort(() => Math.random() - 0.5).slice(0, 6));

    const intensity = savedIntensity ?? 'beginner';
    const level = intensityLevels.find((item) => item.id === intensity);
    const today = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });

    return (
        <SafeAreaView edges={['top']} style={styles.screen}>
            <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
                {/* Header */}
                <View style={styles.header}>
                    <Text style={textStyles.caption}>{today}</Text>
                    <View style={styles.headerRight}>
                        <Pressable onPress={() => router.push('/settings')} accessibilityRole="button" accessibilityLabel="Change level" style={styles.levelChip}>
                            <Ionicons name="flash-outline" size={14} color={colors.white} />
                            <Text style={styles.levelText}>{level.label}</Text>
                        </Pressable>
                        <Pressable onPress={() => setIsProfileOpen(true)} accessibilityRole="button" accessibilityLabel="Edit profile">
                            <Avatar name={profile.name} image={profile.image} size={40} />
                        </Pressable>
                    </View>
                </View>
                <Text style={styles.greeting}>
                    {getGreeting()}, <Text style={styles.name}>{profile.name || 'Player'}!</Text>
                </Text>

                <HeroCard exercise={featured[0]} exerciseCount={exercises.length} minutes={getTotalMinutes(exercises, intensity)} onStart={() => router.push('/start')} />

                {/* Categories */}
                <Text style={styles.sectionTitle}>Categories</Text>
                <View style={styles.grid}>
                    {categories.map((category) => (
                        <CategoryCard key={category.id} category={category} count={getCategoryExercises(exercises, category.id).length} onPress={() => router.push(`/category/${category.id}`)} />
                    ))}
                </View>

                {/* Featured */}
                <View style={styles.sectionRow}>
                    <Text style={styles.sectionTitle}>Featured</Text>
                    <Pressable onPress={() => router.push('/search')} accessibilityRole="button" hitSlop={12}>
                        <Text style={styles.seeAll}>See all</Text>
                    </Pressable>
                </View>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.featuredList} style={styles.featuredScroll}>
                    {featured.map((exercise) => (
                        <FeaturedCard key={exercise.id} exercise={exercise} seconds={getTimes(exercise, intensity).duration} onPress={() => router.push(`/exercise/${exercise.id}`)} />
                    ))}
                </ScrollView>
            </ScrollView>

            <IntensityModal visible={savedIntensity === null} />
            {isProfileOpen && <ProfileModal onClose={() => setIsProfileOpen(false)} />}
        </SafeAreaView>
    );
}

// Card with a looping exercise video and the start button
function HeroCard({ exercise, exerciseCount, minutes, onStart }) {
    const player = useVideoPlayer(exerciseAssets[exercise.id].video, (newPlayer) => {
        newPlayer.loop = true;
        newPlayer.muted = true;
    });

    // Only play while the Home tab is on screen, to save battery
    useFocusEffect(
        useCallback(() => {
            player.play();
            return () => player.pause();
        }, [player]),
    );

    return (
        <View style={styles.hero}>
            <VideoView player={player} style={styles.fill} contentFit="cover" nativeControls={false} />
            <LinearGradient colors={['rgba(0, 0, 0, 0)', 'rgba(0, 0, 0, 0.95)']} style={StyleSheet.absoluteFill} />

            <View style={styles.heroContent}>
                <Text style={styles.heroEyebrow}>Today&apos;s warm-up</Text>
                <Text style={styles.heroTitle}>Ready to hit the court?</Text>
                <Text style={styles.heroMeta}>
                    {exerciseCount} exercises · about {minutes} min
                </Text>
                <Button title="Start warm-up" icon="play" onPress={onStart} style={styles.heroButton} />
            </View>
        </View>
    );
}

function CategoryCard({ category, count, onPress }) {
    return (
        <Pressable onPress={onPress} accessibilityRole="button" style={({ pressed }) => [styles.categoryCard, pressed && styles.pressed]}>
            <Image source={category.image} style={styles.fill} />
            <LinearGradient colors={['rgba(0, 0, 0, 0)', 'rgba(0, 0, 0, 0.85)']} style={StyleSheet.absoluteFill} />
            <View style={styles.categoryText}>
                <Text style={styles.categoryTitle}>{category.title}</Text>
                <Text style={styles.categoryCount}>{count} exercises</Text>
            </View>
        </Pressable>
    );
}

function FeaturedCard({ exercise, seconds, onPress }) {
    return (
        <Pressable onPress={onPress} accessibilityRole="button" style={({ pressed }) => [styles.featuredCard, pressed && styles.pressed]}>
            <Image source={exerciseAssets[exercise.id].image} style={styles.featuredImage} />
            <Text style={textStyles.label} numberOfLines={1}>
                {exercise.name}
            </Text>
            <Text style={textStyles.caption}>{seconds} seconds</Text>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    // Fills the parent. Width and height are set so it also works on the web.
    // The parent must have no padding: on phones, 100% leaves the padding out and the picture comes out too small.
    fill: {
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
    },
    screen: {
        flex: 1,
        backgroundColor: colors.background,
    },
    content: {
        padding: 20,
        paddingBottom: 120, // room for the floating tab bar
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    headerRight: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
    },
    levelChip: {
        height: 36,
        paddingHorizontal: 14,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        backgroundColor: colors.card,
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: 18,
    },
    levelText: {
        fontFamily: fonts.semibold,
        fontSize: 13,
        color: colors.text,
    },
    greeting: {
        marginTop: 8,
        marginBottom: 20,
        fontFamily: fonts.regular,
        fontSize: 28,
        lineHeight: 34,
        letterSpacing: -0.8,
        color: colors.text,
    },
    name: {
        fontFamily: fonts.bold,
    },
    hero: {
        height: 320,
        overflow: 'hidden',
        justifyContent: 'flex-end',
        backgroundColor: colors.card,
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: 28,
    },
    heroContent: {
        padding: 20,
    },
    heroEyebrow: {
        ...textStyles.eyebrow,
        color: colors.whiteMuted,
    },
    heroTitle: {
        ...textStyles.title,
        marginTop: 6,
        fontSize: 30,
        lineHeight: 34,
    },
    heroMeta: {
        ...textStyles.caption,
        marginTop: 6,
        color: colors.whiteMuted,
    },
    heroButton: {
        marginTop: 16,
    },
    sectionRow: {
        flexDirection: 'row',
        alignItems: 'baseline',
        justifyContent: 'space-between',
    },
    sectionTitle: {
        ...textStyles.heading,
        marginTop: 32,
        marginBottom: 12,
    },
    seeAll: {
        fontFamily: fonts.semibold,
        fontSize: 14,
        color: colors.textMuted,
    },
    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 12,
    },
    categoryCard: {
        width: '47%',
        flexGrow: 1,
        height: 160,
        overflow: 'hidden',
        justifyContent: 'flex-end',
        backgroundColor: colors.card,
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: 22,
    },
    categoryText: {
        padding: 14,
    },
    categoryTitle: {
        ...textStyles.heading,
        fontSize: 18,
        lineHeight: 22,
    },
    categoryCount: {
        ...textStyles.caption,
        color: colors.whiteMuted,
    },
    featuredScroll: {
        marginHorizontal: -20,
    },
    featuredList: {
        paddingHorizontal: 20,
        gap: 12,
    },
    featuredCard: {
        width: 150,
        gap: 2,
    },
    featuredImage: {
        width: 150,
        height: 112,
        marginBottom: 8,
        borderRadius: 18,
    },
    pressed: {
        opacity: 0.8,
    },
});
