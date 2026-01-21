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
                        <Text style={styles.badgeText}>Most Popular</Text>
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
            <Text style={styles.sectionTitle}>Discover</Text>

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
        paddingHorizontal: 16,
    },

    sectionTitle: {
        fontSize: 18,
        fontWeight: '700',
        marginBottom: 12,
    },

    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
    },

    cardWrapper: {
        width: '50%',
        padding: 6,
    },

    card: {
        height: 150,
        borderRadius: 16,
        overflow: 'hidden',
        justifyContent: 'flex-end',
    },

    image: {
        borderRadius: 16,
        width: '100%',
        height: '100%',
        justifyContent: 'flex-start',
    },

    textBox: {
        padding: 10,
    },

    title: {
        color: '#fff',
        fontSize: 14,
        fontFamily: 'Norwester',
        textShadowColor: 'rgba(0,0,0,0.8)',
        textShadowOffset: { width: 1, height: 1 },
        textShadowRadius: 3,
    },

    sub: {
        color: '#fff',
        fontSize: 12,
        marginTop: 2,
    },

    badge: {
        position: 'absolute',
        top: 8,
        right: 8,
        backgroundColor: '#FFD700',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 10,
    },

    badgeText: {
        fontSize: 10,
        fontWeight: '700',
        color: '#000',
    },
});
