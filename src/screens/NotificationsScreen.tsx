import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Image,
    ScrollView,
    FlatList,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Ionicons from "react-native-vector-icons/Ionicons";
import { useNavigation, useRoute } from "@react-navigation/native";
import { useTheme } from "../theme/ThemeContext";
import { NOTIFICATIONS, Notification } from "../data/mockData";

const TYPE_META: Record<Notification["type"], { icon: any; color: string }> = {
    like: {
        icon: "heart", color: "#FF3366"
    },
    comment: {
        icon: "chatbubble", color: "#00C2D1"
    },
    join: {
        icon: "calendar", color: "#10B981"
    },
    message: {
        icon: "mail", color: "#A78BFA"
    },
    follow: {
        icon: "person-add", color: "#F59E0B"
    },
};

export default function Notifications() {
    const { colors } = useTheme();
    const navigation = useNavigation<any>();

    const today = NOTIFICATIONS.filter((n) => !n.read);
    const earlier = NOTIFICATIONS.filter((n) => n.read);

    return (
        <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]} edges={["top"]} testID="notifications-screen">
            < View style={[styles.header, { borderColor: colors.border }]} >
                <TouchableOpacity onPress={() => navigation.goBack()} style={[styles.iconBtn, { backgroundColor: colors.surface }]}>
                    <Ionicons name="chevron-back" size={22} color={colors.text} />
                </TouchableOpacity>
                <Text style={[styles.title, { color: colors.text }]}>Notifications</Text>
                <TouchableOpacity style={[styles.iconBtn, { backgroundColor: colors.surface }]}>
                    <Ionicons name="checkmark-done" size={20} color={colors.text} />
                </TouchableOpacity>
            </View >

            <ScrollView contentContainerStyle={{ paddingBottom: 40 }} showsVerticalScrollIndicator={false}>
                {today.length > 0 && (
                    <>
                        <Text style={[styles.section, { color: colors.text }]}>New</Text>
                        {today.map((n) => (
                            <NotifRow key={n.id} n={n} colors={colors} highlighted />
                        ))}
                    </>
                )}

                {earlier.length > 0 && (
                    <>
                        <Text style={[styles.section, { color: colors.text }]}>Earlier</Text>
                        {earlier.map((n) => (
                            <NotifRow key={n.id} n={n} colors={colors} />
                        ))}
                    </>
                )}
            </ScrollView>
        </SafeAreaView >
    );
}

function NotifRow({ n, colors, highlighted }: { n: Notification; colors: any; highlighted?: boolean }) {
    const meta = TYPE_META[n.type];
    return (
        <View
            style={[
                styles.row,
                {
                    backgroundColor: highlighted ? colors.surface : "transparent",
                    borderColor: colors.border,
                },
            ]}
        >
            <View style={styles.avatarWrap}>
                <Image source={{ uri: n.user.avatar }} style={styles.avatar} />
                <View style={[styles.typeBadge, { backgroundColor: meta.color, borderColor: colors.background }]}>
                    <Ionicons name={meta.icon} size={11} color="#fff" />
                </View>
            </View>
            <View style={{ flex: 1, marginLeft: 14 }}>
                <Text style={[styles.text, { color: colors.text }]}>
                    <Text style={{ fontWeight: "800" }}>{n.user.name} </Text>
                    <Text style={{ color: colors.textMuted }}>{n.text}</Text>
                </Text>
                <Text style={[styles.time, { color: colors.textMuted }]}>{n.time} ago</Text>
            </View>
            {
                n.type === "follow" && (
                    < TouchableOpacity style={[styles.followBtn, { backgroundColor: colors.text }]} >
                        <Text style={[styles.followText, { color: colors.background }]}>Follow back</Text>
                    </TouchableOpacity >
                )
            }
            {highlighted && <View style={[styles.unreadDot, { backgroundColor: colors.primary }]} />}
        </View >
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
        fontSize: 18, fontWeight: "800"
    },
    section: {
        paddingHorizontal: 20, paddingTop: 18, paddingBottom: 10, fontSize: 13, fontWeight: "800", letterSpacing: 0.5, textTransform: "uppercase"
    },
    row: {
        flexDirection: "row", alignItems: "center", paddingHorizontal: 20, paddingVertical: 14, marginHorizontal: 12, borderRadius: 16, marginBottom: 4, position: "relative"
    },
    avatarWrap: {
        position: "relative"
    },
    avatar: { width: 46, height: 46, borderRadius: 23 },
    typeBadge: {
        position: "absolute", bottom: -2, right: -2, width: 22, height: 22, borderRadius: 11, alignItems: "center", justifyContent: "center", borderWidth: 2
    },
    text: { fontSize: 14, lineHeight: 19 },
    time: { fontSize: 11, marginTop: 3 },
    followBtn: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 9999 },
    followText: {
        fontSize: 12, fontWeight: "700"
    },
    unreadDot: {
        position: "absolute", right: 8, top: 22, width: 8, height: 8, borderRadius: 4
    },
});
