import { useRouter } from 'expo-router';
import { CircleX, Search } from 'lucide-react-native';
import { useState } from 'react';
import { FlatList, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSelector } from 'react-redux';

import ExerciseRow from '@/components/ExerciseRow';
import { categories } from '@/constants/categories';
import { colors, textStyles } from '@/constants/theme';
import { getCategoryExercises } from '@/utils/exercises';

export default function SearchScreen() {
    const router = useRouter();
    const exercises = useSelector((state) => state.exercises.list);
    const [query, setQuery] = useState('');
    const [categoryId, setCategoryId] = useState('whole');

    const search = query.trim().toLowerCase();
    const results = getCategoryExercises(exercises, categoryId).filter((exercise) => exercise.name.toLowerCase().includes(search));

    return (
        <SafeAreaView edges={['top']} style={styles.screen}>
            <View style={styles.top}>
                <Text style={textStyles.title}>Search</Text>

                <View style={styles.searchBox}>
                    <Search size={20} color={colors.textMuted} />
                    <TextInput
                        value={query}
                        onChangeText={setQuery}
                        placeholder="Search exercises"
                        placeholderTextColor={colors.textMuted}
                        style={styles.input}
                        returnKeyType="search"
                        keyboardAppearance="dark"
                    />
                    {query !== '' && (
                        <Pressable onPress={() => setQuery('')} accessibilityRole="button" accessibilityLabel="Clear search" hitSlop={10}>
                            <CircleX size={20} color={colors.textMuted} />
                        </Pressable>
                    )}
                </View>
            </View>

            <View>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
                    {categories.map((category) => {
                        const isActive = category.id === categoryId;
                        return (
                            <Pressable
                                key={category.id}
                                onPress={() => setCategoryId(category.id)}
                                accessibilityRole="button"
                                accessibilityState={{ selected: isActive }}
                                style={[styles.chip, isActive && styles.chipActive]}
                            >
                                <Text style={[styles.chipText, isActive && styles.chipTextActive]}>{category.id === 'whole' ? 'All' : category.title}</Text>
                            </Pressable>
                        );
                    })}
                </ScrollView>
            </View>

            <FlatList
                data={results}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.list}
                keyboardShouldPersistTaps="handled"
                keyboardDismissMode="on-drag"
                renderItem={({ item }) => (
                    <ExerciseRow exercise={item} subtitle={categories.find((category) => category.id === item.category[0]).title} onPress={() => router.push(`/exercise/${item.id}`)} />
                )}
                ListEmptyComponent={
                    <View style={styles.empty}>
                        <Search size={36} color={colors.textMuted} />
                        <Text style={textStyles.label}>No exercises found</Text>
                        <Text style={textStyles.caption}>Try a different word.</Text>
                    </View>
                }
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: colors.background,
    },
    top: {
        paddingHorizontal: 20,
        paddingTop: 20,
    },
    searchBox: {
        height: 54,
        marginTop: 16,
        paddingHorizontal: 16,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        backgroundColor: colors.card,
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: 18,
    },
    input: {
        flex: 1,
        height: '100%',
        ...textStyles.body,
    },
    chips: {
        paddingHorizontal: 20,
        paddingVertical: 16,
        gap: 8,
    },
    chip: {
        height: 38,
        paddingHorizontal: 16,
        justifyContent: 'center',
        backgroundColor: colors.card,
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: 19,
    },
    chipActive: {
        backgroundColor: colors.white,
        borderColor: colors.white,
    },
    chipText: {
        ...textStyles.small,
    },
    chipTextActive: {
        color: colors.black,
    },
    list: {
        paddingHorizontal: 20,
        paddingBottom: 120, // room for the floating tab bar
    },
    empty: {
        marginTop: 48,
        alignItems: 'center',
        gap: 6,
    },
});
