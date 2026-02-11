import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import {
    Dimensions,
    FlatList,
    Image,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { EXERCISE_ASSETS } from '../../constants/exerciseAssets';
import { exercises } from '../../constants/exerciseData';

const { width, height } = Dimensions.get('window');

const SearchIndex = () => {
    const router = useRouter();

    const [searchText, setSearchText] = useState('');
    const [isButtonDisabled, setIsButtonDisabled] = useState(false);

    // ✅ Merge ONCE (stable)
    const mergedExercises = useMemo(() => {
        return exercises.map((exercise) => ({
            ...exercise,
            ...(EXERCISE_ASSETS[exercise.id] || {}),
        }));
    }, []);

    const [filteredExercises, setFilteredExercises] = useState(mergedExercises);

    // ✅ Search handler
    const handleSearch = (text) => {
        setSearchText(text);

        if (text.trim() === '') {
            setFilteredExercises(mergedExercises);
        } else {
            const filtered = mergedExercises.filter((exercise) =>
                exercise.name.toLowerCase().includes(text.toLowerCase()),
            );
            setFilteredExercises(filtered);
        }
    };

    // ✅ Navigation handler
    const handleExercisePress = (id) => {
        if (isButtonDisabled) return;

        setIsButtonDisabled(true);

        router.push(`/DynamicRoute/${id}`);

        // Reset after navigation
        setTimeout(() => {
            setSearchText('');
            setFilteredExercises(mergedExercises); // 🔥 FIXED (not exercises)
            setIsButtonDisabled(false);
        }, 500);
    };

    const renderExercise = ({ item }) => (
        <TouchableOpacity
            style={styles.card}
            onPress={() => handleExercisePress(item.id)}
            activeOpacity={0.8}
        >
            <Image source={item.image} style={styles.image} />
            <View style={styles.cardText}>
                <Text style={styles.title}>{item.name}</Text>
                <Text style={styles.description} numberOfLines={2}>
                    {item.description}
                </Text>
            </View>
        </TouchableOpacity>
    );

    return (
        <View style={styles.container}>
            {/* Search Bar */}
            <View style={styles.searchBar}>
                <Ionicons
                    name="search"
                    size={height * 0.03}
                    color="black"
                    style={styles.icon}
                />
                <TextInput
                    style={styles.input}
                    placeholder="Search exercises..."
                    placeholderTextColor="#999"
                    value={searchText}
                    onChangeText={handleSearch}
                />
            </View>

            {/* List */}
            <FlatList
                data={filteredExercises}
                keyExtractor={(item) => item.id}
                renderItem={renderExercise}
                showsVerticalScrollIndicator={false}
                ListEmptyComponent={
                    <Text style={styles.emptyText}>No exercises found</Text>
                }
            />
        </View>
    );
};

export default SearchIndex;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingHorizontal: width * 0.04,
        paddingTop: height * 0.02,
        backgroundColor: '#f2f2f2',
    },

    searchBar: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'white',
        borderRadius: width * 0.02,
        paddingHorizontal: width * 0.03,
        paddingVertical: height * 0.01,
        marginBottom: height * 0.02,
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },

    icon: {
        marginRight: width * 0.02,
    },

    input: {
        flex: 1,
        fontSize: height * 0.02,
        color: '#333',
        fontFamily: 'Norwester',
    },

    card: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'white',
        borderRadius: width * 0.03,
        marginHorizontal: width * 0.03,
        marginBottom: height * 0.015,
        overflow: 'hidden',
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: { width: 2, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
    },

    image: {
        width: width * 0.25,
        height: width * 0.22,
        resizeMode: 'cover',
    },

    cardText: {
        flex: 1,
        padding: width * 0.03,
        justifyContent: 'center',
    },

    title: {
        fontSize: height * 0.022,
        color: '#333',
        fontFamily: 'Norwester',
        marginBottom: height * 0.005,
    },

    description: {
        fontSize: height * 0.017,
        color: '#888',
        marginTop: 3,
        lineHeight: 15,
        letterSpacing: -0.7,
        fontFamily: 'Karla-Regular',
    },

    emptyText: {
        textAlign: 'center',
        marginTop: height * 0.02,
        fontSize: height * 0.018,
        color: '#666',
    },
});
