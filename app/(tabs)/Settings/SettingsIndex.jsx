import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const SettingsIndex = () => {
    return (
        <SafeAreaView style={styles.container}>
            <View>
                <Text>SettingsIndex</Text>
            </View>
        </SafeAreaView>
    );
};

export default SettingsIndex;

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
});
