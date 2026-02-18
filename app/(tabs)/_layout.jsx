import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { TouchableOpacity, View } from 'react-native';

import StartModal from '../components/StartModal';

function renderTabIcon(props, activeIcon, inactiveIcon) {
    const { focused, color, size } = props;

    return (
        <View style={{ width: '100%', alignItems: 'center' }}>
            {focused && (
                <View
                    style={{
                        position: 'absolute',
                        top: -11,
                        width: 40,
                        height: 3,
                        backgroundColor: '#000',
                    }}
                />
            )}
            <Ionicons
                name={focused ? activeIcon : inactiveIcon}
                color={color}
                size={size}
            />
        </View>
    );
}

export default function TabsLayout() {
    const [isModalVisible, setIsModalVisible] = useState(false);

    const toggleModal = () => {
        setIsModalVisible((prev) => !prev);
    };

    return (
        <>
            {/* STATUS BAR */}
            <StatusBar style="dark" backgroundColor="white" />

            {/* 🔥 START MODAL */}
            <StartModal
                isModalVisible={isModalVisible}
                toggleModal={toggleModal}
            />

            {/* TABS */}
            <Tabs
                screenOptions={{
                    headerShown: false,
                    tabBarActiveTintColor: '#000',
                    tabBarInactiveTintColor: '#000',

                    tabBarLabelStyle: {
                        fontFamily: 'Norwester',
                        fontSize: 12,
                    },

                    tabBarStyle: {
                        height: 95,
                        paddingBottom: 0,
                        paddingTop: 5,
                        backgroundColor: '#f2f2f2',
                    },

                    // tabBarButton: (props) => (
                    //     <TouchableOpacity {...props} activeOpacity={0.5} />
                    // ),

                    // unmountOnBlur: false,
                    // lazy: true,
                    // detachInactiveScreens: false,
                }}
            >
                {/* HOME */}
                <Tabs.Screen
                    name="Home"
                    options={{
                        title: 'Home',
                        tabBarIcon: (props) =>
                            renderTabIcon(props, 'home', 'home-outline'),
                    }}
                />

                {/* SEARCH */}
                <Tabs.Screen
                    name="Search"
                    options={{
                        title: 'Search',
                        tabBarItemStyle: { marginRight: 30 },
                        tabBarIcon: (props) =>
                            renderTabIcon(props, 'search', 'search-outline'),
                    }}
                />

                {/* ABOUT */}
                <Tabs.Screen
                    name="About"
                    options={{
                        title: 'About-Us',
                        tabBarItemStyle: { marginLeft: 30 },
                        tabBarIcon: (props) =>
                            renderTabIcon(props, 'person', 'person-outline'),
                    }}
                />

                {/* SETTINGS */}
                <Tabs.Screen
                    name="Settings"
                    options={{
                        title: 'Settings',
                        tabBarIcon: (props) =>
                            renderTabIcon(
                                props,
                                'settings',
                                'settings-outline',
                            ),
                    }}
                />
            </Tabs>

            {/*  CENTER BASKETBALL BUTTON */}
            <View
                pointerEvents="box-none"
                style={{
                    position: 'absolute',
                    bottom: 0,
                    alignSelf: 'center',
                }}
            >
                <View
                    style={{
                        width: 64,
                        height: 120,
                        borderTopLeftRadius: 32,
                        borderTopRightRadius: 32,
                        backgroundColor: 'black',
                        justifyContent: 'flex-start',
                        alignItems: 'center',
                        elevation: 5,
                    }}
                >
                    <TouchableOpacity
                        activeOpacity={0.7}
                        onPress={() => setIsModalVisible(true)}
                    >
                        <Ionicons
                            name="basketball-sharp"
                            size={65}
                            color="white"
                        />
                    </TouchableOpacity>
                </View>
            </View>
        </>
    );
}
