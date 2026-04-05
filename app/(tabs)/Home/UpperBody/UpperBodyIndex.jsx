import { useSelector } from 'react-redux';
import ExerciseDynamicCategory from '../../../components/ExerciseDynamicCategory';

const UpperBodyIndex = () => {
    const { exercises } = useSelector((state) => state.exercisesData);

    console.log('Exercises from Redux Store:', exercises);

    return (
        <>
            <ExerciseDynamicCategory
                title="Upper Body Warm-Up Exercises"
                description="Improve your basketball performance with these Upper Body warm-up exercises. Strengthening your shoulders, chest, and arms helps you shoot, pass, and defend more effectively while reducing the risk of injury. Get ready to boost your power and mobility on the court!"
                image={require('../../../../assets/images/exercises/ShoulderRoll.jpg')}
                exercises={exercises}
                category="upper"
            />
        </>
    );
};

export default UpperBodyIndex;
