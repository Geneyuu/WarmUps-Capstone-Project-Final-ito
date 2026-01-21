import { StyleSheet } from 'react-native';
import { useSelector } from 'react-redux';
import ExerciseDynamicCategory from '../../../components/ExerciseDynamicCategory';

const UpperBodyIndex = () => {
    const { exercises } = useSelector(state => state.exercisesData);

    console.log('Exercises from Redux Store:', exercises);

    return (
        <>
            <ExerciseDynamicCategory
                title="Upper Body Exercises"
                description="Get ready to move! These whole body warm-up exercises are designed to activate your muscles, loosen your joints, and prepare you for peak basketball performance. Start strong, stay flexible, and reduce your risk of injury—let’s get you game-ready!"
                image={require('../../../../assets/images/exercises/Overhead Stretch.jpg')}
                exercises={exercises}
            />
        </>
    );
};

export default UpperBodyIndex;

const styles = StyleSheet.create({});
