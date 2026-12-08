import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { FlatList, Image, Platform, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { heightPercentageToDP as hp, widthPercentageToDP as wp } from 'react-native-responsive-screen';

import { EXERCISE_ASSETS } from '@/constants/exerciseAssets';

const ExerciseDynamicCategory = ({ title, description, image, exercises, category }) => {
    const router = useRouter();

    const filteredExercises = category ? exercises.filter((ex) => ex.category.includes(category)) : exercises;

    const renderExerciseItem = ({ item }) => {
        const exerciseAsset = EXERCISE_ASSETS[item.id];

        return (
            <TouchableOpacity className="mb-3 flex-row items-center justify-between rounded-xl bg-white pr-5 shadow-sm" onPress={() => router.push(`/DynamicRoute/${item.id}`)}>
                <Image source={exerciseAsset?.image} resizeMode="cover" style={styles.exerciseImage} />

                <Text className="flex-1 text-[14px] text-[#111]" style={{ fontFamily: 'Norwester' }}>
                    {item.name}
                </Text>

                <Ionicons name="chevron-forward-outline" size={20} color="#666" />
            </TouchableOpacity>
        );
    };

    return (
        <View className="flex-1 bg-white">
            {/* HEADER IMAGE */}
            <Image source={image} resizeMode="cover" style={styles.headerImage} />

            {/* BACK BUTTON */}
            <TouchableOpacity onPress={() => router.back()} className="absolute left-5 z-10 rounded-full bg-black/40 p-2" style={styles.backButton}>
                <Ionicons name="chevron-back-outline" size={20} color="white" />
            </TouchableOpacity>

            {/* CONTENT */}
            <View className="flex-1 rounded-t-[30px] bg-[#f2f2f2]" style={styles.contentContainer}>
                <Text className="mt-8 text-[30px] text-[#161616]" style={styles.title}>
                    {title}
                </Text>

                <Text className="mt-4 text-[#161616]" style={styles.description}>
                    {description}
                </Text>

                <Text className="mb-3 mt-6 text-[16px] text-[#333]" style={styles.sectionTitle}>
                    Included exercises:
                </Text>

                <FlatList
                    data={filteredExercises}
                    renderItem={renderExerciseItem}
                    keyExtractor={(item) => item.id}
                    showsVerticalScrollIndicator={false}
                    ListEmptyComponent={<Text className="mt-5 text-center text-[#555]">No exercises found for category</Text>}
                />
            </View>
        </View>
    );
};

export default ExerciseDynamicCategory;

const styles = StyleSheet.create({
    headerImage: {
        width: '100%',
        height: hp(45),
    },

    backButton: {
        top: Platform.OS === 'android' ? StatusBar.currentHeight + hp(1) : hp(6),
    },

    contentContainer: {
        marginTop: -hp(7),
        paddingHorizontal: wp(8),
    },

    exerciseImage: {
        width: wp(25),
        height: wp(25),
        borderRadius: 8,
        marginRight: wp(3),
    },

    title: {
        fontFamily: 'Norwester',
        letterSpacing: -1.5,
        fontSize: wp('7.5%'),
    },

    description: {
        fontFamily: 'Roboto-Regular',
        lineHeight: 16,
        fontSize: wp('3.6%'),
    },

    sectionTitle: {
        fontFamily: 'Norwester',
    },
});
