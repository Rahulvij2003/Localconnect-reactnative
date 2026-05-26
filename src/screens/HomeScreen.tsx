import { useState } from "react";
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Image,
    FlatList,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Ionicons from "react-native-vector-icons/Ionicons";
import Feather from "react-native-vector-icons/Feather";
import { useNavigation, useRoute } from "@react-navigation/native";
import { useTheme } from "../theme/ThemeContext";
import { POSTS, Post, PostType } from "../data/mockData";

const POST_TYPE_META: Record<PostType, { label: string; color: string; icon: any }> = {
    discussion: {
        label: "Discussion", color: "#A78BFA", icon: "chatbubbles-outline"
    },
    meetup: { label: "Meetup", color: "#FF3366", icon: "calendar-outline" },
    recommendation: { label: "Rec", color: "#10B981", icon: "star-outline" },
    help: { label: "Help", color: "#F59E0B", icon: "help-buoy-outline" },
};

export default function Home() {
    const { colors, mode, toggle } = useTheme();
    const navigation = useNavigation<any>();
    const [filter, setFilter] = useState<"all" | PostType>("all");

    const filtered = filter === "all" ? POSTS : POSTS.filter((p) => p.type === filter);

    return (
        <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]} edges={["top"]} testID="home-screen">
            {/* Header */}
            < View style={styles.header} >
                <View>
                    <View style={styles.locRow}>
                        <Ionicons name="location" size={14} color={colors.primary} />
                        <Text style={[styles.locText, { color: colors.textMuted }]}>Indiranagar, Bengaluru</Text>
                    </View>
                    <Text style={[styles.brand, { color: colors.text }]}>NearBy</Text>
                </View>
                <View style={styles.headerActions}>
                    <IconBtn icon={mode === "dark" ? "sunny" : "moon"} onPress={toggle} colors={colors} testID="header-theme-toggle" />
                    <IconBtn icon="notifications-outline" onPress={() => navigation.navigate("Notifications")} colors={colors} testID="header-notif" badge />
                </View>
            </View >

            {/* Filter pills */}
            < ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.pills}
            >
                <Pill label="All" active={filter === "all"} onPress={() => setFilter("all")} colors={colors} />
                < Pill label="Meetups" active={filter === "meetup"} onPress={() => setFilter("meetup")} colors={colors} />
                < Pill label="Recs" active={filter === "recommendation"} onPress={() => setFilter("recommendation")} colors={colors} />
                < Pill label="Help" active={filter === "help"} onPress={() => setFilter("help")} colors={colors} />
                < Pill label="Discuss" active={filter === "discussion"} onPress={() => setFilter("discussion")} colors={colors} />
            </ScrollView >

            <FlatList
                data={filtered}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => <PostCard post={item} colors={colors} />}
                contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 90 }}
                showsVerticalScrollIndicator={false}
            />

            {/* FAB */}
            < TouchableOpacity
                style={[styles.fab, { backgroundColor: colors.primary }]}
                onPress={() => navigation.navigate("/create-post")}
                testID="fab-create-post"
            >
                <Ionicons name="add" size={28} color="#fff" />
            </TouchableOpacity >
        </SafeAreaView >
    );
}

function IconBtn({ icon, onPress, colors, badge, testID }: any) {
    return (
        <TouchableOpacity
            onPress={onPress}
            style={[styles.iconBtn, { backgroundColor: colors.surface, borderColor: colors.border }]}
            testID={testID}
        >
            <Ionicons name={icon} size={20} color={colors.text} />
            {badge && <View style={[styles.iconBadge, { backgroundColor: colors.primary, borderColor: colors.surface }]} />}
        </TouchableOpacity>
    );
}

function Pill({ label, active, onPress, colors }: any) {
    return (
        <TouchableOpacity
            onPress={onPress}
            style={[
                styles.pill,
                {
                    backgroundColor: active ? colors.text : colors.surface,
                    borderColor: active ? colors.text : colors.border,
                },
            ]}
        >
            <Text style={[styles.pillText, { color: active ? colors.background : colors.text }]}>{label}</Text>
        </TouchableOpacity>
    );
}

function PostCard({ post, colors }: { post: Post; colors: any }) {
    const [liked, setLiked] = useState(!!post.liked);
    const meta = POST_TYPE_META[post.type];

    return (
        <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            {/* Header */}
            <View style={styles.cardHeader}>
                <Image source={{ uri: post.user.avatar }} style={styles.avatar} />
                <View style={{ flex: 1 }}>
                    <Text style={[styles.userName, { color: colors.text }]}>{post.user.name}</Text>
                    <View style={styles.metaRow}>
                        <Ionicons name="location-outline" size={11} color={colors.textMuted} />
                        <Text style={[styles.metaText, { color: colors.textMuted }]}>{post.user.location} · {post.time}</Text>
                    </View>
                </View>
                <View style={[styles.typePill, { backgroundColor: meta.color + "22" }]}>
                    <Ionicons name={meta.icon} size={11} color={meta.color} />
                    <Text style={[styles.typeText, { color: meta.color }]}>{meta.label}</Text>
                </View>
            </View>

            {/* Body */}
            <Text style={[styles.postText, { color: colors.text }]}>{post.text}</Text>
            {post.image && <Image source={{ uri: post.image }} style={styles.postImage} />}

            {/* Footer */}
            <View style={styles.cardFooter}>
                <TouchableOpacity style={styles.actionBtn} onPress={() => setLiked(!liked)}>
                    <Ionicons
                        name={liked ? "heart" : "heart-outline"}
                        size={22}
                        color={liked ? colors.primary : colors.text}
                    />
                    <Text style={[styles.actionText, { color: colors.text }]}>{post.likes + (liked && !post.liked ? 1 : 0)}</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.actionBtn}>
                    <Ionicons name="chatbubble-outline" size={20} color={colors.text} />
                    <Text style={[styles.actionText, { color: colors.text }]}>{post.comments}</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.actionBtn}>
                    <Feather name="send" size={18} color={colors.text} />
                </TouchableOpacity>
                <View style={{ flex: 1 }} />
                <TouchableOpacity style={styles.actionBtn}>
                    <Ionicons name="bookmark-outline" size={20} color={colors.text} />
                </TouchableOpacity>
            </View>
        </View >
    );
}

const styles = StyleSheet.create({
    safe: { flex: 1 },
    header: {
        flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingHorizontal: 20, paddingTop: 8, paddingBottom: 12
    },
    locRow: {
        flexDirection: "row", alignItems: "center", gap: 4
    },
    locText: {
        fontSize: 12, fontWeight: "500"
    },
    brand: {
        fontSize: 28, fontWeight: "800", letterSpacing: -0.8, marginTop: 2
    },
    headerActions: {
        flexDirection: "row", gap: 8
    },
    iconBtn: {
        width: 42, height: 42, borderRadius: 21, alignItems: "center", justifyContent: "center", borderWidth: 1
    },
    iconBadge: {
        position: "absolute", top: 8, right: 8, width: 9, height: 9, borderRadius: 5, borderWidth: 2
    },
    pills: { paddingHorizontal: 20, gap: 8, paddingVertical: 8 },
    pill: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 9999, borderWidth: 1, marginRight: 8 },
    pillText: {
        fontSize: 13, fontWeight: "700"
    },
    card: { borderRadius: 24, padding: 16, marginTop: 12, borderWidth: 1 },
    cardHeader: {
        flexDirection: "row", alignItems: "center", gap: 12
    },
    avatar: { width: 44, height: 44, borderRadius: 22 },
    userName: {
        fontSize: 14, fontWeight: "700"
    },
    metaRow: {
        flexDirection: "row", alignItems: "center", gap: 3, marginTop: 2
    },
    metaText: { fontSize: 11 },
    typePill: {
        flexDirection: "row", alignItems: "center", gap: 4, paddingHorizontal: 10, paddingVertical: 5, borderRadius: 9999
    },
    typeText: {
        fontSize: 11, fontWeight: "700"
    },
    postText: { marginTop: 12, fontSize: 14.5, lineHeight: 21 },
    postImage: {
        width: "100%", height: 220, borderRadius: 16, marginTop: 12
    },
    cardFooter: {
        flexDirection: "row", alignItems: "center", gap: 18, marginTop: 14
    },
    actionBtn: {
        flexDirection: "row", alignItems: "center", gap: 6
    },
    actionText: {
        fontSize: 13, fontWeight: "600"
    },
    fab: {
        position: "absolute",
        right: 20,
        bottom: 24,
        width: 56,
        height: 56,
        borderRadius: 28,
        alignItems: "center",
        justifyContent: "center",
        shadowColor: "#FF3366",
        shadowOpacity: 0.4,
        shadowRadius: 16,
        shadowOffset: { width: 0, height: 8 },
        elevation: 10,
    },
});
