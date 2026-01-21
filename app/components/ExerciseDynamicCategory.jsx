import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import {
    FlatList,
    Image,
    Platform,
    StatusBar,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

import {
    heightPercentageToDP as hp,
    widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { EXERCISE_ASSETS } from '../constants/exerciseAssets';

const ExerciseDynamicCategory = ({
    title,
    description,
    image,
    exercises,
    category,
}) => {
    const router = useRouter();

    const filteredExercises = category
        ? exercises.filter(ex => ex.category.includes(category))
        : exercises;

    const renderExerciseItem = ({ item }) => {
        const exerciseAsset = EXERCISE_ASSETS[item.id];

        return (
            <TouchableOpacity
                className="flex-row items-center justify-between bg-white rounded-xl mb-3 pr-5 shadow-sm"
                onPress={() => router.push(`/DynamicRoute/${item.id}`)}
            >
                <Image
                    source={exerciseAsset?.image}
                    resizeMode="cover"
                    style={{
                        width: wp(25),
                        height: wp(25),
                        borderRadius: 8,
                        marginRight: wp(3),
                    }}
                />

                <Text
                    className="flex-1 text-[14px] text-[#111]"
                    style={{ fontFamily: 'Norwester' }}
                >
                    {item.name}
                </Text>

                <Ionicons
                    name="chevron-forward-outline"
                    size={20}
                    color="#666"
                />
            </TouchableOpacity>
        );
    };

    return (
        <View className="flex-1 bg-white">
            {/* HEADER IMAGE */}
            <Image
                source={image}
                resizeMode="cover"
                style={{
                    width: '100%',
                    height: hp(45),
                }}
            />

            {/* BACK BUTTON */}
            <TouchableOpacity
                onPress={() => router.back()}
                className="absolute left-5 bg-black/40 p-2 rounded-full z-10"
                style={{
                    top:
                        Platform.OS === 'android'
                            ? StatusBar.currentHeight + hp(1)
                            : hp(6),
                }}
            >
                <Ionicons name="chevron-back-outline" size={28} color="white" />
            </TouchableOpacity>

            {/* CONTENT */}
            <View
                className="flex-1 bg-[#f2f2f2] rounded-t-[30px]"
                style={{
                    marginTop: -hp(4),
                    paddingHorizontal: wp(8),
                }}
            >
                <Text
                    className="mt-8 text-[30px] text-[#161616]"
                    style={{
                        fontFamily: 'Norwester',
                        letterSpacing: -1.5,
                    }}
                >
                    {title}
                </Text>

                <Text
                    className="mt-4 text-[#161616]"
                    style={{
                        fontFamily: 'Roboto-Regular',
                        lineHeight: 22,
                    }}
                >
                    {description}
                </Text>

                <Text
                    className="mt-6 mb-3 text-[16px] text-[#333]"
                    style={{ fontFamily: 'Norwester' }}
                >
                    Included exercises:
                </Text>

                <FlatList
                    data={filteredExercises}
                    renderItem={renderExerciseItem}
                    keyExtractor={item => item.id}
                    showsVerticalScrollIndicator={false}
                    ListEmptyComponent={
                        <Text className="text-center mt-5 text-[#555]">
                            No exercises found for category
                        </Text>
                    }
                />
            </View>
        </View>
    );
};

export default ExerciseDynamicCategory;
