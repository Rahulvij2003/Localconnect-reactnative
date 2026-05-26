import { useEffect, useRef } from "react";
import { View, Text, StyleSheet, Animated, Easing } from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";
import Ionicons from "react-native-vector-icons/Ionicons";
import { useTheme } from "../theme/ThemeContext";

export default function Splash() {
    const navigation = useNavigation<any>();
    const { colors } = useTheme();
    const scale = useRef(new Animated.Value(0.6)).current;
    const opacity = useRef(new Animated.Value(0)).current;
    const dotsOpacity = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        Animated.parallel([
            Animated.timing(opacity, { toValue: 1, duration: 600, useNativeDriver: true }),
            Animated.spring(scale, { toValue: 1, friction: 5, tension: 60, useNativeDriver: true }),
        ]).start();

        Animated.timing(dotsOpacity, {
            toValue: 1,
            duration: 800,
            delay: 400,
            easing: Easing.ease,
            useNativeDriver: true,
        }).start();

        const t = setTimeout(() => navigation.replace("/login"), 1800);
        return () => clearTimeout(t);
    }, []);

    return (
        <View style={[styles.container, { backgroundColor: colors.background }]} testID="splash-screen">
            < Animated.View style={[styles.brandWrap, { opacity, transform: [{ scale }] }]} >
                <View style={[styles.logoCircle, { backgroundColor: colors.primary }]}>
                    <Ionicons name="location" size={56} color="#fff" />
                </View>
                <Text style={[styles.brand, { color: colors.text }]}>NearBy</Text>
                <Text style={[styles.tagline, { color: colors.textMuted }]}>your block, your people</Text>
            </Animated.View >

            <Animated.View style={[styles.dots, { opacity: dotsOpacity }]}>
                <View style={[styles.dot, { backgroundColor: colors.primary }]} />
                <View style={[styles.dot, { backgroundColor: colors.secondary }]} />
                <View style={[styles.dot, { backgroundColor: colors.accent }]} />
            </Animated.View>
        </View >
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1, alignItems: "center", justifyContent: "center", padding: 24
    },
    brandWrap: {
        alignItems: "center"
    },
    logoCircle: {
        width: 112,
        height: 112,
        borderRadius: 56,
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 24,
        shadowColor: "#FF3366",
        shadowOpacity: 0.45,
        shadowRadius: 24,
        shadowOffset: { width: 0, height: 12 },
        elevation: 12,
    },
    brand: {
        fontSize: 44, fontWeight: "800", letterSpacing: -1.2
    },
    tagline: { marginTop: 6, fontSize: 15, letterSpacing: 0.2 },
    dots: {
        position: "absolute", bottom: 80, flexDirection: "row", gap: 8
    },
    dot: { width: 10, height: 10, borderRadius: 5, marginHorizontal: 4 },
});
