import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useRef, useState } from 'react';
import { Image, Platform, StatusBar, StyleSheet, Text, View } from 'react-native';
import AppIntroSlider from 'react-native-app-intro-slider';
import { heightPercentageToDP as hp, widthPercentageToDP as wp } from 'react-native-responsive-screen';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch } from 'react-redux';
import { completeOnboarding } from './store/thunks/onBoarding';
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
];

const Onboarding = () => {
    const router = useRouter();
    const dispatch = useDispatch();
    const sliderRef = useRef(null);
    const [currentIndex, setCurrentIndex] = useState(0);

    const renderItem = ({ item }) => (
        <View style={{ flex: 1, alignItems: 'center', backgroundColor: 'white' }}>
            <Image source={item.image} style={styles.image} resizeMode="cover" />
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.text}>{item.text}</Text>
        </View>
    );

    const renderNextButton = () => (
        <View style={styles.primaryButton}>
            <Text style={styles.primaryButtonText}>Next</Text>
            <Ionicons name="arrow-forward" size={wp('4.5%')} color="white" />
        </View>
    );

    const renderDoneButton = () => (
        <View style={styles.primaryButton}>
            <Text style={styles.primaryButtonText}>Done</Text>
            <Ionicons name="checkmark-sharp" size={wp('4.5%')} color="white" />
        </View>
    );

    const renderSkipButton = () => (
        <View style={styles.skipButton}>
            <Ionicons name="play-skip-forward-outline" size={wp('4.5%')} />
            <Text style={styles.skipText}>Skip</Text>
        </View>
    );

    const handleSkip = () => {
        sliderRef.current.goToSlide(slides.length - 1);
    };

    const handleDone = () => {
        dispatch(completeOnboarding());
        router.replace('/Home/HomeIndex');
    };

    return (
        <View style={{ flex: 1, backgroundColor: 'white' }}>
            <StatusBar backgroundColor="#FDAD00" barStyle="light-content" />

            <AppIntroSlider
                ref={sliderRef}
                data={slides}
                renderItem={renderItem}
                onDone={handleDone}
                renderNextButton={renderNextButton}
                renderDoneButton={renderDoneButton}
                renderSkipButton={renderSkipButton}
                showSkipButton={currentIndex !== slides.length - 1}
                onSkip={handleSkip}
                onSlideChange={(index) => setCurrentIndex(index)}
                bottomButton={false}
                dotStyle={{
                    width: wp('1%'),
                    height: wp('1%'),
                    borderRadius: wp('1%'),
                    marginTop: hp('2%'),
                    backgroundColor: '#ccc',
                }}
                activeDotStyle={{ backgroundColor: '#000', marginTop: hp('2%'), width: wp('5%'), height: wp('1.5%') }}
            />

            {Platform.OS === 'android' && <SafeAreaView edges={['bottom']} style={{ backgroundColor: 'white' }} />}
        </View>
    );
};

export default Onboarding;

const styles = StyleSheet.create({
    image: {
        width: wp('100%'),
        height: hp('60%'),
        marginBottom: hp('3%'),
    },
    title: {
        fontSize: wp('8%'),
        textAlign: 'center',
        marginBottom: hp('2%'),
        fontFamily: 'Norwester',
        width: wp('70%'),
    },
    text: {
        fontSize: wp('4%'),
        textAlign: 'center',
        color: '#333',
        paddingHorizontal: wp('12%'),
    },
    primaryButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'black',
        marginTop: hp('1%'),
        paddingHorizontal: wp('8%'),
        paddingVertical: hp('1.3%'),
        borderRadius: wp('10%'),
    },
    primaryButtonText: {
        color: 'white',
        marginRight: wp('2%'),
        fontFamily: 'Norwester',
        fontSize: wp('4%'),
    },
    skipButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#E5E5E5',
        paddingHorizontal: wp('6%'),
        paddingVertical: hp('1.3%'),
        borderRadius: wp('10%'),
        marginTop: hp('1%'),
    },
    skipText: {
        marginLeft: wp('2%'),
        fontFamily: 'Norwester',
        fontSize: wp('4%'),
    },
});
