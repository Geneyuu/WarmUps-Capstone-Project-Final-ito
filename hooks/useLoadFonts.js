// hooks/useLoadFonts.js
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';

export const useLoadFonts = () => {
    useEffect(() => {
        SplashScreen.preventAutoHideAsync();
    }, []);

    const [loaded, error] = useFonts({
        Norwester: require('../assets/fonts/norwester.ttf'),
    });

    useEffect(() => {
        if (loaded || error) {
            SplashScreen.hideAsync();
        }
    }, [loaded, error]);

    return loaded;
};
