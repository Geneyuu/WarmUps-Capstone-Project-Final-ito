import { Stack } from 'expo-router';
import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const LayoutSearch = () => {
    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <Stack screenOptions={{ headerShown: false }} />
        </SafeAreaView>
    );
};

export default LayoutSearch;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f2f2f2', // optional
    },
});
