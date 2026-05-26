import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { StatusBar } from "react-native";

import { ThemeProvider, useTheme } from "../theme/ThemeContext";

// Import Navigation Types
import { RootStackParamList } from "./NavigationTypes";

// Import Navigators and Screens
import BottomTabs from "./BottomTabs";
import LoginScreen from "../screens/LoginScreen";
import SplashScreenComponent from "../screens/SplashScreen";
import CreateMeetupScreen from "../screens/CreateMeetupScreen";
import CreatePostScreen from "../screens/CreatePostScreen";
import GroupDetailScreen from "../screens/GroupDetailScreen";
import SingleChatScreen from "../screens/SingleChatScreen";
import NotificationsScreen from "../screens/NotificationsScreen";

const Stack = createNativeStackNavigator<RootStackParamList>();

function RootStack() {
    const { mode, colors } = useTheme();
    return (
        <>
            <StatusBar barStyle={mode === "dark" ? "light-content" : "dark-content"} backgroundColor={colors.background} />
            <Stack.Navigator
                screenOptions={{
                    headerShown: false,
                    contentStyle: { backgroundColor: colors.background },
                    animation: "fade",
                }}
            >
                <Stack.Screen name="Tabs" component={BottomTabs} />
                <Stack.Screen name="Login" component={LoginScreen} />
                <Stack.Screen name="Splash" component={SplashScreenComponent} />
                <Stack.Screen name="CreateMeetup" component={CreateMeetupScreen} />
                <Stack.Screen name="CreatePost" component={CreatePostScreen} />
                <Stack.Screen name="GroupDetail" component={GroupDetailScreen} />
                <Stack.Screen name="SingleChat" component={SingleChatScreen} />
                <Stack.Screen name="Notifications" component={NotificationsScreen} />
            </Stack.Navigator>
        </>
    );
}

export default function AppNavigator() {
    return (
        <ThemeProvider>
            <NavigationContainer>
                <RootStack />
            </NavigationContainer>
        </ThemeProvider>
    );
}

