import { useState } from "react";
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Image,
    FlatList,
    TextInput,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Ionicons from "react-native-vector-icons/Ionicons";
import { useNavigation, useRoute } from "@react-navigation/native";
import { useTheme } from "../theme/ThemeContext";
import { GROUPS, Group } from "../data/mockData";

export default function Groups() {
    const { colors } = useTheme();
    const navigation = useNavigation<any>();
    const [query, setQuery] = useState("");
    const [tab, setTab] = useState<"all" | "joined">("all");

    const list = GROUPS.filter((g) => {
        if (tab === "joined" && !g.joined) return false;
        if (query && !g.name.toLowerCase().includes(query.toLowerCase())) return false;
        return true;
    });

    const myGroups = GROUPS.filter((g) => g.joined);

    return (
        <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]} edges={["top"]} testID="groups-screen">
            < FlatList
                data={list}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => <GroupCard group={item} colors={colors} navigation={navigation} />}
                contentContainerStyle={{ paddingBottom: 90 }}
                showsVerticalScrollIndicator={false}
                ListHeaderComponent={
                    <View>
                        <View style={styles.header}>
                            <View>
                                <Text style={[styles.kicker, { color: colors.textMuted }]}>Community</Text>
                                <Text style={[styles.title, { color: colors.text }]}>Your Groups</Text>
                            </View>
                            <TouchableOpacity style={[styles.createBtn, { backgroundColor: colors.text }]}>
                                <Ionicons name="add" size={18} color={colors.background} />
                                <Text style={[styles.createBtnText, { color: colors.background }]}>New</Text>
                            </TouchableOpacity>
                        </View>

                        {/* Search */}
                        <View style={[styles.searchWrap, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                            <Ionicons name="search" size={18} color={colors.textMuted} />
                            <TextInput
                                value={query}
                                onChangeText={setQuery}
                                placeholder="Search groups near you"
                                placeholderTextColor={colors.textMuted}
                                style={[styles.searchInput, { color: colors.text }]}
                            />
                        </View>

                        {/* My groups carousel */}
                        {myGroups.length > 0 && (
                            <View style={{ marginTop: 8 }}>
                                <Text style={[styles.sectionLabel, { color: colors.text }]}>Your communities</Text>
                                <ScrollView
                                    horizontal
                                    showsHorizontalScrollIndicator={false}
                                    contentContainerStyle={styles.myRow}
                                >
                                    {myGroups.map((g) => (
                                        <TouchableOpacity
                                            key={g.id}
                                            style={styles.myItem}
                                            onPress={() => navigation.navigate(`GroupDetail`, { groupId: g.id })}
                                        >
                                            <Image source={{ uri: g.cover }} style={styles.myAvatar} />
                                            <Text style={[styles.myName, { color: colors.text }]} numberOfLines={1}>{g.name}</Text>
                                        </TouchableOpacity>
                                    ))}
                                </ScrollView>
                            </View>
                        )}

                        {/* Tabs */}
                        <View style={styles.tabRow}>
                            <TabBtn label="Discover" active={tab === "all"} onPress={() => setTab("all")} colors={colors} />
                            <TabBtn label="Joined" active={tab === "joined"} onPress={() => setTab("joined")} colors={colors} />
                        </View>
                    </View>
                }
            />
        </SafeAreaView >
    );
}

function TabBtn({ label, active, onPress, colors }: any) {
    return (
        <TouchableOpacity onPress={onPress} style={styles.tabBtn}>
            <Text style={{ color: active ? colors.text : colors.textMuted, fontWeight: "700", fontSize: 15 }}>{label}</Text>
            {active && <View style={[styles.tabBar, { backgroundColor: colors.primary }]} />}
        </TouchableOpacity >
    );
}

function GroupCard({ group, colors, navigation }: { group: Group; colors: any; navigation: any }) {
    return (
        <TouchableOpacity
            activeOpacity={0.92}
            onPress={() => navigation.navigate(`GroupDetail`, { groupId: group.id })}
            style={[styles.gCard, { backgroundColor: colors.surface, borderColor: colors.border }]}
        >
            <Image source={{ uri: group.cover }} style={styles.gImage} />
            <View style={styles.gBody}>
                <Text style={[styles.gName, { color: colors.text }]} numberOfLines={1}>{group.name}</Text>
                <Text style={[styles.gDesc, { color: colors.textMuted }]} numberOfLines={2}>{group.description}</Text>
                <View style={styles.gFooter}>
                    <View style={styles.gMetaRow}>
                        <Ionicons name="people-outline" size={13} color={colors.textMuted} />
                        <Text style={[styles.gMeta, { color: colors.textMuted }]}>{group.members.toLocaleString()}</Text>
                        <Text style={[styles.gMeta, { color: colors.textMuted }]}> · </Text>
                        <Ionicons name="location-outline" size={13} color={colors.textMuted} />
                        <Text style={[styles.gMeta, { color: colors.textMuted }]}>{group.location}</Text>
                    </View>
                    <View
                        style={[
                            styles.joinPill,
                            group.joined
                                ? { backgroundColor: colors.surface, borderColor: colors.border, borderWidth: 1 }
                                : { backgroundColor: colors.primary },
                        ]}
                    >
                        <Text style={{ color: group.joined ? colors.text : "#fff", fontWeight: "700", fontSize: 12 }}>
                            {group.joined ? "Joined" : "Join"}
                        </Text>
                    </View>
                </View>
            </View>
        </TouchableOpacity >
    );
}

const styles = StyleSheet.create({
    safe: { flex: 1 },
    header: {
        flexDirection: "row", justifyContent: "space-between", alignItems: "flex-end", paddingHorizontal: 20, paddingTop: 8, paddingBottom: 12
    },
    kicker: {
        fontSize: 12, fontWeight: "600", letterSpacing: 0.4, textTransform: "uppercase"
    },
    title: {
        fontSize: 32, fontWeight: "800", letterSpacing: -1, marginTop: 2
    },
    createBtn: {
        flexDirection: "row", alignItems: "center", gap: 4, paddingHorizontal: 14, paddingVertical: 10, borderRadius: 9999
    },
    createBtnText: {
        fontSize: 13, fontWeight: "700"
    },
    searchWrap: {
        flexDirection: "row", alignItems: "center", gap: 10, marginHorizontal: 16, paddingHorizontal: 16, paddingVertical: 12, borderRadius: 16, borderWidth: 1
    },
    searchInput: { flex: 1, fontSize: 14 },
    sectionLabel: {
        paddingHorizontal: 20, paddingTop: 18, paddingBottom: 10, fontSize: 13, fontWeight: "700"
    },
    myRow: { paddingHorizontal: 16, gap: 14 },
    myItem: {
        width: 78, alignItems: "center", marginRight: 14
    },
    myAvatar: {
        width: 70, height: 70, borderRadius: 35, borderWidth: 2, borderColor: "#FF3366"
    },
    myName: {
        fontSize: 11, fontWeight: "600", marginTop: 6, textAlign: "center"
    },
    tabRow: {
        flexDirection: "row", gap: 28, paddingHorizontal: 20, paddingTop: 24, paddingBottom: 10
    },
    tabBtn: {
        alignItems: "center", gap: 6
    },
    tabBar: { height: 3, width: 30, borderRadius: 2 },
    gCard: {
        marginHorizontal: 16, marginTop: 12, borderRadius: 20, borderWidth: 1, overflow: "hidden"
    },
    gImage: {
        width: "100%", height: 110
    },
    gBody: { padding: 14 },
    gName: {
        fontSize: 16, fontWeight: "800", letterSpacing: -0.3
    },
    gDesc: { marginTop: 3, fontSize: 12.5, lineHeight: 18 },
    gFooter: {
        flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: 10
    },
    gMetaRow: {
        flexDirection: "row", alignItems: "center", gap: 4, flex: 1
    },
    gMeta: {
        fontSize: 11.5, fontWeight: "500"
    },
    joinPill: { paddingHorizontal: 14, paddingVertical: 7, borderRadius: 9999 },
});
