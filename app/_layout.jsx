import { Stack } from 'expo-router';
import { useEffect } from 'react';
import { BackHandler } from 'react-native';
import { Provider } from 'react-redux';
import './global.css';
import store from './store';

export default function RootLayout() {
    console.log('Hermes enabled:', !!global.HermesInternal);
    useEffect(() => {
        const backAction = () => {
            // Prevent default back action everywhere
            return true;
        };

        const backHandler = BackHandler.addEventListener(
            'hardwareBackPress',
            backAction,
        );

        return () => backHandler.remove();
    }, []);
    return (
        <Provider store={store}>
            <Stack>
                <Stack.Screen name="index" options={{ headerShown: false }} />
                <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
                <Stack.Screen
                    name="StartExerciseScreen"
                    options={{ headerShown: false }}
                />
                <Stack.Screen
                    name="DynamicRoute"
                    options={{ headerShown: false }}
                />
                <Stack.Screen
                    name="Onboarding"
                    options={{ headerShown: false }}
                />
            </Stack>
        </Provider>
    );
}
