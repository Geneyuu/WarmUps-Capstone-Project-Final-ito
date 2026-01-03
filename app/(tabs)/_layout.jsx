import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { TouchableOpacity } from 'react-native';

export default function TabsLayout() {
    return (
        <>
            {/* 👇 STATUS BAR CONTROL */}
            <StatusBar
                style="dark" // black icons
                backgroundColor="white" // white background (Android)
            />

            <Tabs
                screenOptions={{
                    headerShown: false,
                    tabBarActiveTintColor: '#000',

                    // KEEP touchable feel
                    tabBarButton: props => (
                        <TouchableOpacity {...props} activeOpacity={0.4} />
                    ),

                    // PREVENT RELOAD / REMOUNT
                    unmountOnBlur: false,
                    lazy: true,
                    detachInactiveScreens: false,
                }}
            >
                <Tabs.Screen
                    name="Home"
                    options={{
                        title: 'Home',
                        tabBarIcon: ({ color, size }) => (
                            <Ionicons name="home" color={color} size={size} />
                        ),
                    }}
                />

                <Tabs.Screen
                    name="Search"
                    options={{
                        title: 'Search',
                        tabBarIcon: ({ color, size }) => (
                            <Ionicons
                                name="search-outline"
                                color={color}
                                size={size}
                            />
                        ),
                    }}
                />

                <Tabs.Screen
                    name="About"
                    options={{
                        title: 'About',
                        tabBarIcon: ({ color, size }) => (
                            <Ionicons
                                name="person-outline"
                                color={color}
                                size={size}
                            />
                        ),
                    }}
                />

                <Tabs.Screen
                    name="Settings"
                    options={{
                        title: 'Settings',
                        tabBarIcon: ({ color, size }) => (
                            <Ionicons
                                name="settings-outline"
                                color={color}
                                size={size}
                            />
                        ),
                    }}
                />
            </Tabs>
        </>
    );
}
