import * as Haptics from 'expo-haptics';
import { LinearGradient } from 'expo-linear-gradient';
import { useFocusEffect, useRouter } from 'expo-router';
import { useVideoPlayer, VideoView } from 'expo-video';
import { Flame, Play, Zap } from 'lucide-react-native';
import { useCallback, useEffect, useState } from 'react';
import { Animated, Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSelector } from 'react-redux';

import Avatar from '@/components/Avatar';
import IntensityModal from '@/components/IntensityModal';
import ProfileModal from '@/components/ProfileModal';
import { categories } from '@/constants/categories';
import { exerciseAssets } from '@/constants/exerciseAssets';
import { intensityLevels } from '@/constants/intensity';
import { colors, fonts, textStyles } from '@/constants/theme';
import { getCategoryExercises, getTimes, getTotalMinutes } from '@/utils/exercises';

// Short lines for the home card. They take turns every few seconds.
// Keep each line short: in the wide font about 9 letters already fill a phone screen.
const headlines = [
    ['Lace up.', 'Warm up.'],
    ['Stretch.', 'Ball out.'],
    ['Game day.', 'Be ready.'],
    ['Tip-off', 'soon.'],
    ['Ready?', 'Game on.'],
];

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
                            <Zap size={14} color={colors.white} />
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

                <HeroCard
                    exercise={featured[0]}
                    exerciseCount={exercises.length}
                    minutes={getTotalMinutes(exercises, intensity)}
                    onStart={() => {
                        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
                        router.push('/start');
                    }}
                />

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

// The big card under the greeting: a looping exercise video, today's numbers and a big play button.
// The whole card is the start button.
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

    // A ring that keeps growing and fading around the play button
    const [pulse] = useState(() => new Animated.Value(0));
    useEffect(() => {
        const animation = Animated.loop(Animated.timing(pulse, { toValue: 1, duration: 1800, useNativeDriver: true }));
        animation.start();
        return () => animation.stop();
    }, [pulse]);
    const ringOpacity = pulse.interpolate({ inputRange: [0, 1], outputRange: [0.4, 0] });
    const ringScale = pulse.interpolate({ inputRange: [0, 1], outputRange: [1, 1.5] });

    return (
        <Pressable onPress={onStart} accessibilityRole="button" accessibilityLabel="Start warm-up" style={({ pressed }) => [styles.hero, pressed && styles.pressed]}>
            <VideoView player={player} style={styles.fill} contentFit="cover" nativeControls={false} />
            {/* Dark at the top for the tag, clear in the middle, dark at the bottom for the text */}
            <LinearGradient colors={['rgba(0, 0, 0, 0.5)', 'rgba(0, 0, 0, 0)', 'rgba(0, 0, 0, 0.95)']} locations={[0, 0.3, 0.72]} style={StyleSheet.absoluteFill} />

            <View style={styles.heroTag}>
                <Flame size={14} color={colors.white} />
                <Text style={styles.heroTagText}>Today&apos;s warm-up</Text>
            </View>

            <View style={styles.heroContent}>
                <Headline />

                <View style={styles.heroBottom}>
                    <View style={styles.heroStats}>
                        <HeroStat value={exerciseCount} label="Exercises" />
                        <View style={styles.heroDivider} />
                        <HeroStat value={minutes} label="Minutes" />
                    </View>

                    <View style={styles.playButton}>
                        <Animated.View style={[styles.playRing, { opacity: ringOpacity, transform: [{ scale: ringScale }] }]} />
                        <Play size={26} color={colors.black} fill={colors.black} style={styles.playIcon} />
                    </View>
                </View>
            </View>
        </Pressable>
    );
}

// Two short lines that change every few seconds: the old one sinks and fades, the new one rises in
function Headline() {
    const [index, setIndex] = useState(0);
    const [shown] = useState(() => new Animated.Value(1)); // 1 = visible, 0 = hidden
    const moveDown = shown.interpolate({ inputRange: [0, 1], outputRange: [16, 0] });

    // Only change while the Home tab is on screen
    useFocusEffect(
        useCallback(() => {
            const timer = setInterval(() => {
                Animated.timing(shown, { toValue: 0, duration: 250, useNativeDriver: true }).start(() => {
                    setIndex((current) => (current + 1) % headlines.length);
                    Animated.timing(shown, { toValue: 1, duration: 400, useNativeDriver: true }).start();
                });
            }, 3500);
            return () => clearInterval(timer);
        }, [shown]),
    );

    return (
        <Animated.View style={{ opacity: shown, transform: [{ translateY: moveDown }] }}>
            <Text style={styles.heroTitle}>{headlines[index][0]}</Text>
            <Text style={[styles.heroTitle, styles.heroTitleMuted]}>{headlines[index][1]}</Text>
        </Animated.View>
    );
}

// A big number with a small label under it, like a scoreboard
function HeroStat({ value, label }) {
    return (
        <View>
            <Text style={textStyles.number}>{value}</Text>
            <Text style={styles.heroStatLabel}>{label}</Text>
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
        ...textStyles.small,
    },
    greeting: {
        ...textStyles.title,
        marginTop: 8,
        marginBottom: 20,
        fontFamily: fonts.regular,
    },
    name: {
        fontFamily: fonts.bold,
    },
    hero: {
        height: 460,
        overflow: 'hidden',
        justifyContent: 'flex-end',
        backgroundColor: colors.card,
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: 28,
    },
    heroTag: {
        position: 'absolute',
        top: 16,
        left: 16,
        height: 32,
        paddingHorizontal: 12,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        backgroundColor: 'rgba(0, 0, 0, 0.45)',
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.15)',
        borderRadius: 16,
    },
    heroTagText: {
        ...textStyles.eyebrow,
        color: colors.white,
    },
    heroContent: {
        padding: 20,
    },
    heroTitle: {
        ...textStyles.display,
    },
    heroTitleMuted: {
        color: colors.textMuted,
    },
    heroBottom: {
        marginTop: 24,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    heroStats: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
    },
    heroStatLabel: {
        ...textStyles.eyebrow,
        marginTop: 2,
    },
    heroDivider: {
        width: 1,
        height: 32,
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
    },
    playButton: {
        width: 64,
        height: 64,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: colors.white,
        borderRadius: 32,
    },
    // Same size as the play button, behind the icon. It grows and fades again and again.
    playRing: {
        position: 'absolute',
        width: 64,
        height: 64,
        backgroundColor: colors.white,
        borderRadius: 32,
    },
    playIcon: {
        marginLeft: 3, // the play triangle looks centered with a small nudge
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
        ...textStyles.small,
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
