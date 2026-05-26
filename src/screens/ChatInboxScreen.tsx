import { useState } from "react";
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Image,
    FlatList,
    TextInput,
    ScrollView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Ionicons from "react-native-vector-icons/Ionicons";
import { useNavigation, useRoute } from "@react-navigation/native";
import { useTheme } from "../theme/ThemeContext";
import { CHATS, ChatPreview, AVATARS } from "../data/mockData";

const STORIES = [
    {
        id: "s1", name: "Priya", avatar: AVATARS.priya },
  {
            id: "s2", name: "Rohan", avatar: AVATARS.rohan },
  {
                id: "s3", name: "Ananya", avatar: AVATARS.ananya },
  {
                    id: "s4", name: "Aarav", avatar: AVATARS.aarav },
  {
                        id: "s5", name: "Vikram", avatar: AVATARS.vikram },
  { id: "s6", name: "Neha", avatar: AVATARS.neha },
];

export default function ChatInbox() {
    const { colors } = useTheme();
    const navigation = useNavigation<any>();
    const [query, setQuery] = useState("");

  const filtered = CHATS.filter((c) => c.name.toLowerCase().includes(query.toLowerCase()));

    return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]} edges={["top"]} testID="chat-inbox-screen">
      <View style={styles.header}>
        <View>
          <Text style={[styles.kicker, { color: colors.textMuted }]}>Stay connected</Text>
          <Text style={[styles.title, { color: colors.text }]}>Messages</Text>
        </View>
        <TouchableOpacity style={[styles.iconBtn, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <Ionicons name="create-outline" size={22} color={colors.text} />
        </TouchableOpacity>
      </View>

      <View style={[styles.searchWrap, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <Ionicons name="search" size={18} color={colors.textMuted} />
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Search conversations"
          placeholderTextColor={colors.textMuted}
          style={[styles.searchInput, { color: colors.text }]}
        />
      </View>

      {/* Active now */}
      <View style={{ marginTop: 8 }}>
        <Text style={[styles.sectionLabel, { color: colors.text }]}>Active near you</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.storyRow}>
          {STORIES.map((s) => (
            <View key={s.id} style={styles.storyItem}>
              <View style={styles.storyAvatarWrap}>
                <Image source={{ uri: s.avatar }} style={styles.storyAvatar} />
                <View style={[styles.activeDot, { borderColor: colors.background }]} />
              </View>
              <Text style={[styles.storyName, { color: colors.text }]} numberOfLines={1}>{s.name}</Text>
            </View>
          ))}
        </ScrollView>
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <ChatRow chat={item} colors={colors} navigation={navigation} />}
        contentContainerStyle={{ paddingBottom: 90, paddingTop: 8 }}
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={() => <View style={{ height: 4 }} />}
      />
    </SafeAreaView >
  );
}

function ChatRow({ chat, colors, navigation }: { chat: ChatPreview; colors: any; navigation: any }) {
    return (
        <TouchableOpacity
            onPress={() => navigation.navigate(`SingleChat`, { chatId: chat.id, userName: chat.name })}
            style={styles.chatRow}
            activeOpacity={0.7}
        >
            <View>
                <Image source={{ uri: chat.avatar }} style={styles.chatAvatar} />
                {chat.isGroup && (
                    <View style={[styles.groupTag, { backgroundColor: colors.primary, borderColor: colors.background }]}>
                        <Ionicons name="people" size={10} color="#fff" />
                    </View>
                )}
            </View>
            <View style={{ flex: 1, marginLeft: 14 }}>
                <View style={styles.chatTopRow}>
                    <Text style={[styles.chatName, { color: colors.text }]} numberOfLines={1}>{chat.name}</Text>
                    <Text style={[styles.chatTime, { color: chat.unread > 0 ? colors.primary : colors.textMuted }]}>
                        {chat.time}
                    </Text>
                </View>
                <View style={styles.chatBottomRow}>
                    <Text
                        style={[
                            styles.chatMsg,
                            { color: chat.unread > 0 ? colors.text : colors.textMuted, fontWeight: chat.unread > 0 ? "600" : "400" },
            ]}
                    numberOfLines={1}
          >
                    {chat.lastMessage}
                </Text>
                {chat.unread > 0 && (
                    <View style={[styles.unreadBadge, { backgroundColor: colors.primary }]}>
                        <Text style={styles.unreadText}>{chat.unread}</Text>
                    </View>
                )}
            </View>
        </View>
    </TouchableOpacity >
  );
}

const styles = StyleSheet.create({
    safe: { flex: 1 },
    header: {
        flexDirection: "row", justifyContent: "space-between", alignItems: "flex-end", paddingHorizontal: 20, paddingTop: 8, paddingBottom: 12 },
  kicker: {
    fontSize: 12, fontWeight: "600", letterSpacing: 0.4, textTransform: "uppercase" },
  title: {
    fontSize: 32, fontWeight: "800", letterSpacing: -1, marginTop: 2 },
  iconBtn: {
    width: 44, height: 44, borderRadius: 22, alignItems: "center", justifyContent: "center", borderWidth: 1 },
  searchWrap: {
    flexDirection: "row", alignItems: "center", gap: 10, marginHorizontal: 16, paddingHorizontal: 16, paddingVertical: 12, borderRadius: 16, borderWidth: 1 },
  searchInput: { flex: 1, fontSize: 14 },
    sectionLabel: {
        paddingHorizontal: 20, paddingTop: 14, paddingBottom: 10, fontSize: 13, fontWeight: "700" },
  storyRow: { paddingHorizontal: 16, gap: 14 },
    storyItem: {
        width: 70, alignItems: "center", marginRight: 14 },
  storyAvatarWrap: {
    position: "relative" },
  storyAvatar: {
    width: 64, height: 64, borderRadius: 32, borderWidth: 2.5, borderColor: "#FF3366" },
  activeDot: {
    position: "absolute", bottom: 2, right: 2, width: 14, height: 14, borderRadius: 7, backgroundColor: "#10B981", borderWidth: 2.5 },
  storyName: {
    fontSize: 11, fontWeight: "600", marginTop: 6 },
  chatRow: {
    flexDirection: "row", alignItems: "center", paddingHorizontal: 20, paddingVertical: 12 },
  chatAvatar: { width: 56, height: 56, borderRadius: 28 },
    groupTag: {
        position: "absolute", bottom: -2, right: -2, width: 22, height: 22, borderRadius: 11, alignItems: "center", justifyContent: "center", borderWidth: 2 },
  chatTopRow: {
    flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  chatName: {
    fontSize: 15.5, fontWeight: "700", flex: 1, marginRight: 8 },
  chatTime: {
    fontSize: 11.5, fontWeight: "600" },
  chatBottomRow: {
    flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: 3 },
  chatMsg: { flex: 1, fontSize: 13.5, marginRight: 8 },
    unreadBadge: {
        minWidth: 22, height: 22, borderRadius: 11, alignItems: "center", justifyContent: "center", paddingHorizontal: 7 },
  unreadText: {
    color: "#fff", fontSize: 11, fontWeight: "800" },
});
