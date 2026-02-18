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
    const [disabled, setDisabled] = useState(false);

    const handlePress = () => {
        if (disabled) return;
        setDisabled(true);
        router.push(navigationPath);
        setTimeout(() => setDisabled(false), 600);
    };

    return (
        <TouchableOpacity
            style={styles.cardWrapper}
            activeOpacity={0.85}
            onPress={handlePress}
            disabled={disabled}
        >
            <ImageBackground
                source={imageUri}
                style={styles.card}
                imageStyle={styles.image}
            >
                <View style={styles.overlay} />

                {isRecommended && (
                    <View style={styles.badge}>
                        <Text style={styles.badgeText}>Recommended</Text>
                    </View>
                )}

                <View style={styles.textBox}>
                    <Text style={styles.title}>{title}</Text>
                    <Text style={styles.sub}>{exercises}</Text>
                </View>
            </ImageBackground>
        </TouchableOpacity>
    );
};

const Categories = () => {
    return (
        <View style={styles.container}>
            <Text style={styles.sectionTitle}>Exercise Categories</Text>

            <ScrollView showsVerticalScrollIndicator={false}>
                <View style={styles.grid}>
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
    container: {
        flex: 1,
        paddingHorizontal: wp(4),
        zIndex: 50,
    },

    sectionTitle: {
        fontSize: wp(4.5),
        marginBottom: hp(1.5),
        fontFamily: 'Norwester',
    },

    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
    },

    cardWrapper: {
        width: '50%',
        padding: wp(1.5),
        zIndex: 50,
    },

    card: {
        height: hp(15),
        borderRadius: wp(4),
        overflow: 'hidden',
        justifyContent: 'flex-end',
    },

    image: {
        borderRadius: wp(4),
    },

    textBox: {
        padding: wp(3),
    },

    title: {
        color: '#fff',
        fontSize: wp(3.8),
        fontFamily: 'Norwester',
        textShadowColor: 'rgba(0,0,0,0.8)',
        textShadowOffset: { width: 1, height: 1 },
        textShadowRadius: 3,
    },

    sub: {
        color: '#fff',
        fontSize: wp(3),
        marginTop: hp(0.5),
    },

    badge: {
        position: 'absolute',
        top: hp(1),
        right: wp(2),
        backgroundColor: 'rgba(255, 215, 0, 0.9)',
        paddingHorizontal: wp(2),
        paddingVertical: hp(0.5),
        borderRadius: wp(3),
    },

    badgeText: {
        fontSize: wp(2),
        color: '#000',
        fontFamily: 'Norwester',
    },
});
