import { useSelector } from 'react-redux';
import ExerciseDynamicCategory from '../../../components/ExerciseDynamicCategory';

const DynamicIndex = () => {
    const { exercises } = useSelector((state) => state.exercisesData);

    console.log('Exercises from Redux Store:', exercises);

    return (
        <>
            <ExerciseDynamicCategory
                title="Dynamic Exercises"
                description="Get ready for your basketball session with these dynamic warm-up exercises. Designed to increase mobility, activate key muscle groups, and prepare your body for peak performance on the court."
                image={require('../../../../assets/images/exercises/WalkingHighKnees.jpg')}
                exercises={exercises}
                category="dynamic"
            />
        </>
    );
};

export default DynamicIndex;
