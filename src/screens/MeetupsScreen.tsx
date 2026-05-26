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
import { useNavigation, useRoute } from "@react-navigation/native";
import { useTheme } from "../theme/ThemeContext";
import { MEETUPS, Meetup } from "../data/mockData";

const CATEGORIES = ["All", "Sports", "Study", "Gaming", "Fitness", "Food"] as const;

const CAT_ICON: Record<string, any> = {
    All: "apps",
    Sports: "football",
    Study: "book",
    Gaming: "game-controller",
    Fitness: "barbell",
    Food: "restaurant",
};

export default function Meetups() {
    const { colors } = useTheme();
    const navigation = useNavigation<any>();
    const [cat, setCat] = useState<(typeof CATEGORIES)[number]>("All");

    const filtered = cat === "All" ? MEETUPS : MEETUPS.filter((m) => m.category === cat);
    const featured = MEETUPS[0];

    return (
        <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]} edges={["top"]} testID="meetups-screen">
            < FlatList
                data={filtered}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => <MeetupCard meetup={item} colors={colors} />}
                contentContainerStyle={{ paddingBottom: 90 }}
                showsVerticalScrollIndicator={false}
                ListHeaderComponent={
                    <View>
                        {/* Header */}
                        <View style={styles.header}>
                            <View>
                                <Text style={[styles.kicker, { color: colors.textMuted }]}>What's happening</Text>
                                <Text style={[styles.title, { color: colors.text }]}>Local Meetups</Text>
                            </View>
                            <TouchableOpacity
                                style={[styles.searchBtn, { backgroundColor: colors.surface, borderColor: colors.border }]}
                            >
                                <Ionicons name="search" size={20} color={colors.text} />
                            </TouchableOpacity>
                        </View>

                        {/* Featured */}
                        <TouchableOpacity activeOpacity={0.92} style={styles.featuredWrap}>
                            <Image source={{ uri: featured.image }} style={styles.featuredImage} />
                            <View style={styles.featuredOverlay} />
                            <View style={styles.featuredContent}>
                                <View style={[styles.hotPill, { backgroundColor: colors.accent }]}>
                                    <Ionicons name="flame" size={11} color="#000" />
                                    <Text style={styles.hotPillText}>HOT NEAR YOU</Text>
                                </View>
                                <Text style={styles.featuredTitle}>{featured.title}</Text>
                                <View style={styles.featuredMeta}>
                                    <View style={styles.featuredMetaItem}>
                                        <Ionicons name="time-outline" size={13} color="#fff" />
                                        <Text style={styles.featuredMetaText}>{featured.date} · {featured.time}</Text>
                                    </View>
                                    <View style={styles.featuredMetaItem}>
                                        <Ionicons name="location-outline" size={13} color="#fff" />
                                        <Text style={styles.featuredMetaText}>{featured.location}</Text>
                                    </View>
                                </View>
                            </View>
                        </TouchableOpacity>

                        {/* Categories */}
                        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.cats}>
                            {CATEGORIES.map((c) => {
                                const active = cat === c;
                                return (
                                    <TouchableOpacity
                                        key={c}
                                        onPress={() => setCat(c)}
                                        style={[
                                            styles.catChip,
                                            {
                                                backgroundColor: active ? colors.primary : colors.surface,
                                                borderColor: active ? colors.primary : colors.border,
                                            },
                                        ]}
                                    >
                                        <Ionicons name={CAT_ICON[c]} size={14} color={active ? "#fff" : colors.text} />
                                        <Text style={[styles.catText, { color: active ? "#fff" : colors.text }]}>{c}</Text>
                                    </TouchableOpacity>
                                );
                            })}
                        </ScrollView>

                        <Text style={[styles.sectionLabel, { color: colors.text }]}>
                            {filtered.length} happening nearby
                        </Text>
                    </ View>
                }
            />

            <TouchableOpacity
                style={[styles.fab, { backgroundColor: colors.primary }]}
                onPress={() => navigation.navigate("/create-meetup")}
                testID="fab-create-meetup"
            >
                <Ionicons name="add" size={26} color="#fff" />
                <Text style={styles.fabText}>Host</Text>
            </TouchableOpacity>
        </SafeAreaView >
    );
}

function MeetupCard({ meetup, colors }: { meetup: Meetup; colors: any }) {
    const [joined, setJoined] = useState(!!meetup.joined);
    const navigation = useNavigation<any>();
    const fillPct = (meetup.attendees / meetup.maxAttendees) * 100;

    return (
        <View style={[styles.mCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <Image source={{ uri: meetup.image }} style={styles.mImage} />
            <View style={[styles.catBadge, { backgroundColor: colors.background }]}>
                <Text style={[styles.catBadgeText, { color: colors.text }]}>{meetup.category}</Text>
            </View>

            <View style={styles.mBody}>
                <Text style={[styles.mTitle, { color: colors.text }]}>{meetup.title}</Text>
                <Text style={[styles.mDesc, { color: colors.textMuted }]} numberOfLines={2}>{meetup.description}</Text>

                <View style={styles.mMetaRow}>
                    <View style={[styles.mMetaPill, { backgroundColor: colors.background }]}>
                        <Ionicons name="time-outline" size={12} color={colors.text} />
                        <Text style={[styles.mMetaText, { color: colors.text }]}>{meetup.date} · {meetup.time}</Text>
                    </View>
                </View>
                <View style={[styles.mMetaPill, { backgroundColor: colors.background, alignSelf: "flex-start", marginTop: 6 }]}>
                    <Ionicons name="location-outline" size={12} color={colors.text} />
                    <Text style={[styles.mMetaText, { color: colors.text }]}>{meetup.location}</Text>
                </View>

                {/* Host + attendees */}
                <View style={styles.mFooter}>
                    <View style={styles.hostWrap}>
                        <Image source={{ uri: meetup.host.avatar }} style={styles.hostAvatar} />
                        <View>
                            <Text style={[styles.hostLabel, { color: colors.textMuted }]}>hosted by</Text>
                            <Text style={[styles.hostName, { color: colors.text }]}>{meetup.host.name}</Text>
                        </View>
                    </View>
                    <TouchableOpacity
                        onPress={() => setJoined(!joined)}
                        style={[
                            styles.joinBtn,
                            joined
                                ? { backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border }
                                : { backgroundColor: colors.primary },
                        ]}
                        testID={`join-${meetup.id}`}
                    >
                        {joined && <Ionicons name="checkmark" size={16} color={colors.text} />}
                        <Text style={{ color: joined ? colors.text : "#fff", fontWeight: "700", fontSize: 13 }}>
                            {joined ? "Joined" : "Join"}
                        </Text>
                    </TouchableOpacity>
                </View>

                {/* Attendance bar */}
                <View style={styles.barWrap}>
                    <View style={[styles.barTrack, { backgroundColor: colors.background }]}>
                        <View style={[styles.barFill, { width: `${fillPct}%`, backgroundColor: colors.primary }]} />
                    </View>
                    <Text style={[styles.barText, { color: colors.textMuted }]}>
                        {meetup.attendees}/{meetup.maxAttendees} going
                    </Text>
                </View>
            </View >
        </View >
    );
}

const styles = StyleSheet.create({
    safe: { flex: 1 },
    header: {
        flexDirection: "row", justifyContent: "space-between", alignItems: "flex-end", paddingHorizontal: 20, paddingTop: 8, paddingBottom: 16
    },
    kicker: {
        fontSize: 12, fontWeight: "600", letterSpacing: 0.4, textTransform: "uppercase"
    },
    title: {
        fontSize: 32, fontWeight: "800", letterSpacing: -1, marginTop: 2
    },
    searchBtn: {
        width: 44, height: 44, borderRadius: 22, alignItems: "center", justifyContent: "center", borderWidth: 1
    },
    featuredWrap: {
        marginHorizontal: 16, height: 200, borderRadius: 24, overflow: "hidden", position: "relative"
    },
    featuredImage: {
        width: "100%", height: "100%"
    },
    featuredOverlay: {
        ...StyleSheet.absoluteFill as any, backgroundColor: "rgba(0,0,0,0.45)"
    },
    featuredContent: {
        position: "absolute", bottom: 0, left: 0, right: 0, padding: 18
    },
    hotPill: {
        flexDirection: "row", alignItems: "center", gap: 4, paddingHorizontal: 10, paddingVertical: 4, borderRadius: 9999, alignSelf: "flex-start"
    },
    hotPillText: {
        fontSize: 10, fontWeight: "800", color: "#000", letterSpacing: 0.6
    },
    featuredTitle: {
        fontSize: 22, fontWeight: "800", color: "#fff", marginTop: 8, letterSpacing: -0.5
    },
    featuredMeta: { marginTop: 8, gap: 4 },
    featuredMetaItem: {
        flexDirection: "row", alignItems: "center", gap: 6
    },
    featuredMetaText: {
        color: "#fff", fontSize: 12, opacity: 0.95
    },
    cats: { paddingHorizontal: 16, paddingTop: 18, paddingBottom: 4, gap: 8 },
    catChip: {
        flexDirection: "row", alignItems: "center", gap: 6, paddingHorizontal: 14, paddingVertical: 9, borderRadius: 9999, borderWidth: 1, marginRight: 8
    },
    catText: {
        fontSize: 13, fontWeight: "700"
    },
    sectionLabel: {
        paddingHorizontal: 20, paddingTop: 18, paddingBottom: 8, fontSize: 13, fontWeight: "700"
    },
    mCard: {
        marginHorizontal: 16, marginBottom: 16, borderRadius: 24, borderWidth: 1, overflow: "hidden"
    },
    mImage: {
        width: "100%", height: 150
    },
    catBadge: {
        position: "absolute", top: 14, left: 14, paddingHorizontal: 10, paddingVertical: 4, borderRadius: 9999
    },
    catBadgeText: {
        fontSize: 11, fontWeight: "700"
    },
    mBody: { padding: 16 },
    mTitle: {
        fontSize: 18, fontWeight: "800", letterSpacing: -0.3
    },
    mDesc: { marginTop: 4, fontSize: 13, lineHeight: 19 },
    mMetaRow: {
        flexDirection: "row", gap: 6, marginTop: 10
    },
    mMetaPill: {
        flexDirection: "row", alignItems: "center", gap: 4, paddingHorizontal: 10, paddingVertical: 5, borderRadius: 9999
    },
    mMetaText: {
        fontSize: 11.5, fontWeight: "600"
    },
    mFooter: {
        flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: 14
    },
    hostWrap: {
        flexDirection: "row", alignItems: "center", gap: 8
    },
    hostAvatar: { width: 32, height: 32, borderRadius: 16 },
    hostLabel: { fontSize: 10 },
    hostName: {
        fontSize: 13, fontWeight: "700"
    },
    joinBtn: {
        flexDirection: "row", alignItems: "center", gap: 4, paddingHorizontal: 18, paddingVertical: 9, borderRadius: 9999
    },
    barWrap: { marginTop: 12 },
    barTrack: {
        height: 6, borderRadius: 3, overflow: "hidden"
    },
    barFill: {
        height: "100%", borderRadius: 3
    },
    barText: {
        marginTop: 6, fontSize: 11, fontWeight: "600"
    },
    fab: {
        position: "absolute",
        right: 20,
        bottom: 24,
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: 18,
        paddingVertical: 14,
        borderRadius: 9999,
        gap: 4,
        shadowColor: "#FF3366",
        shadowOpacity: 0.4,
        shadowRadius: 16,
        shadowOffset: { width: 0, height: 8 },
        elevation: 10,
    },
    fabText: {
        color: "#fff", fontWeight: "800", fontSize: 14
    },
});
