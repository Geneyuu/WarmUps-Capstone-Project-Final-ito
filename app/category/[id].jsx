import { LinearGradient } from 'expo-linear-gradient';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { FlatList, Image, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useSelector } from 'react-redux';

import ExerciseRow from '@/components/ExerciseRow';
import IconButton from '@/components/IconButton';
import { categories } from '@/constants/categories';
import { colors, fonts, textStyles } from '@/constants/theme';
import { getCategoryExercises, getTimes, getTotalMinutes } from '@/utils/exercises';

export default function CategoryScreen() {
    const { id } = useLocalSearchParams();
    const router = useRouter();
    const insets = useSafeAreaInsets();
    const exercises = useSelector((state) => state.exercises.list);
    const intensity = useSelector((state) => state.exercises.intensity) ?? 'beginner';

    const category = categories.find((item) => item.id === id);
    const categoryExercises = getCategoryExercises(exercises, id);

    const header = (
        <>
            <View style={styles.hero}>
                <Image source={category.image} style={styles.fill} />
                <LinearGradient colors={['rgba(0, 0, 0, 0.4)', 'transparent', 'rgba(0, 0, 0, 0.9)']} style={StyleSheet.absoluteFill} />
                <View style={[styles.backButton, { top: insets.top + 8 }]}>
                    <IconButton icon="chevron-back" label="Go back" variant="glass" onPress={() => router.back()} />
                </View>
                <View style={styles.heroText}>
                    <Text style={styles.title}>{category.title}</Text>
                    <View style={styles.pills}>
                        <Text style={styles.pill}>{categoryExercises.length} exercises</Text>
                        <Text style={styles.pill}>about {getTotalMinutes(categoryExercises, intensity)} min</Text>
                    </View>
                </View>
            </View>

            <View style={styles.sheet}>
                <Text style={styles.description}>{category.description}</Text>
                <Text style={styles.sectionTitle}>Exercises</Text>
            </View>
        </>
    );

    return (
        <View style={styles.screen}>
            <FlatList
                data={categoryExercises}
                keyExtractor={(item) => item.id}
                ListHeaderComponent={header}
                contentContainerStyle={{ paddingBottom: insets.bottom + 24 }}
                showsVerticalScrollIndicator={false}
                renderItem={({ item }) => {
                    const times = getTimes(item, intensity);
                    return (
                        <View style={styles.row}>
                            <ExerciseRow exercise={item} subtitle={`${times.duration}s work · ${times.rest}s rest`} onPress={() => router.push(`/exercise/${item.id}`)} />
                        </View>
                    );
                }}
            />
        </View>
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
    hero: {
        height: 340,
        justifyContent: 'flex-end',
        backgroundColor: colors.card,
    },
    heroText: {
        padding: 20,
        paddingBottom: 48,
    },
    backButton: {
        position: 'absolute',
        left: 20,
    },
    title: {
        ...textStyles.title,
        fontSize: 44,
        lineHeight: 48,
        letterSpacing: -1.5,
    },
    pills: {
        marginTop: 10,
        flexDirection: 'row',
        gap: 8,
    },
    pill: {
        paddingHorizontal: 12,
        paddingVertical: 6,
        overflow: 'hidden',
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        borderRadius: 14,
        fontFamily: fonts.semibold,
        fontSize: 13,
        color: colors.white,
    },
    sheet: {
        marginTop: -28,
        padding: 20,
        paddingTop: 28,
        backgroundColor: colors.background,
        borderTopLeftRadius: 28,
        borderTopRightRadius: 28,
    },
    description: {
        ...textStyles.body,
        color: colors.textMuted,
    },
    sectionTitle: {
        ...textStyles.heading,
        marginTop: 24,
    },
    row: {
        paddingHorizontal: 20,
    },
});
