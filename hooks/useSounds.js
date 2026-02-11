import { Audio } from 'expo-av';
import { useEffect, useState } from 'react';

const useSounds = () => {
    const [tickSound, setTickSound] = useState(null);
    const [soundsLoaded, setSoundsLoaded] = useState(false);

    useEffect(() => {
        let loadedSound;

        const loadTickSound = async () => {
            try {
                const { sound } = await Audio.Sound.createAsync(
                    require('../assets/sounds/ticking-sound-v3.mp3'),
                    {
                        isLooping: true,
                        volume: 1.0,
                        rate: 0.95,
                    },
                );

                loadedSound = sound;
                setTickSound(sound);
                setSoundsLoaded(true);
            } catch (error) {
                console.log(error);
            }
        };

        loadTickSound();

        return () => {
            if (loadedSound) {
                loadedSound.unloadAsync();
                console.log('🧹 Tick sound unloaded.');
            }
        };
    }, []);

    return { tickSound, soundsLoaded };
};

export default useSounds;
