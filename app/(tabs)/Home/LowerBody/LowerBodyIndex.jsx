import { useSelector } from 'react-redux';
import ExerciseDynamicCategory from '../../../components/ExerciseDynamicCategory';

const LowerBodyIndex = () => {
    const { exercises } = useSelector((state) => state.exercisesData);

    console.log('Exercises from Redux Store:', exercises);

    return (
        <>
            <ExerciseDynamicCategory
                title="Lower Body Exercises"
                description="These lower body warm-ups improve hip mobility, enhance balance, and activate your quads, hamstrings, and glutes. They help increase flexibility, build leg strength, and prepare you for quick cuts, jumps, and explosive movements on the court—while reducing your risk of injury."
                image={require('../../../../assets/images/exercises/WalkingLunges.jpg')}
                exercises={exercises}
                category="lower"
            />
        </>
    );
};

export default LowerBodyIndex;
