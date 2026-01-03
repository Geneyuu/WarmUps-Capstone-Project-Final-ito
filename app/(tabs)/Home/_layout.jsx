import { Stack } from 'expo-router';
import { StyleSheet } from 'react-native';

const LayoutHome = () => {
    return (
        <Stack
            screenOptions={{
                headerShown: false,
            }}
        ></Stack>
    );
};

const styles = StyleSheet.create({});

export default LayoutHome;
