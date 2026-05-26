import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Image,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Ionicons from "react-native-vector-icons/Ionicons";
import Feather from "react-native-vector-icons/Feather";
import { useNavigation, useRoute } from "@react-navigation/native";
import { useTheme } from "../theme/ThemeContext";
import { ME, POSTS, MEETUPS } from "../data/mockData";

export default function Profile() {
    const { colors, mode, toggle } = useTheme();
    const navigation = useNavigation<any>();

    const myPosts = POSTS.slice(0, 4);
    const myMeetups = MEETUPS.slice(0, 3);

    return (
        <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]} edges={["top"]} testID="profile-screen">
            < ScrollView contentContainerStyle={{ paddingBottom: 90 }} showsVerticalScrollIndicator={false}>
                {/* Cover + avatar */}
                <View style={styles.coverWrap}>
                    <Image source={{ uri: ME.cover }} style={styles.cover} />
                    <View style={styles.coverOverlay} />
                    <View style={styles.topActions}>
                        <TouchableOpacity
                            onPress={toggle}
                            style={[styles.topBtn, { backgroundColor: "rgba(0,0,0,0.4)" }]}
                            testID="profile-theme-toggle"
                        >
                            <Ionicons name={mode === "dark" ? "sunny" : "moon"} size={18} color="#fff" />
                        </TouchableOpacity>
                        <TouchableOpacity
                            onPress={() => navigation.navigate("/settings" as any)}
                            style={[styles.topBtn, { backgroundColor: "rgba(0,0,0,0.4)" }]}
                        >
                            <Feather name="settings" size={18} color="#fff" />
                        </TouchableOpacity>
                    </View>
                </View >

                <View style={styles.headerInfo}>
                    <Image source={{ uri: ME.avatar }} style={[styles.avatar, { borderColor: colors.background }]} />

                    <View style={{ marginTop: 12 }}>
                        <Text style={[styles.name, { color: colors.text }]}>{ME.name}</Text>
                        <Text style={[styles.handle, { color: colors.textMuted }]}>{ME.handle}</Text>
                        <Text style={[styles.bio, { color: colors.text }]}>{ME.bio}</Text>
                        <View style={styles.locRow}>
                            <Ionicons name="location" size={13} color={colors.primary} />
                            <Text style={[styles.locText, { color: colors.textMuted }]}>{ME.location}</Text>
                        </View>
                    </View>

                    {/* Stats */}
                    <View style={[styles.statsCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                        <Stat value={ME.stats.posts} label="Posts" colors={colors} />
                        <View style={[styles.statDivider, { backgroundColor: colors.border }]} />
                        <Stat value={ME.stats.meetups} label="Meetups" colors={colors} />
                        <View style={[styles.statDivider, { backgroundColor: colors.border }]} />
                        <Stat value={ME.stats.friends} label="Friends" colors={colors} />
                    </View>

                    {/* Actions */}
                    <View style={styles.actionRow}>
                        <TouchableOpacity style={[styles.editBtn, { backgroundColor: colors.text }]}>
                            <Ionicons name="create-outline" size={16} color={colors.background} />
                            <Text style={[styles.editText, { color: colors.background }]}>Edit profile</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={[styles.shareBtn, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                            <Feather name="share-2" size={16} color={colors.text} />
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Tabs */}
                <View style={styles.tabsRow}>
                    <View style={styles.tabActive}>
                        <Ionicons name="grid" size={18} color={colors.text} />
                        <Text style={[styles.tabActiveText, { color: colors.text }]}>Posts</Text>
                        <View style={[styles.tabIndicator, { backgroundColor: colors.primary }]} />
                    </View>
                    <View style={styles.tabInactive}>
                        <Ionicons name="calendar-outline" size={18} color={colors.textMuted} />
                        <Text style={[styles.tabInactiveText, { color: colors.textMuted }]}>Meetups</Text>
                    </View>
                    <View style={styles.tabInactive}>
                        <Ionicons name="bookmark-outline" size={18} color={colors.textMuted} />
                        <Text style={[styles.tabInactiveText, { color: colors.textMuted }]}>Saved</Text>
                    </View>
                </View>

                {/* Posts grid */}
                <View style={styles.grid}>
                    {myPosts.map((p, i) => (
                        <View key={p.id} style={[styles.gridItem, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                            {p.image ? (
                                <Image source={{ uri: p.image }} style={styles.gridImage} />
                            ) : (
                                <View style={[styles.gridText, { backgroundColor: colors.background }]}>
                                    <Text style={[styles.gridTextContent, { color: colors.text }]} numberOfLines={5}>
                                        {p.text}
                                    </Text>
                                </View>
                            )}
                            <View style={styles.gridStats}>
                                <Ionicons name="heart" size={12} color="#fff" />
                                <Text style={styles.gridStatText}>{p.likes}</Text>
                            </View>
                        </View>
                    ))}
                </View>

                {/* Upcoming meetups */}
                <Text style={[styles.sectionTitle, { color: colors.text }]}>Upcoming meetups</Text>
                {
                    myMeetups.map((m) => (
                        <View
                            key={m.id}
                            style={[styles.upcomingCard, { backgroundColor: colors.surface, borderColor: colors.border }]}
                        >
                            <View style={[styles.upcomingDate, { backgroundColor: colors.primary }]}>
                                <Text style={styles.upcomingDateText}>{m.date.split(",")[0]}</Text>
                                <Text style={styles.upcomingDateText}>{m.date.split(", ")[1] || ""}</Text>
                            </View>
                            <View style={{ flex: 1 }}>
                                <Text style={[styles.upcomingTitle, { color: colors.text }]} numberOfLines={1}>{m.title}</Text>
                                <Text style={[styles.upcomingMeta, { color: colors.textMuted }]} numberOfLines={1}>
                                    {m.time} · {m.location}
                                </Text>
                            </View>
                            <Ionicons name="chevron-forward" size={20} color={colors.textMuted} />
                        </View>
                    ))
                }

                <TouchableOpacity
                    style={[styles.logoutBtn, { borderColor: colors.border }]}
                    onPress={() => navigation.replace("/login")}
                    testID="logout-btn"
                >
                    <Ionicons name="log-out-outline" size={18} color={colors.error} />
                    < Text style={[styles.logoutText, { color: colors.error }]} > Log out</Text >
                </TouchableOpacity >
            </ScrollView >
        </SafeAreaView >
    );
}

function Stat({ value, label, colors }: any) {
    return (
        <View style={styles.statItem}>
            <Text style={[styles.statValue, { color: colors.text }]}>{value}</Text>
            <Text style={[styles.statLabel, { color: colors.textMuted }]}>{label}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    safe: { flex: 1 },
    coverWrap: {
        height: 160, position: "relative"
    },
    cover: {
        width: "100%", height: "100%"
    },
    coverOverlay: {
        ...StyleSheet.absoluteFill as any, backgroundColor: "rgba(0,0,0,0.2)"
    },
    topActions: {
        position: "absolute", top: 16, right: 16, flexDirection: "row", gap: 8
    },
    topBtn: {
        width: 38, height: 38, borderRadius: 19, alignItems: "center", justifyContent: "center"
    },
    headerInfo: { paddingHorizontal: 20, marginTop: -50 },
    avatar: { width: 100, height: 100, borderRadius: 50, borderWidth: 4 },
    name: {
        fontSize: 24, fontWeight: "800", letterSpacing: -0.5
    },
    handle: { fontSize: 14, marginTop: 2 },
    bio: { marginTop: 8, fontSize: 14, lineHeight: 20 },
    locRow: {
        flexDirection: "row", alignItems: "center", gap: 4, marginTop: 8
    },
    locText: {
        fontSize: 13, fontWeight: "500"
    },
    statsCard: {
        flexDirection: "row", marginTop: 16, padding: 16, borderRadius: 20, borderWidth: 1
    },
    statItem: {
        flex: 1, alignItems: "center"
    },
    statValue: {
        fontSize: 22, fontWeight: "800"
    },
    statLabel: {
        fontSize: 11, marginTop: 2, fontWeight: "500", letterSpacing: 0.4, textTransform: "uppercase"
    },
    statDivider: { width: 1, marginVertical: 6 },
    actionRow: {
        flexDirection: "row", gap: 10, marginTop: 14
    },
    editBtn: {
        flex: 1, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 6, paddingVertical: 13, borderRadius: 9999
    },
    editText: {
        fontSize: 14, fontWeight: "700"
    },
    shareBtn: {
        width: 50, height: 46, borderRadius: 9999, alignItems: "center", justifyContent: "center", borderWidth: 1
    },
    tabsRow: {
        flexDirection: "row", justifyContent: "space-around", paddingHorizontal: 20, paddingTop: 22, paddingBottom: 12
    },
    tabActive: {
        alignItems: "center", gap: 6
    },
    tabActiveText: {
        fontSize: 13, fontWeight: "700"
    },
    tabIndicator: { width: 36, height: 3, borderRadius: 2, marginTop: 2 },
    tabInactive: {
        alignItems: "center", gap: 6
    },
    tabInactiveText: {
        fontSize: 13, fontWeight: "600"
    },
    grid: {
        flexDirection: "row", flexWrap: "wrap", paddingHorizontal: 16, gap: 8
    },
    gridItem: {
        width: "48.5%", aspectRatio: 1, borderRadius: 16, overflow: "hidden", borderWidth: 1
    },
    gridImage: {
        width: "100%", height: "100%"
    },
    gridText: {
        flex: 1, padding: 12, justifyContent: "center"
    },
    gridTextContent: {
        fontSize: 13, fontWeight: "500", lineHeight: 18
    },
    gridStats: {
        position: "absolute", bottom: 8, left: 8, flexDirection: "row", alignItems: "center", gap: 3, backgroundColor: "rgba(0,0,0,0.5)", paddingHorizontal: 7, paddingVertical: 3, borderRadius: 9999
    },
    gridStatText: {
        color: "#fff", fontSize: 10, fontWeight: "700"
    },
    sectionTitle: {
        paddingHorizontal: 20, paddingTop: 28, paddingBottom: 10, fontSize: 16, fontWeight: "800"
    },
    upcomingCard: {
        flexDirection: "row", alignItems: "center", gap: 12, marginHorizontal: 16, marginTop: 8, padding: 12, borderRadius: 16, borderWidth: 1
    },
    upcomingDate: {
        width: 50, paddingVertical: 8, borderRadius: 10, alignItems: "center"
    },
    upcomingDateText: {
        color: "#fff", fontSize: 11, fontWeight: "800"
    },
    upcomingTitle: {
        fontSize: 14.5, fontWeight: "700"
    },
    upcomingMeta: { fontSize: 11.5, marginTop: 2 },
    logoutBtn: {
        marginHorizontal: 16, marginTop: 24, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, paddingVertical: 14, borderRadius: 9999, borderWidth: 1
    },
    logoutText: {
        fontSize: 14, fontWeight: "700"
    },
});
