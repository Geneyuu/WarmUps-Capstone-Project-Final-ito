// app/_layout.tsx
import { Stack } from 'expo-router';
import { StatusBar } from 'react-native';

const Layout = () => {
    return (
        <>
            <StatusBar
                translucent
                backgroundColor="transparent"
                barStyle="dark-content"
            />
            <Stack
                screenOptions={{
                    headerShown: false,
                }}
            />
        </>
    );
};

export default Layout;
