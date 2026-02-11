import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useRef, useState } from 'react';
import { Image, StatusBar, StyleSheet, Text, View } from 'react-native';
import AppIntroSlider from 'react-native-app-intro-slider';
import {
    heightPercentageToDP as hp,
    widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

const slides = [
    {
        key: 'one',
        title: 'Tailored WarmUps for Basketball',
        text: 'Get basketball-specific warm-up routines that prepare your muscles and reduce injury risks on the court.',
        image: require('../assets/images/exercises/KneeHugs.jpg'),
    },
    {
        key: 'two',
        title: 'Step-by-Step Exercise Videos',
        text: 'Each exercise comes with a video demo to guide your movements step-by-step.',
        image: require('../assets/images/exercises/JumpingJacks.jpg'),
    },
    {
        key: 'three',
        title: 'Customize Your Routine',
        text: 'Adjust intensity, rest time, repetitions, and timers — all based on your preference.',
        image: require('../assets/images/exercises/Defensive Slides.jpg'),
    },
    // {
    //     key: 'four',
    //     title: 'Track Your Notes',
    //     text: 'Click any date on the calendar to add your personal notes for that day!',
    //     image: require('../assets/images/exercises/Head Turn.jpg'),
    // },
];

const Onboarding = () => {
    const router = useRouter();
    const sliderRef = useRef(null);
    const [currentIndex, setCurrentIndex] = useState(0);

    const renderItem = ({ item }) => (
        <View className="flex-1 items-center justify-start bg-white">
            <Image
                source={item.image}
                style={styles.image}
                resizeMode="cover"
            />
            <Text
                className="font-norwester tracking-tighter w-[65%] leading-[35px]"
                style={styles.title}
            >
                {item.title}
            </Text>
            <Text style={styles.text}>{item.text}</Text>
        </View>
    );

    const renderNextButton = () => (
        <View className="flex-row items-center justify-center bg-black px-9 py-3 rounded-full">
            <Text className="font-norwester mr-2 text-white">Next</Text>
            <Ionicons name="arrow-forward" size={18} color="white" />
        </View>
    );

    const renderDoneButton = () => (
        <View className="flex-row items-center justify-center bg-black px-9 py-3 rounded-full">
            <Text className="font-norwester mr-2 text-white">Done</Text>
            <Ionicons name="checkmark-sharp" size={18} color="white" />
        </View>
    );

    const renderSkipButton = () => (
        <View className="flex-row items-center justify-center bg-gray-300 px-6 py-3 rounded-full">
            <Ionicons name="play-skip-forward-outline" size={18} />
            <Text className="font-norwester ml-2">Skip</Text>
        </View>
    );

    const handleSkip = () => {
        sliderRef.current.goToSlide(slides.length - 1);
    };

    return (
        <View className="flex-1 bg-white mb-6">
            <StatusBar backgroundColor="#FDAD00" barStyle="light-content" />
            <AppIntroSlider
                ref={sliderRef}
                data={slides}
                renderItem={renderItem}
                onDone={() => router.replace('/Home/HomeIndex')}
                renderNextButton={renderNextButton}
                renderDoneButton={renderDoneButton}
                showSkipButton={currentIndex !== slides.length - 1}
                renderSkipButton={renderSkipButton}
                onSkip={handleSkip}
                dotStyle={{
                    width: wp('1.5%'),
                    height: wp('1.5%'),
                    borderRadius: wp('0.75%'),
                    backgroundColor: '#ccc',
                }}
                activeDotStyle={{ backgroundColor: '#000' }}
                onSlideChange={(index) => setCurrentIndex(index)}
            />
        </View>
    );
};

export default Onboarding;

const styles = StyleSheet.create({
    image: {
        width: wp('100%'),
        height: hp('63%'),
        marginBottom: hp('3%'),
    },
    title: {
        fontSize: wp('9%'),
        textAlign: 'center',
        marginBottom: hp('3%'),
    },
    text: {
        fontSize: wp('4%'),
        textAlign: 'center',
        color: '#333',
        paddingHorizontal: wp('13%'),
    },
});
