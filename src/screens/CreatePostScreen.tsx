import { useState } from "react";
import {
    View,
    Text,
    StyleSheet,
    TextInput,
    TouchableOpacity,
    Image,
    ScrollView,
    KeyboardAvoidingView,
    Platform,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Ionicons from "react-native-vector-icons/Ionicons";
import Feather from "react-native-vector-icons/Feather";
import { useNavigation, useRoute } from "@react-navigation/native";
import { useTheme } from "../theme/ThemeContext";
import { ME, POST_IMAGES, PostType } from "../data/mockData";

const TYPES: { key: PostType; label: string; color: string; icon: any }[] = [
    {
        key: "discussion", label: "Discussion", color: "#A78BFA", icon: "chatbubbles-outline"
    },
    {
        key: "meetup", label: "Meetup", color: "#FF3366", icon: "calendar-outline"
    },
    {
        key: "recommendation", label: "Recommendation", color: "#10B981", icon: "star-outline"
    },
    { key: "help", label: "Help", color: "#F59E0B", icon: "help-buoy-outline" },
];

export default function CreatePost() {
    const { colors } = useTheme();
    const navigation = useNavigation<any>();
    const [text, setText] = useState("");
    const [type, setType] = useState<PostType>("discussion");
    const [image, setImage] = useState<string | null>(null);

    return (
        <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]} testID="create-post-screen">
            < KeyboardAvoidingView
                behavior={
                    Platform.OS === "ios" ? "padding" : "height"}
                style={{ flex: 1 }
                }
            >
                <View style={[styles.header, { borderColor: colors.border }]}>
                    <TouchableOpacity onPress={() => navigation.goBack()} style={[styles.iconBtn, { backgroundColor: colors.surface }]}>
                        <Ionicons name="close" size={22} color={colors.text} />
                    </TouchableOpacity>
                    <Text style={[styles.title, { color: colors.text }]}>New post</Text>
                    <TouchableOpacity
                        style={[styles.postBtn, { backgroundColor: text ? colors.primary : colors.border }]}
                        disabled={!text}
                        onPress={() => navigation.goBack()}
                    >
                        <Text style={[styles.postBtnText, { color: text ? "#fff" : colors.textMuted }]}>Post</Text>
                    </TouchableOpacity>
                </View >

                <ScrollView contentContainerStyle={{ padding: 20 }} keyboardShouldPersistTaps="handled">
                    {/* User */}
                    <View style={styles.userRow}>
                        <Image source={{ uri: ME.avatar }} style={styles.avatar} />
                        <View style={{ flex: 1 }}>
                            <Text style={[styles.userName, { color: colors.text }]}>{ME.name}</Text>
                            <View style={[styles.audiencePill, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                                <Ionicons name="location" size={11} color={colors.primary} />
                                <Text style={[styles.audienceText, { color: colors.text }]}>Nearby · 2 km</Text>
                                <Ionicons name="chevron-down" size={11} color={colors.text} />
                            </View>
                        </View>
                    </View>

                    {/* Composer */}
                    <TextInput
                        placeholder="What's happening in your area?"
                        placeholderTextColor={colors.textMuted}
                        multiline
                        value={text}
                        onChangeText={setText}
                        style={[styles.composer, { color: colors.text }]}
                        testID="post-textarea"
                    />

                    {/* Image preview */}
                    {
                        image && (
                            <View style={styles.imagePreviewWrap}>
                                <Image source={{ uri: image }} style={styles.imagePreview} />
                                <TouchableOpacity
                                    style={styles.removeImg}
                                    onPress={() => setImage(null)}
                                >
                                    <Ionicons name="close" size={18} color="#fff" />
                                </TouchableOpacity>
                            </View>
                        )
                    }

                    {/* Type chooser */}
                    <Text style={[styles.label, { color: colors.text }]}>Post type</Text>
                    <View style={styles.typeRow}>
                        {TYPES.map((t) => {
                            const active = type === t.key;
                            return (
                                <TouchableOpacity
                                    key={t.key}
                                    onPress={() => setType(t.key)}
                                    style={[
                                        styles.typeChip,
                                        {
                                            backgroundColor: active ? t.color : colors.surface,
                                            borderColor: active ? t.color : colors.border,
                                        },
                                    ]}
                                >
                                    <Ionicons name={t.icon} size={14} color={active ? "#fff" : t.color} />
                                    <Text style={{ color: active ? "#fff" : colors.text, fontWeight: "700", fontSize: 13 }}>
                                        {t.label}
                                    </Text>
                                </TouchableOpacity>
                            );
                        })}
                    </View >
                </ScrollView >

                {/* Bottom bar */}
                < View style={[styles.bottomBar, { backgroundColor: colors.surface, borderColor: colors.border }]} >
                    <TouchableOpacity
                        style={styles.bottomBtn}
                        onPress={() => setImage(POST_IMAGES.cafe)}
                    >
                        <Ionicons name="image-outline" size={22} color={colors.primary} />
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.bottomBtn}>
                        <Ionicons name="camera-outline" size={22} color={colors.secondary} />
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.bottomBtn}>
                        <Ionicons name="location-outline" size={22} color={colors.success} />
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.bottomBtn}>
                        <Feather name="hash" size={20} color={colors.warning} />
                    </TouchableOpacity>
                    <View style={{ flex: 1 }} />
                    <Text style={[styles.counter, { color: colors.textMuted }]}>{text.length}/500</Text>
                </View >
            </KeyboardAvoidingView >
        </SafeAreaView >
    );
}

const styles = StyleSheet.create({
    safe: { flex: 1 },
    header: {
        flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 16, paddingVertical: 12, borderBottomWidth: 1
    },
    iconBtn: {
        width: 40, height: 40, borderRadius: 20, alignItems: "center", justifyContent: "center"
    },
    title: {
        fontSize: 17, fontWeight: "700"
    },
    postBtn: { paddingHorizontal: 20, paddingVertical: 10, borderRadius: 9999 },
    postBtnText: {
        fontSize: 14, fontWeight: "800"
    },
    userRow: {
        flexDirection: "row", alignItems: "center", gap: 12
    },
    avatar: { width: 48, height: 48, borderRadius: 24 },
    userName: {
        fontSize: 15, fontWeight: "700"
    },
    audiencePill: {
        flexDirection: "row", alignItems: "center", gap: 5, paddingHorizontal: 10, paddingVertical: 4, borderRadius: 9999, borderWidth: 1, alignSelf: "flex-start", marginTop: 4
    },
    audienceText: {
        fontSize: 11.5, fontWeight: "600"
    },
    composer: {
        marginTop: 20, fontSize: 18, lineHeight: 26, minHeight: 140, textAlignVertical: "top"
    },
    imagePreviewWrap: {
        marginTop: 12, borderRadius: 16, overflow: "hidden", position: "relative"
    },
    imagePreview: {
        width: "100%", height: 220
    },
    removeImg: {
        position: "absolute", top: 10, right: 10, width: 32, height: 32, borderRadius: 16, backgroundColor: "rgba(0,0,0,0.6)", alignItems: "center", justifyContent: "center"
    },
    label: {
        marginTop: 22, fontSize: 13, fontWeight: "700", letterSpacing: 0.4, textTransform: "uppercase"
    },
    typeRow: {
        flexDirection: "row", flexWrap: "wrap", gap: 8, marginTop: 12
    },
    typeChip: {
        flexDirection: "row", alignItems: "center", gap: 6, paddingHorizontal: 14, paddingVertical: 10, borderRadius: 9999, borderWidth: 1
    },
    bottomBar: {
        flexDirection: "row", alignItems: "center", paddingHorizontal: 16, paddingVertical: 12, borderTopWidth: 1, gap: 6
    },
    bottomBtn: {
        width: 42, height: 42, borderRadius: 21, alignItems: "center", justifyContent: "center"
    },
    counter: {
        fontSize: 12, fontWeight: "600"
    },
});
