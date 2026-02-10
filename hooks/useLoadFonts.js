import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect, useRef } from 'react';

// // keep splash visible while loading
// SplashScreen.preventAutoHideAsync().catch(() => {
//   /* ignore if already prevented */
// });

export const useLoadFonts = () => {
    const splashHidden = useRef(false);

    const [loaded, error] = useFonts({
        Norwester: require('../assets/fonts/norwester.ttf'),
        'Oswald-Bold': require('../assets/fonts/Oswald-Bold.ttf'),
        'Karla-Regular': require('../assets/fonts/Karla-Regular.ttf'),
        'Karla-SemiBold': require('../assets/fonts/Karla-SemiBold.ttf'),
    });

    useEffect(() => {
        if ((loaded || error) && !splashHidden.current) {
            splashHidden.current = true;
            SplashScreen.hideAsync().catch(() => {});
        }
    }, [loaded, error]);

    return loaded;
};
