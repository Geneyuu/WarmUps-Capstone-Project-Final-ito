import exercisesList from '../../../constants/exerciseData';
import ExerciseScreen from '../../Home/DynamicExercisesPath/ExerciseScreenInfo';

const DynamicExercisesPathIndex = () => {
    return (
        <ExerciseScreen
            title="Dynamic Exercises"
            description="Get ready for your basketball session with these dynamic warm-up exercises. Designed to increase mobility, activate key muscle groups, and prepare your body for peak performance on the court."
            image={require('../../../../assets/images/exercises/Overhead Stretch.jpg')}
            duration="10 mins"
            calories="320 cal"
            exercises={exercisesList}
            category="dynamic"
        />
    );
};

export default DynamicExercisesPathIndex;
//tetst
