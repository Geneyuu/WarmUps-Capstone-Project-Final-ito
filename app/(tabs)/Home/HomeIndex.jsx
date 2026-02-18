import { useState } from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import {
    heightPercentageToDP as hp,
    widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useSelector } from 'react-redux';
import useProfile from '../../../hooks/useProfile';
import Categories from '../../components/Categories';
import FeaturedExercises from '../../components/FeaturedExercises';
import FirstTimeModal from '../../components/FirstTimeModal';
import ProfileModal from '../../components/ProfileModal';

const HomeIndex = () => {
    const { userName } = useProfile();
    const [showProfileModal, setShowProfileModal] = useState(false);
    const profileImage = useSelector((state) => state.profileData.profileImage);
    return (
        <SafeAreaView className="flex-1" edges={['top']}>
            <FirstTimeModal />

            {/* HEADER */}
            <View className="flex-row items-center justify-between px-5 my-4">
                {/* LEFT */}
                <View>
                    <View className="relative self-start">
                        <Text style={styles.appName}>WarmUps</Text>

                        <Image
                            source={require('../../../assets/images/logo/applogo_modified.png')}
                            style={styles.overlayLogo}
                        />
                    </View>

                    <Text
                        className="text-gray-600 text-[11px]"
                        style={styles.subtitle}
                    >
                        Cavite State University
                    </Text>

                    <Text
                        className="text-gray-600 text-[11px]"
                        style={styles.subtitle}
                    >
                        Basketball WarmUp Exercises
                    </Text>
                </View>

                {/* RIGHT */}
                <View className="flex-row items-center mt-0">
                    <View className="items-end mr-1">
                        <Text style={styles.greetingText}>
                            Hello,{' '}
                            <Text style={styles.userName}>{userName}</Text>
                        </Text>

                        {/* <Text style={styles.welcomeText}>Welcome Back</Text> */}
                    </View>

                    <TouchableOpacity
                        activeOpacity={0.8}
                        onPress={() => setShowProfileModal(true)}
                    >
                        <Image
                            source={
                                profileImage
                                    ? { uri: profileImage }
                                    : require('../../../assets/images/logo/default-logo.webp')
                            }
                            style={styles.profileImage}
                        />
                    </TouchableOpacity>
                </View>
            </View>

            {/* FEATURED EXERCISES */}
            <FeaturedExercises />
            <Categories />

            {/* PROFILE MODAL */}
            <ProfileModal
                visible={showProfileModal}
                onClose={() => setShowProfileModal(false)}
                userName={userName}
            />
        </SafeAreaView>
    );
};

export default HomeIndex;

const styles = StyleSheet.create({
    /* TITLE */
    appName: {
        fontFamily: 'Oswald-Bold',
        fontSize: wp(11),
        letterSpacing: -1.5,
        color: '#000',
        textShadowColor: 'rgba(0,0,0,0.1)',
        textShadowOffset: { width: 1, height: 1 },
        textShadowRadius: 3,
    },

    overlayLogo: {
        position: 'absolute',
        width: 45,
        height: 35,
        top: -hp(0.9),
        left: wp(7.4),
        resizeMode: 'contain',

        // iOS shadow
        shadowColor: '#000',
        shadowOffset: { width: -4, height: 0 },
        shadowOpacity: 0.18,
        // Android shadow
    },

    subtitle: {
        fontFamily: 'Karla-Regular',
    },

    /* RIGHT */
    greetingText: {
        fontFamily: 'Norwester',
        fontSize: wp(3.2),
        letterSpacing: -1,
        color: '#888',
    },

    userName: {
        fontFamily: 'Norwester',
        fontSize: wp(4.5),
        color: 'black',
        textShadowColor: 'rgba(0,0,0,0.2)',
        textShadowOffset: { width: 1, height: 0 },
        textShadowRadius: 2,
    },

    welcomeText: {
        fontFamily: 'Norwester',
        fontSize: wp(2.6),
        letterSpacing: -1,
        color: '#666',
    },

    profileImage: {
        width: wp(15),
        height: wp(15),
        borderRadius: wp(8),
        resizeMode: 'cover',
        marginRight: 6,
    },
});
