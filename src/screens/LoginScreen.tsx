import { useState } from "react";
import {
    View,
    Text,
    StyleSheet,
    TextInput,
    TouchableOpacity,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    Image,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation, useRoute } from "@react-navigation/native";
import Ionicons from "react-native-vector-icons/Ionicons";
import { useTheme } from "../theme/ThemeContext";

export default function Login() {
    const navigation = useNavigation<any>();
    const { colors, mode, toggle } = useTheme();
    const [isLogin, setIsLogin] = useState(true);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [name, setName] = useState("");

    return (
        <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]} testID="login-screen">
            < KeyboardAvoidingView
                behavior={
                    Platform.OS === "ios" ? "padding" : "height"}
                style={{ flex: 1 }
                }
            >
                <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
                    {/* Top bar */}
                    <View style={styles.topBar}>
                        <View style={[styles.brandPill, { backgroundColor: colors.primary }]}>
                            <Ionicons name="location" size={16} color="#fff" />
                            <Text style={styles.brandPillText}>NearBy</Text>
                        </View>
                        <TouchableOpacity
                            onPress={toggle}
                            style={[styles.themeBtn, { backgroundColor: colors.surface, borderColor: colors.border }]}
                            testID="theme-toggle-btn"
                        >
                            <Ionicons name={mode === "dark" ? "sunny" : "moon"} size={18} color={colors.text} />
                        </TouchableOpacity>
                    </View >

                    {/* Hero */}
                    < View style={styles.hero} >
                        <Text style={[styles.welcome, { color: colors.textMuted }]}>Welcome to</Text>
                        <Text style={[styles.title, { color: colors.text }]}>your block,</Text>
                        <Text style={[styles.title, { color: colors.primary }]}>your people.</Text>
                        <Text style={[styles.subtitle, { color: colors.textMuted }]}>
                            Meet neighbours. Plan meetups. Build community — all within walking distance.
                        </Text>
                    </View >

                    {/* Tab toggle */}
                    < View style={[styles.toggleWrap, { backgroundColor: colors.surface, borderColor: colors.border }]} >
                        <TouchableOpacity
                            testID="login-tab"
                            onPress={() => setIsLogin(true)}
                            style={
                                [
                                    styles.toggleBtn,
                                    isLogin && { backgroundColor: colors.text },
                                ]}
                        >
                            <Text style={[styles.toggleText, { color: isLogin ? colors.background : colors.textMuted }]}>
                                Log in
                            </Text>
                        </TouchableOpacity >
                        <TouchableOpacity
                            testID="signup-tab"
                            onPress={() => setIsLogin(false)}
                            style={
                                [
                                    styles.toggleBtn,
                                    !isLogin && { backgroundColor: colors.text },
                                ]}
                        >
                            <Text style={[styles.toggleText, { color: !isLogin ? colors.background : colors.textMuted }]}>
                                Sign up
                            </Text>
                        </TouchableOpacity >
                    </View >

                    {/* Form */}
                    < View style={styles.form} >
                        {!isLogin && (
                            <Input
                                placeholder="Full name"
                                icon="person-outline"
                                value={name}
                                onChangeText={setName}
                                colors={colors}
                                testID="name-input"
                            />
                        )}
                        <Input
                            placeholder="Email or phone"
                            icon="mail-outline"
                            value={email}
                            onChangeText={setEmail}
                            colors={colors}
                            testID="email-input"
                        />
                        <Input
                            placeholder="Password"
                            icon="lock-closed-outline"
                            value={password}
                            onChangeText={setPassword}
                            secureTextEntry
                            colors={colors}
                            testID="password-input"
                        />

                        {isLogin && (
                            <TouchableOpacity style={{ alignSelf: "flex-end", marginTop: 4 }}>
                                <Text style={[styles.forgotText, { color: colors.primary }]}>Forgot password?</Text>
                            </TouchableOpacity>
                        )}

                        <TouchableOpacity
                            testID="primary-cta-btn"
                            style={[styles.primaryBtn, { backgroundColor: colors.primary }]}
                            onPress={() => navigation.replace("/(tabs)/home")}
                            activeOpacity={0.9}
                        >
                            <Text style={styles.primaryBtnText}>
                                {isLogin ? "Log in" : "Create account"}
                            </Text>
                            <Ionicons name="arrow-forward" size={20} color="#fff" />
                        </TouchableOpacity>

                        <View style={styles.dividerRow}>
                            <View style={[styles.line, { backgroundColor: colors.border }]} />
                            <Text style={[styles.orText, { color: colors.textMuted }]}>or continue with</Text>
                            <View style={[styles.line, { backgroundColor: colors.border }]} />
                        </View>

                        <View style={styles.socialRow}>
                            <SocialBtn icon="logo-google" label="Google" colors={colors} />
                            <SocialBtn icon="logo-apple" label="Apple" colors={colors} />
                        </View>
                    </View >

                    <Text style={[styles.terms, { color: colors.textMuted }]}>
                        By continuing you agree to our Terms and Privacy.
                    </Text>
                </ScrollView >
            </KeyboardAvoidingView >
        </SafeAreaView >
    );
}

function Input({ placeholder, icon, colors, testID, ...props }: any) {
    return (
        <View style={[styles.inputWrap, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <Ionicons name={icon} size={18} color={colors.textMuted} />
            <TextInput
                placeholder={placeholder}
                placeholderTextColor={colors.textMuted}
                style={[styles.input, { color: colors.text }]}
                testID={testID}
                {...props}
            />
        </View>
    );
}

function SocialBtn({ icon, label, colors }: any) {
    return (
        <TouchableOpacity
            style={[styles.socialBtn, { backgroundColor: colors.surface, borderColor: colors.border }]}
        >
            <Ionicons name={icon} size={20} color={colors.text} />
            <Text style={[styles.socialText, { color: colors.text }]}>{label}</Text>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    safe: { flex: 1 },
    scroll: { padding: 24, paddingBottom: 40 },
    topBar: {
        flexDirection: "row", justifyContent: "space-between", alignItems: "center"
    },
    brandPill: {
        flexDirection: "row", alignItems: "center", gap: 6, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 9999
    },
    brandPillText: {
        color: "#fff", fontWeight: "700", fontSize: 13
    },
    themeBtn: {
        width: 40, height: 40, borderRadius: 20, alignItems: "center", justifyContent: "center", borderWidth: 1
    },
    hero: { marginTop: 36, marginBottom: 32 },
    welcome: {
        fontSize: 15, fontWeight: "500"
    },
    title: {
        fontSize: 40, fontWeight: "800", letterSpacing: -1.5, lineHeight: 46
    },
    subtitle: { marginTop: 14, fontSize: 15, lineHeight: 22, maxWidth: 320 },
    toggleWrap: {
        flexDirection: "row", padding: 4, borderRadius: 9999, borderWidth: 1, marginBottom: 20
    },
    toggleBtn: {
        flex: 1, paddingVertical: 12, borderRadius: 9999, alignItems: "center"
    },
    toggleText: {
        fontSize: 14, fontWeight: "700"
    },
    form: { gap: 12 },
    inputWrap: {
        flexDirection: "row", alignItems: "center", gap: 10, paddingHorizontal: 16, paddingVertical: 14, borderRadius: 16, borderWidth: 1
    },
    input: { flex: 1, fontSize: 15 },
    forgotText: {
        fontSize: 13, fontWeight: "600"
    },
    primaryBtn: {
        flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, paddingVertical: 16, borderRadius: 9999, marginTop: 8
    },
    primaryBtnText: {
        color: "#fff", fontSize: 16, fontWeight: "700"
    },
    dividerRow: {
        flexDirection: "row", alignItems: "center", gap: 12, marginVertical: 16
    },
    line: { flex: 1, height: 1 },
    orText: { fontSize: 12, letterSpacing: 0.5 },
    socialRow: {
        flexDirection: "row", gap: 12
    },
    socialBtn: {
        flex: 1, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, paddingVertical: 14, borderRadius: 9999, borderWidth: 1
    },
    socialText: {
        fontSize: 14, fontWeight: "600"
    },
    terms: {
        marginTop: 24, textAlign: "center", fontSize: 12
    },
});
