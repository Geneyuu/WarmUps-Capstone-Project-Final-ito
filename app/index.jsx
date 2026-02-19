import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import * as Progress from 'react-native-progress';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';
import { SafeAreaView } from 'react-native-safe-area-context';
import useExerciseData from '../hooks/useExerciseData';
import { useLoadFonts } from '../hooks/useLoadFonts';

const Index = () => {
    const router = useRouter();
    const fontsLoaded = useLoadFonts();
    useExerciseData();

    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const duration = 3500;
        const intervalTime = 100;
        const increment = intervalTime / duration;

        const interval = setInterval(() => {
            setProgress((prev) => {
                const next = prev + increment;
                if (next >= 1) {
                    clearInterval(interval);
                    return 1;
                }
                return next;
            });
        }, intervalTime);

        // redirect after 3 seconds
        const timer = setTimeout(() => {
            router.replace('/Onboarding');
        }, duration);

        return () => {
            clearInterval(interval);
            clearTimeout(timer);
        };
    }, []);

    if (!fontsLoaded) return null;

    return (
        <SafeAreaView className="flex-1 bg-white">
            <View className="flex-1 justify-center items-center">
                <View className="items-center gap-5">
                    <Image source={require('../assets/images/logo/applogo_modified.png')} resizeMode="contain" style={styles.mainLogo} />
                    <Text className="leading-tight w-64 tracking-tighter text-black font-norwester text-center px-4 py-2 rounded-lg" style={styles.titleText}>
                        BASKETBALL WARMUPS
                    </Text>

                    {/* loading bar */}
                    <Progress.Bar progress={progress} width={wp(40)} height={10} color="orange" borderRadius={0} style={{ marginTop: 12 }} />
                </View>
            </View>

            <View className="items-center gap-2 pb-5">
                <Image source={require('../assets/images/logo/cvsulogo.png')} resizeMode="contain" style={styles.footerLogo} />
                <Text className="text-gray-500 text-sm font-norwester" style={styles.footerText}>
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
