// hooks/useLoadFonts.js
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';

export const useLoadFonts = () => {
    // Prevent splash screen from auto-hiding immediately
    useEffect(() => {
        SplashScreen.preventAutoHideAsync();
    }, []);

    // Load all your fonts here
    const [loaded, error] = useFonts({
        Norwester: require('../assets/fonts/norwester.ttf'),
        // Add more fonts as needed
    });

    // Hide splash screen once fonts are loaded or error occurs
    useEffect(() => {
        if (loaded || error) {
            SplashScreen.hideAsync();
        }
    }, [loaded, error]);

    return loaded; //  hook returns boolean only
};
