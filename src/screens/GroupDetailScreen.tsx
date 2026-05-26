import { useState } from "react";
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Image,
    ScrollView,
    TextInput,
    FlatList,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Ionicons from "react-native-vector-icons/Ionicons";
import Feather from "react-native-vector-icons/Feather";
import { useNavigation, useRoute } from "@react-navigation/native";
import { useTheme } from "../theme/ThemeContext";
import { GROUPS, POSTS, AVATARS } from "../data/mockData";

export default function GroupDetail() {
    const { colors } = useTheme();
    const navigation = useNavigation<any>();
    const route = useRoute<any>();
    const id = route.params?.groupId;
    const group = GROUPS.find((g) => g.id === id) || GROUPS[0];
    const [tab, setTab] = useState<"posts" | "members" | "events">("posts");
    const [joined, setJoined] = useState(!!group.joined);

    const groupPosts = POSTS.slice(0, 3);

    const members = [
        {
            id: "u1", name: "Priya Sharma", role: "Admin", avatar: AVATARS.priya
        },
        {
            id: "u2", name: "Rohan Iyer", role: "Member", avatar: AVATARS.rohan
        },
        {
            id: "u3", name: "Ananya Verma", role: "Member", avatar: AVATARS.ananya
        },
        {
            id: "u4", name: "Vikram Singh", role: "Member", avatar: AVATARS.vikram
        },
        { id: "u5", name: "Neha Kapoor", role: "Member", avatar: AVATARS.neha },
    ];

    return (
        <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]} edges={["top"]} testID="group-detail-screen">
            < ScrollView contentContainerStyle={{ paddingBottom: 100 }} showsVerticalScrollIndicator={false}>
                {/* Cover */}
                <View style={styles.coverWrap}>
                    <Image source={{ uri: group.cover }} style={styles.cover} />
                    <View style={styles.coverOverlay} />
                    <View style={styles.coverTop}>
                        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.topBtn}>
                            <Ionicons name="chevron-back" size={24} color="#fff" />
                        </TouchableOpacity>
                        <View style={{ flexDirection: "row", gap: 8 }}>
                            <TouchableOpacity style={styles.topBtn}>
                                <Feather name="share-2" size={18} color="#fff" />
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.topBtn}>
                                <Feather name="more-vertical" size={20} color="#fff" />
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>

                {/* Info */}
                <View style={styles.info}>
                    <Text style={[styles.name, { color: colors.text }]}>{group.name}</Text>
                    <Text style={[styles.desc, { color: colors.textMuted }]}>{group.description}</Text>

                    <View style={styles.metaRow}>
                        <View style={[styles.metaPill, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                            <Ionicons name="people" size={13} color={colors.text} />
                            <Text style={[styles.metaText, { color: colors.text }]}>{group.members.toLocaleString()} members</Text>
                        </View>
                        <View style={[styles.metaPill, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                            <Ionicons name="location" size={13} color={colors.text} />
                            <Text style={[styles.metaText, { color: colors.text }]}>{group.location}</Text>
                        </View>
                    </View>

                    <View style={styles.actionRow}>
                        <TouchableOpacity
                            onPress={() => setJoined(!joined)}
                            style={[
                                styles.joinBtn,
                                joined
                                    ? { backgroundColor: colors.surface, borderColor: colors.border, borderWidth: 1 }
                                    : { backgroundColor: colors.primary },
                            ]}
                        >
                            <Ionicons name={joined ? "checkmark" : "add"} size={18} color={joined ? colors.text : "#fff"} />
                            <Text style={{ color: joined ? colors.text : "#fff", fontWeight: "700", fontSize: 14 }}>
                                {joined ? "Joined" : "Join Group"}
                            </Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={[styles.chatBtn, { backgroundColor: colors.surface, borderColor: colors.border }]}
                            onPress={() => navigation.navigate(`/chat/${group.id === "g1" ? "c2" : "c4"}`)}
                        >
                            <Ionicons name="chatbubbles-outline" size={20} color={colors.text} />
                        </TouchableOpacity>
                    </View >
                </View >

                {/* Tabs */}
                < View style={[styles.tabsRow, { borderColor: colors.border }]} >
                    <TabBtn label="Posts" active={tab === "posts"} onPress={() => setTab("posts")} colors={colors} />
                    < TabBtn label="Members" active={tab === "members"} onPress={() => setTab("members")} colors={colors} />
                    < TabBtn label="Events" active={tab === "events"} onPress={() => setTab("events")} colors={colors} />
                </View >

                {/* Content */}
                {
                    tab === "posts" && (
                        < View style={{ paddingHorizontal: 16, paddingTop: 12 }
                        }>
                            {/* Composer */}
                            < View style={[styles.composerCard, { backgroundColor: colors.surface, borderColor: colors.border }]} >
                                <Image source={{ uri: AVATARS.me }} style={styles.composerAvatar} />
                                <Text style={[styles.composerPlaceholder, { color: colors.textMuted }]}>Share with the group...</Text>
                                <TouchableOpacity>
                                    <Ionicons name="image-outline" size={20} color={colors.primary} />
                                </TouchableOpacity>
                            </View >
                            {
                                groupPosts.map((p) => (
                                    <View key={p.id} style={[styles.postCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                                        <View style={styles.postHeader}>
                                            <Image source={{ uri: p.user.avatar }} style={styles.postAvatar} />
                                            <View style={{ flex: 1 }}>
                                                <Text style={[styles.postUser, { color: colors.text }]}>{p.user.name}</Text>
                                                <Text style={[styles.postTime, { color: colors.textMuted }]}>{p.time} ago</Text>
                                            </View>
                                        </View>
                                        <Text style={[styles.postText, { color: colors.text }]} numberOfLines={3}>{p.text}</Text>
                                        {p.image && <Image source={{ uri: p.image }} style={styles.postImage} />}
                                        <View style={styles.postFooter}>
                                            <View style={styles.postAction}>
                                                <Ionicons name="heart-outline" size={18} color={colors.text} />
                                                <Text style={[styles.postActionText, { color: colors.text }]}>{p.likes}</Text>
                                            </View>
                                            <View style={styles.postAction}>
                                                <Ionicons name="chatbubble-outline" size={16} color={colors.text} />
                                                <Text style={[styles.postActionText, { color: colors.text }]}>{p.comments}</Text>
                                            </View>
                                        </View>
                                    </View>
                                ))
                            }
                        </View >
                    )
                }

                {
                    tab === "members" && (
                        < View style={{ paddingHorizontal: 20, paddingTop: 16 }
                        }>
                            {
                                members.map((m) => (
                                    <View key={m.id} style={styles.memberRow}>
                                        <Image source={{ uri: m.avatar }} style={styles.memberAvatar} />
                                        <View style={{ flex: 1, marginLeft: 12 }}>
                                            <Text style={[styles.memberName, { color: colors.text }]}>{m.name}</Text>
                                            <Text style={[styles.memberRole, { color: colors.textMuted }]}>{m.role}</Text>
                                        </View>
                                        <TouchableOpacity style={[styles.memberBtn, { borderColor: colors.border }]}>
                                            <Text style={[styles.memberBtnText, { color: colors.text }]}>Message</Text>
                                        </TouchableOpacity>
                                    </View>
                                ))
                            }
                        </View >
                    )}

                {
                    tab === "events" && (
                        < View style={{
                            padding: 40, alignItems: "center"
                        }}>
                            < Ionicons name="calendar-outline" size={48} color={colors.textMuted} />
                            < Text style={[styles.emptyTitle, { color: colors.text }]} > No events yet</Text >
                            <Text style={[styles.emptyText, { color: colors.textMuted }]}>Be the first to host one!</Text>
                        </View >
                    )
                }
            </ScrollView >
        </SafeAreaView >
    );
}

function TabBtn({ label, active, onPress, colors }: any) {
    return (
        <TouchableOpacity onPress={onPress} style={styles.tabBtn}>
            <Text style={{ color: active ? colors.text : colors.textMuted, fontWeight: active ? "800" : "600", fontSize: 14 }}>
                {label}
            </Text>
            {active && <View style={[styles.tabIndicator, { backgroundColor: colors.primary }]} />}
        </TouchableOpacity >
    );
}

const styles = StyleSheet.create({
    safe: { flex: 1 },
    coverWrap: {
        height: 200, position: "relative"
    },
    cover: {
        width: "100%", height: "100%"
    },
    coverOverlay: {
        ...StyleSheet.absoluteFill as any, backgroundColor: "rgba(0,0,0,0.35)"
    },
    coverTop: {
        position: "absolute", top: 12, left: 12, right: 12, flexDirection: "row", justifyContent: "space-between", alignItems: "center"
    },
    topBtn: {
        width: 40, height: 40, borderRadius: 20, backgroundColor: "rgba(0,0,0,0.4)", alignItems: "center", justifyContent: "center"
    },
    info: { paddingHorizontal: 20, paddingTop: 20 },
    name: {
        fontSize: 24, fontWeight: "800", letterSpacing: -0.5
    },
    desc: { marginTop: 6, fontSize: 14, lineHeight: 21 },
    metaRow: {
        flexDirection: "row", gap: 8, marginTop: 14
    },
    metaPill: {
        flexDirection: "row", alignItems: "center", gap: 5, paddingHorizontal: 12, paddingVertical: 7, borderRadius: 9999, borderWidth: 1
    },
    metaText: {
        fontSize: 12, fontWeight: "600"
    },
    actionRow: {
        flexDirection: "row", gap: 10, marginTop: 16
    },
    joinBtn: {
        flex: 1, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 6, paddingVertical: 13, borderRadius: 9999
    },
    chatBtn: {
        width: 50, height: 46, borderRadius: 9999, alignItems: "center", justifyContent: "center", borderWidth: 1
    },
    tabsRow: {
        flexDirection: "row", justifyContent: "space-around", marginTop: 22, paddingHorizontal: 20, borderBottomWidth: 1, paddingBottom: 0
    },
    tabBtn: {
        paddingVertical: 12, alignItems: "center", flex: 1
    },
    tabIndicator: { width: 40, height: 3, borderRadius: 2, marginTop: 6 },
    composerCard: {
        flexDirection: "row", alignItems: "center", gap: 10, padding: 12, borderRadius: 16, borderWidth: 1
    },
    composerAvatar: { width: 36, height: 36, borderRadius: 18 },
    composerPlaceholder: { flex: 1, fontSize: 13.5 },
    postCard: { padding: 14, borderRadius: 18, borderWidth: 1, marginTop: 12 },
    postHeader: {
        flexDirection: "row", alignItems: "center", gap: 10
    },
    postAvatar: { width: 36, height: 36, borderRadius: 18 },
    postUser: {
        fontSize: 13.5, fontWeight: "700"
    },
    postTime: { fontSize: 11, marginTop: 1 },
    postText: { fontSize: 14, lineHeight: 20, marginTop: 10 },
    postImage: {
        width: "100%", height: 160, borderRadius: 12, marginTop: 10
    },
    postFooter: {
        flexDirection: "row", gap: 18, marginTop: 12
    },
    postAction: {
        flexDirection: "row", alignItems: "center", gap: 5
    },
    postActionText: {
        fontSize: 12.5, fontWeight: "600"
    },
    memberRow: {
        flexDirection: "row", alignItems: "center", paddingVertical: 10
    },
    memberAvatar: { width: 48, height: 48, borderRadius: 24 },
    memberName: {
        fontSize: 14.5, fontWeight: "700"
    },
    memberRole: { fontSize: 11.5, marginTop: 1 },
    memberBtn: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 9999, borderWidth: 1 },
    memberBtnText: {
        fontSize: 12.5, fontWeight: "600"
    },
    emptyTitle: {
        fontSize: 16, fontWeight: "700", marginTop: 12
    },
    emptyText: { fontSize: 13, marginTop: 4 },
});
