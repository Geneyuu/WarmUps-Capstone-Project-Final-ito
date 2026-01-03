import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const SearchIndex = () => {
    return (
        <SafeAreaView style={styles.container}>
            <View>
                <Text>SearchIndex</Text>
            </View>
        </SafeAreaView>
    );
};

export default SearchIndex;

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
});
