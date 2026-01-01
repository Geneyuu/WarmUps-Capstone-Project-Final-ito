import { Stack } from 'expo-router';
import './global.css';
export default function RootLayout() {
    return (
        <Stack>
            {/* Specific Screen stack config para maadjust */}
            <Stack.Screen name="index" options={{ headerShown: false }} />
            <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
            <Stack.Screen name="Onboarding" options={{ headerShown: false }} />
        </Stack>
    );
}
