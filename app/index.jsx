import { useRouter } from 'expo-router';
import * as Speech from 'expo-speech';
import { useEffect, useState } from 'react';
import { Image, StyleSheet, Text, TextInput, View } from 'react-native';
import * as Progress from 'react-native-progress';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';
import useExerciseData from '../hooks/useExerciseData';
import { useLoadFonts } from '../hooks/useLoadFonts';
import { checkOnboardingStatus } from './store/thunks/onBoarding';

// Disable font scaling globally
Text.defaultProps = Text.defaultProps || {};
Text.defaultProps.allowFontScaling = false;

TextInput.defaultProps = TextInput.defaultProps || {};
TextInput.defaultProps.allowFontScaling = false;

const Index = () => {
    const router = useRouter();
    const dispatch = useDispatch();
    const { hasSeenOnboarding } = useSelector((state) => state.onboarding);
    const fontsLoaded = useLoadFonts();
    useExerciseData();

    const [progress, setProgress] = useState(0);

    // Check onboarding status on app load
    useEffect(() => {
        dispatch(checkOnboardingStatus());
    }, []);

    // Navigate if onboarding already seen
    useEffect(() => {
        if (hasSeenOnboarding) {
            router.replace('/Home/HomeIndex');
        }
    }, [hasSeenOnboarding]);

    // TTS warmup
    useEffect(() => {
        const warmUpTTS = async () => {
            try {
                const voices = await Speech.getAvailableVoicesAsync();
                const preferredVoice = voices.find((v) => v.language === 'en-US') || voices.find((v) => v.language?.startsWith('en')) || voices[0];

                if (preferredVoice) {
                    Speech.speak(' ', {
                        voice: preferredVoice.identifier,
                        volume: 0,
                    });
                }
            } catch (e) {
                console.log('TTS warmup error:', e);
            }
        };
        warmUpTTS();
    }, []);

    // Progress bar animation
    useEffect(() => {
        if (!hasSeenOnboarding) {
            const duration = 4000;
            const intervalTime = 100;
            const increment = intervalTime / duration;

            const interval = setInterval(() => {
                setProgress((prev) => {
                    const next = prev + increment;
                    return next >= 1 ? 1 : next;
                });
            }, intervalTime);

            return () => clearInterval(interval);
        }
    }, [hasSeenOnboarding]);

    // Navigate to Onboarding when progress completes
    useEffect(() => {
        if (progress >= 1 && !hasSeenOnboarding) {
            const timeout = setTimeout(() => {
                router.replace('/Onboarding');
            }, 500);
            return () => clearTimeout(timeout);
        }
    }, [progress, hasSeenOnboarding]);

    if (!fontsLoaded) return null;

    return (
        <SafeAreaView style={styles.container}>
            {!hasSeenOnboarding && (
                <View style={styles.centerContent}>
                    <View style={styles.logoGroup}>
                        <Image source={require('../assets/images/logo/applogo_modified.png')} resizeMode="contain" style={styles.mainLogo} />
                        <Text style={styles.titleText}>BASKETBALL WARMUPS</Text>
                        <View style={styles.progressWrapper}>
                            <Progress.Bar progress={progress} width={wp(45)} height={23} color="black" unfilledColor="#e5e5e5" borderWidth={2} borderRadius={1} />
                            <View style={styles.progressOverlay}>
                                <Text style={styles.progressText}>Loading: {Math.round(progress * 100)}%</Text>
                            </View>
                        </View>
                    </View>
                </View>
            )}

            <View style={styles.footer}>
                <Image source={require('../assets/images/logo/cvsulogo.png')} resizeMode="contain" style={styles.footerLogo} />
                <Text style={styles.footerText}>Cavite State University</Text>
            </View>
        </SafeAreaView>
    );
};

export default Index;

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: 'white' },
    centerContent: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    logoGroup: { alignItems: 'center', gap: 20 },
    mainLogo: { width: wp(40), height: wp(40) },
    titleText: {
        width: wp(70),
        textAlign: 'center',
        fontSize: wp(9),
        lineHeight: wp(9),
        letterSpacing: -1,
        fontFamily: 'Norwester',
        color: 'black',
        textShadowColor: 'rgba(0,0,0,0.12)',
        textShadowOffset: { width: 2, height: 4 },
        textShadowRadius: 1,
    },
    progressWrapper: { marginTop: 50, position: 'relative', justifyContent: 'center', alignItems: 'center' },
    progressOverlay: { position: 'absolute', width: '100%', height: '100%', justifyContent: 'center', alignItems: 'center' },
    progressText: {
        fontSize: wp(4),
        fontFamily: 'Norwester',
        color: 'white',
        textShadowColor: 'rgba(0,0,0,1)',
        textShadowOffset: { width: 2, height: 1 },
        textShadowRadius: 1,
    },
    footer: { alignItems: 'center', paddingBottom: 20, gap: 6 },
    footerLogo: { width: wp(20), height: wp(15) },
    footerText: { fontSize: wp(3.2), fontFamily: 'Norwester', color: '#6b7280' },
});
