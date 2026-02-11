import { Stack } from 'expo-router';
import { Provider } from 'react-redux';
import './global.css';
import store from './store';

export default function RootLayout() {
    console.log('Hermes enabled:', !!global.HermesInternal);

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
