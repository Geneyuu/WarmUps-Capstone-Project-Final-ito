import { Video } from 'expo-av';
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Carousel from 'react-native-reanimated-carousel';
import {
    heightPercentageToDP as hp,
    widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

import { EXERCISE_ASSETS } from '../constants/exerciseAssets';
import { exercises } from '../constants/exerciseData';

const FeaturedExercises = () => {
    const [videosToShow, setVideosToShow] = useState([]);
    const [currentSlide, setCurrentSlide] = useState(0);
    const router = useRouter();

    useEffect(() => {
        const mergedExercises = exercises
            .map((exercise) => ({
                ...exercise,
                ...EXERCISE_ASSETS[exercise.id],
            }))
            .filter((exercise) => exercise.video);

        const shuffled = [...mergedExercises].sort(() => Math.random() - 0.5);
        setVideosToShow(shuffled.slice(0, 3));
    }, []);

    if (videosToShow.length === 0) return null;

    return (
        <View className="mb-4">
            <Text className="ml-5 -mb-2 font-norwester" style={styles.heading}>
                Featured Exercises
            </Text>

            <Carousel
                loop
                width={wp(100)}
                height={hp(26)}
                data={videosToShow}
                onSnapToItem={setCurrentSlide}
                autoPlay
                autoPlayInterval={3000}
                pagingEnabled
                mode="parallax"
                modeConfig={{
                    parallaxScrollingScale: 0.81,
                    parallaxScrollingOffset: wp(25),
                }}
                renderItem={({ item, index }) => (
                    <TouchableOpacity
                        activeOpacity={0.85}
                        onPress={() =>
                            router.push({
                                pathname: '/DynamicRoute/[id]',
                                params: { id: item.id },
                            })
                        }
                        style={{ flex: 1 }}
                    >
                        <View
                            className="w-full h-full overflow-hidden"
                            style={styles.videoWrapper}
                        >
                            <Video
                                source={item.video}
                                style={styles.video}
                                resizeMode="cover"
                                shouldPlay={index === currentSlide}
                                isLooping
                                isMuted
                            />

                            <View className="absolute right-3 bottom-3">
                                <Text
                                    className="bg-black/50 text-white px-3 py-1 rounded-xl font-norwester"
                                    style={styles.overlayText}
                                >
                                    {item.name}
                                </Text>
                            </View>
                        </View>
                    </TouchableOpacity>
                )}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    heading: {
        fontSize: hp(2),
    },
    videoWrapper: {
        borderRadius: wp(4),
    },
    video: {
        width: '100%',
        height: '100%',
    },
    overlayText: {
        fontSize: hp(1.6),
    },
});

export default FeaturedExercises;
