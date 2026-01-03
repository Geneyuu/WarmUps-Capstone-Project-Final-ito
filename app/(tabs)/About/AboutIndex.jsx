import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const AboutIndex = () => {
    return (
        <SafeAreaView style={styles.container}>
            <View>
                <Text>AboutIndex</Text>
            </View>
        </SafeAreaView>
    );
};

export default AboutIndex;

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
});
