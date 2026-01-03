import { Button, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';
import { decrement, increment } from '../../store/counterSlice';

const HomeIndex = () => {
    const dispatch = useDispatch();
    const count = useSelector(state => state.counter.value);

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.box}>
                <Text style={styles.text}>Count: {count}</Text>

                <Button
                    title="Increment"
                    onPress={() => dispatch(increment())}
                />

                <Button
                    title="Decrement"
                    onPress={() => dispatch(decrement())}
                />
            </View>
        </SafeAreaView>
    );
};

export default HomeIndex;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
    },
    box: {
        alignItems: 'center',
    },
    text: {
        fontSize: 24,
        marginBottom: 16,
    },
});
