import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { Provider } from 'react-redux';

import { colors, fonts } from '@/constants/theme';
import store from '@/store';

// Keep the native splash screen up until the fonts are ready
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
    const [fontsLoaded, fontError] = useFonts({
        [fonts.regular]: require('@/assets/fonts/Barlow-Regular.ttf'),
        [fonts.medium]: require('@/assets/fonts/Barlow-Medium.ttf'),
        [fonts.semibold]: require('@/assets/fonts/Barlow-SemiBold.ttf'),
        [fonts.bold]: require('@/assets/fonts/Barlow-Bold.ttf'),
        [fonts.title]: require('@/assets/fonts/BarlowCondensed-Bold.ttf'),
        [fonts.logo]: require('@/assets/fonts/BarlowCondensed-ExtraBoldItalic.ttf'),
    });

    useEffect(() => {
        if (fontsLoaded || fontError) {
            SplashScreen.hideAsync();
        }
    }, [fontsLoaded, fontError]);

    if (!fontsLoaded && !fontError) {
        return null;
    }

    return (
        <Provider store={store}>
            <StatusBar style="dark" />
            <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.background } }}>
                <Stack.Screen name="index" options={{ animation: 'fade' }} />
                <Stack.Screen name="(tabs)" options={{ animation: 'fade' }} />
                <Stack.Screen name="start" options={{ presentation: 'transparentModal', animation: 'fade' }} />
                <Stack.Screen name="workout" options={{ gestureEnabled: false }} />
            </Stack>
        </Provider>
    );
}
