import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setIntensityValue } from '../app/store/slices/exercisesDataSlice';
import { loadIntensityValue, saveIntensityValue } from '../app/utils/intensityStorage';

const useIntensityData = () => {
    const dispatch = useDispatch();
    const intesityValue = useSelector(state => state.exercisesData.intensityValue);

   useEffect(() => {
          const initIntensityData = async () => {
              const storedIntensityData = await loadIntensityValue();

              console.log('Loaded from AsyncStorage:', storedIntensityData);

              if (storedIntensityData && storedIntensityData.length > 0) {
                  dispatch(setIntensityValue(storedIntensityData));
              } else {
                  await saveIntensityValue(intesityValue);
                  // console.log('Saved to AsyncStorage:', exercisesState);
              }
          };
  
          initIntensityData();
      }, []);
  
}

export default useIntensityData
