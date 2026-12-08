// app/_layout.tsx
import { Stack } from 'expo-router';
import { StatusBar } from 'react-native';

const Layout = () => {
    return (
        <>
            <StatusBar translucent backgroundColor="transparent" barStyle="light-content" />
            <Stack
                screenOptions={{
                    headerShown: false,
                }}
            />
        </>
    );
};

export default Layout;
