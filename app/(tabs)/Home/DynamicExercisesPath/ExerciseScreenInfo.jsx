import { Ionicons } from '@expo/vector-icons';
import {
    FlatList,
    Image,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import {
    heightPercentageToDP as hp,
    widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

const STATIC_EXERCISES = [
    {
        id: '1',
        name: 'Push Ups',
        image: require('../../../../assets/images/exercises/ButtKick.jpg'),
    },
    {
        id: '2',
        name: 'Squats',
        image: require('../../../../assets/images/exercises/ButtKick.jpg'),
    },
    {
        id: '3',
        name: 'Plank',
        image: require('../../../../assets/images/exercises/ButtKick.jpg'),
    },
];

const ExerciseScreenInfo = () => {
    const renderExerciseItem = ({ item }) => (
        <View className="flex-row items-center bg-white rounded-xl mb-3 pr-4 shadow-sm">
            <Image
                source={item.image}
                style={styles.exerciseImage}
                resizeMode="cover"
            />

            <Text className="flex-1 text-sm text-gray-900 font-[Norwester]">
                {item.name}
            </Text>

            <Ionicons name="chevron-forward-outline" size={20} color="#666" />
        </View>
    );

    return (
        <View className="flex-1 bg-white">
            {/* Header */}
            <View>
                <Image
                    source={require('../../../../assets/images/exercises/ButtKick.jpg')}
                    style={styles.headerImage}
                    resizeMode="cover"
                />

                <TouchableOpacity style={styles.backButton}>
                    <Ionicons
                        name="chevron-back-outline"
                        size={28}
                        color="white"
                    />
                </TouchableOpacity>
            </View>

            {/* Body */}
            <View className="flex-1 bg-gray-100 -mt-8 rounded-t-3xl px-6">
                <Text className="mt-8 text-3xl text-gray-900 font-[Norwester] tracking-tighter">
                    Full Body Workout
                </Text>

                <Text className="mt-4 text-gray-800 leading-6 font-[Roboto-Regular]">
                    This workout focuses on building overall strength using
                    bodyweight exercises. Perfect for beginners.
                </Text>

                <Text className="mt-6 mb-3 text-base text-gray-700 font-[Norwester]">
                    Included exercises:
                </Text>

                <FlatList
                    data={STATIC_EXERCISES}
                    renderItem={renderExerciseItem}
                    keyExtractor={item => item.id}
                    showsVerticalScrollIndicator={false}
                />
            </View>
        </View>
    );
};

export default ExerciseScreenInfo;

const styles = StyleSheet.create({
    headerImage: {
        width: wp('100%'),
        height: hp('45%'),
    },
    backButton: {
        position: 'absolute',
        top: hp('6%'),
        left: wp('5%'),
        backgroundColor: 'rgba(0,0,0,0.4)',
        padding: wp('2%'),
        borderRadius: 999,
    },
    exerciseImage: {
        width: wp('25%'),
        height: wp('25%'),
        borderRadius: 10,
        marginRight: wp('3%'),
    },
});
