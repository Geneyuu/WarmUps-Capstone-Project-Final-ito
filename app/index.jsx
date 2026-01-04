import { useRouter } from 'expo-router';
import { useEffect } from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';
import { useLoadFonts } from '../hooks/useLoadFonts';
import { setExercises } from './store/exercisesDataSlice';
import { loadExercises, saveExercises } from './utils/exerciseStorage';

const Index = () => {
    const router = useRouter();
    const fontsLoaded = useLoadFonts();
    const dispatch = useDispatch();

    const exercisesState = useSelector(state => state.exercisesData.exercises);
    // console.log('Exercises State:', exercisesState);

    useEffect(() => {
        const initExercises = async () => {
            const stored = await loadExercises();

            console.log('Loaded from AsyncStorage:', stored);

            if (stored && stored.length > 0) {
                dispatch(setExercises(stored));
            } else {
                await saveExercises(exercisesState);
                // console.log('Saved to AsyncStorage:', exercisesState);
            }
        };

        initExercises();
    }, []);

    useEffect(() => {
        // Splash screen timer
        const bootUpScreenTimer = setTimeout(() => {
            router.replace('/Onboarding');
        }, 3000);

        return () => clearTimeout(bootUpScreenTimer);
    }, []);

    if (!fontsLoaded) return null;

    return (
        <SafeAreaView className="flex-1 bg-white">
            {/* Main content */}
            <View className="flex-1 justify-center items-center">
                <View className="items-center gap-5">
                    <Image
                        source={require('../assets/images/logo/applogo_modified.png')}
                        resizeMode="contain"
                        style={styles.mainLogo}
                    />
                    <Text
                        className="leading-tight w-64 tracking-tighter text-black font-norwester text-center px-4 py-2 rounded-lg"
                        style={styles.titleText}
                    >
                        BASKETBALL WARMUPS
                    </Text>
                </View>
            </View>

            {/* Footer */}
            <View className="items-center gap-2 pb-5">
                <Image
                    source={require('../assets/images/logo/cvsulogo.png')}
                    resizeMode="contain"
                    style={styles.footerLogo}
                />
                <Text
                    className="text-gray-500 text-sm font-norwester"
                    style={styles.footerText}
                >
                    Cavite State University
                </Text>
            </View>
        </SafeAreaView>
    );
};

export default Index;

const styles = StyleSheet.create({
    mainLogo: {
        width: wp(40),
        height: wp(40),
    },
    titleText: {
        fontSize: wp(9),
        lineHeight: wp(9),
        textShadowColor: 'rgba(0,0,0,0.12)',
        textShadowOffset: { width: 2, height: 4 },
        textShadowRadius: 1,
    },
    footerLogo: {
        width: wp(20),
        height: wp(15),
    },
    footerText: {
        fontSize: wp(3.2),
    },
});
