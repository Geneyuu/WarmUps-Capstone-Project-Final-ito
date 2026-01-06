import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setExercises } from '../app/store/slices/exercisesDataSlice';
import { loadExercises, saveExercises } from '../app/utils/exerciseStorage';

const useExerciseData = () => {
    const dispatch = useDispatch();
    const exercises = useSelector(state => state.exercisesData.exercises);

   useEffect(() => {
          const initExercises = async () => {
              const storedExercisesData = await loadExercises();

              console.log('Loaded from AsyncStorage:', storedExercisesData);

              if (storedExercisesData && storedExercisesData.length > 0) {
                  dispatch(setExercises(storedExercisesData));
              } else {
                  await saveExercises(exercises);
                  // console.log('Saved to AsyncStorage:', exercisesState);
              }
          };
  
          initExercises();
      }, []);
  
}

export default useExerciseData
