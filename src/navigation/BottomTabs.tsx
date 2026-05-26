import React from "react";
import { View, StyleSheet, Platform } from "react-native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Ionicons from "react-native-vector-icons/Ionicons";
import { useTheme } from "../theme/ThemeContext";

// Import screens
import HomeScreen from "../screens/HomeScreen";
import MeetupsScreen from "../screens/MeetupsScreen";
import GroupsScreen from "../screens/GroupsScreen";
import ChatInboxScreen from "../screens/ChatInboxScreen";
import ProfileScreen from "../screens/ProfileScreen";

import { RootTabParamList } from "./NavigationTypes";

const Tab = createBottomTabNavigator<RootTabParamList>();

export default function BottomTabs() {
    const { colors } = useTheme();

    return (
        <Tab.Navigator
            screenOptions={{
                headerShown: false,
                tabBarShowLabel: true,
                tabBarActiveTintColor: colors.primary,
                tabBarInactiveTintColor: colors.textMuted,
                tabBarLabelStyle: {
                    fontSize: 11,
                    fontWeight: "600",
                    marginTop: -2,
                },
                tabBarStyle: {
                    backgroundColor: colors.surface,
                    borderTopColor: colors.border,
                    borderTopWidth: 1,
                    height: Platform.OS === "ios" ? 86 : 68,
                    paddingTop: 8,
                    paddingBottom: Platform.OS === "ios" ? 28 : 10,
                },
            }}
        >
            <Tab.Screen
                name="Home"
                component={HomeScreen}
                options={{
                    title: "Home",
                    tabBarIcon: ({ color, focused }) => (
                        <Ionicons name={focused ? "home" : "home-outline"} size={24} color={color} />
                    ),
                }}
            />
            <Tab.Screen
                name="Meetups"
                component={MeetupsScreen}
                options={{
                    title: "Meetups",
                    tabBarIcon: ({ color, focused }) => (
                        <Ionicons name={focused ? "calendar" : "calendar-outline"} size={24} color={color} />
                    ),
                }}
            />
            <Tab.Screen
                name="Groups"
                component={GroupsScreen}
                options={{
                    title: "Groups",
                    tabBarIcon: ({ color, focused }) => (
                        <Ionicons name={focused ? "people" : "people-outline"} size={24} color={color} />
                    ),
                }}
            />
            <Tab.Screen
                name="Chat"
                component={ChatInboxScreen}
                options={{
                    title: "Chat",
                    tabBarIcon: ({ color, focused }) => (
                        <View>
                            <Ionicons name={focused ? "chatbubble" : "chatbubble-outline"} size={24} color={color} />
                            <View style={[styles.badge, { backgroundColor: colors.primary }]} />
                        </View>
                    ),
                }}
            />
            <Tab.Screen
                name="Profile"
                component={ProfileScreen}
                options={{
                    title: "Profile",
                    tabBarIcon: ({ color, focused }) => (
                        <Ionicons name={focused ? "person" : "person-outline"} size={24} color={color} />
                    ),
                }}
            />
        </Tab.Navigator>
    );
}

const styles = StyleSheet.create({
    badge: {
        position: "absolute",
        top: -2,
        right: -3,
        width: 8,
        height: 8,
        borderRadius: 4,
    },
});
