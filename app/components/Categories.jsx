import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
    ImageBackground,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import {
    heightPercentageToDP as hp,
    widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

const categoryData = [
    {
        title: 'Whole Body Exercises',
        exercises: '18 exercises',
        imageUri: require('../../assets/images/exercises/Head Turn.jpg'),
        navigationPath: 'Home/WholeBody/WholeBodyIndex',
    },
    {
        title: 'Upper Body Activation',
        exercises: '6 exercises',
        imageUri: require('../../assets/images/exercises/Defensive Slides.jpg'),
        navigationPath: 'Home/UpperBody/UpperBodyIndex',
    },
    {
        title: 'Lower Body Activation',
        exercises: '5 exercises',
        imageUri: require('../../assets/images/exercises/Side Stretch.jpg'),
        navigationPath: 'Home/LowerBody/LowerBodyIndex',
    },
    {
        title: 'Dynamic Exercises',
        exercises: '7 exercises',
        imageUri: require('../../assets/images/exercises/Squat.jpg'),
        navigationPath: 'Home/Dynamic/DynamicIndex',
    },
];

const CategoryCard = ({
    title,
    exercises,
    imageUri,
    isRecommended,
    navigationPath,
}) => {
    const router = useRouter();

    const [isClicked, setIsClicked] = useState(false);

    const handlePress = () => {
        if (isClicked) return;

        setIsClicked(true);
        router.push(navigationPath);

        setTimeout(() => {
            setIsClicked(false);
        }, 1000);
    };

    return (
        <TouchableOpacity
            activeOpacity={0.85}
            style={styles.cardContainer}
            className="mb-3"
            onPress={handlePress}
            disabled={isClicked}
        >
            <ImageBackground
                source={imageUri}
                resizeMode="cover"
                style={styles.cardImage}
                imageStyle={styles.imageStyle}
            >
                {/* overlay */}
                <View style={styles.overlay} />

                {/* badge */}
                {isRecommended && (
                    <View style={styles.recommendedBadge}>
                        <Text style={styles.recommendedText}>Most Popular</Text>
                    </View>
                )}

                {/* text */}
                <View
                    className="absolute left-3 bottom-3"
                    style={styles.textWrapper}
                >
                    <Text style={styles.cardTitle}>{title}</Text>
                    <Text style={styles.cardSub}>{exercises}</Text>
                </View>
            </ImageBackground>
        </TouchableOpacity>
    );
};

const Categories = () => {
    return (
        <View className="flex-1 px-5">
            <Text style={styles.sectionTitle}>Discover</Text>

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerClassName="pb-6"
            >
                <View className="flex-row flex-wrap justify-between">
                    {categoryData.map((item, index) => (
                        <CategoryCard
                            key={index}
                            title={item.title}
                            exercises={item.exercises}
                            imageUri={item.imageUri}
                            isRecommended={index === 0}
                            navigationPath={item.navigationPath}
                        />
                    ))}
                </View>
            </ScrollView>
        </View>
    );
};

export default Categories;

const styles = StyleSheet.create({
    sectionTitle: {
        fontFamily: 'Norwester',
        fontSize: hp('2%'),
        color: '#000',
        marginBottom: hp('1.2%'),
    },

    cardContainer: {
        width: wp('43%'),
        height: hp('16%'),
        borderRadius: wp('4%'),
        overflow: 'hidden',
    },

    cardImage: {
        width: '100%',
        height: '100%',
        justifyContent: 'flex-start',
    },

    imageStyle: {
        borderRadius: wp('4%'),
    },

    overlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(71, 45, 3, 0.098)',
    },

    textWrapper: {
        zIndex: 2,
    },

    cardTitle: {
        color: '#fff',
        fontSize: hp('1.7%'),
        fontFamily: 'Norwester',
        textShadowColor: 'rgba(0,0,0,0.8)',
        textShadowOffset: { width: 1, height: 1 },
        textShadowRadius: 3,
    },

    cardSub: {
        color: '#fff',
        fontSize: hp('1.4%'),
        marginTop: hp('0.3%'),
        textShadowColor: 'rgba(0,0,0,0.5)',
        textShadowOffset: { width: 1, height: 1 },
        textShadowRadius: 3,
    },

    recommendedBadge: {
        position: 'absolute',
        top: hp('1%'),
        right: wp('2%'),
        backgroundColor: '#FFD700',
        paddingHorizontal: wp('2%'),
        paddingVertical: hp('0.3%'),
        borderRadius: wp('2%'),
        zIndex: 2,
    },

    recommendedText: {
        fontSize: hp('1.1%'),
        fontWeight: '700',
        color: '#000',
    },
});
//test
//test
