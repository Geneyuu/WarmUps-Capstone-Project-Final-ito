import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const HomeIndex = () => {
    return (
        <SafeAreaView style={styles.container}>
            <View>
                <Text>HomeIndex</Text>
            </View>
        </SafeAreaView>
    );
};

export default HomeIndex;

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
});
