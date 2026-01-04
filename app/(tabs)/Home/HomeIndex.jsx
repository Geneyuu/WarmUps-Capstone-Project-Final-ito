import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import FirstTimeModal from '../../components/FirstTimeModal';

const HomeIndex = () => {
    return (
        <SafeAreaView style={styles.container}>
            <FirstTimeModal />
        </SafeAreaView>
    );
};

export default HomeIndex;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
    },
});
