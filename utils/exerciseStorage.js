import AsyncStorage from '@react-native-async-storage/async-storage';
const Key = 'EXERCISES_DATA';

export const saveExercises = async (exercises) => {
    await AsyncStorage.setItem(Key, JSON.stringify(exercises));
};

export const loadExercises = async () => {
    const data = await AsyncStorage.getItem(Key);
    return data ? JSON.parse(data) : null;
};
