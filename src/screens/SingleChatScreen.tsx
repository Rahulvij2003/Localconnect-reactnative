import { useState, useRef, useEffect } from "react";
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
import { CHATS, MESSAGES, Message } from "../data/mockData";

export default function ChatScreen() {
    const { colors } = useTheme();
    const navigation = useNavigation<any>();
    const route = useRoute<any>();
    const id = route.params?.chatId;
    const chat = CHATS.find((c) => c.id === id) || CHATS[0];
    const [messages, setMessages] = useState<Message[]>(MESSAGES[chat.id] || MESSAGES.c1);
    const [text, setText] = useState("");
    const scrollRef = useRef<ScrollView>(null);

    useEffect(() => {
        setTimeout(() => scrollRef.current?.scrollToEnd({ animated: false }), 100);
    }, []);

    const send = () => {
        if (!text.trim()) return;
        setMessages([...messages, {
            id: `m${Date.now()}`, text, mine: true, time: "now"
        }]);
        setText("");
        setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 50);
    };

    return (<SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]} edges={["top"]} testID="chat-screen">
            < KeyboardAvoidingView
                behavior={
                    Platform.OS === "ios" ? "padding" : "height"}
                style={{ flex: 1 }}
                keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 0}
            >
                {/* Header */}
                < View style={[styles.header, { borderColor: colors.border, backgroundColor: colors.background }]} >
                    <TouchableOpacity onPress={() => navigation.goBack()} style={styles.headerBackBtn}>
                        <Ionicons name="chevron-back" size={26} color={colors.text} />
                    </TouchableOpacity>
                    <Image source={{ uri: chat.avatar }} style={styles.headerAvatar} />
                    <View style={{ flex: 1, marginLeft: 10 }}>
                        <Text style={[styles.headerName, { color: colors.text }]} numberOfLines={1}>{chat.name}</Text>
                        <View style={styles.headerSubRow}>
                            <View style={[styles.activeDot, { backgroundColor: colors.success }]} />
                            <Text style={[styles.headerSub, { color: colors.textMuted }]}>
                                {chat.isGroup ? "1.2k members · 24 online" : "Active now"}
                            </Text>
                        </View>
                    </View>
                    <TouchableOpacity style={styles.headerIconBtn}>
                        <Ionicons name="videocam-outline" size={22} color={colors.text} />
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.headerIconBtn}>
                        <Ionicons name="call-outline" size={20} color={colors.text} />
                    </TouchableOpacity>
                </View >

                {/* Messages */}
                < ScrollView
                    ref={scrollRef}
                    contentContainerStyle={{ padding: 16, paddingBottom: 20 }
                    }
                    showsVerticalScrollIndicator={false}
                >
                    <Text style={[styles.dayLabel, { color: colors.textMuted }]}>Today</Text>
                    {
                        messages.map((m, i) => {
                            const prev = messages[i - 1];
                            const showAvatar = !m.mine && (!prev || prev.mine !== m.mine || prev.sender !== m.sender);
                            return (
                                <View key={m.id} style={[styles.msgWrap, m.mine ? styles.msgWrapMine : styles.msgWrapTheirs]}>
                                    {!m.mine && showAvatar ? (
                                        <Image source={{ uri: chat.avatar }} style={styles.msgAvatar} />
                                    ) : !m.mine ? (
                                        <View style={{ width: 28 }} />
                                    ) : null}
                                    <View style={{ maxWidth: "75%" }}>
                                        {chat.isGroup && !m.mine && showAvatar && m.sender && (
                                            <Text style={[styles.senderName, { color: colors.primary }]}>{m.sender}</Text>
                                        )}
                                        <View
                                            style={[
                                                styles.bubble,
                                                m.mine
                                                    ? { backgroundColor: colors.bubbleSelf, borderBottomRightRadius: 4 }
                                                    : { backgroundColor: colors.bubbleOther, borderBottomLeftRadius: 4 },
                                            ]}
                                        >
                                            <Text style={{ color: m.mine ? colors.bubbleSelfText : colors.bubbleOtherText, fontSize: 14.5, lineHeight: 20 }}>
                                                {m.text}
                                            </Text>
                                        </View>
                                        <Text style={[styles.msgTime, { color: colors.textMuted, textAlign: m.mine ? "right" : "left" }]}>
                                            {m.time}
                                        </Text>
                                    </View >
                                </View >
                            );
                        })}
                </ScrollView >

                {/* Input */}
                < View style={[styles.inputBar, { backgroundColor: colors.surface, borderColor: colors.border }]} >
                    <TouchableOpacity style={styles.inputIconBtn}>
                        <Ionicons name="add-circle-outline" size={26} color={colors.primary} />
                    </TouchableOpacity>
                    <View style={[styles.inputField, { backgroundColor: colors.background }]}>
                        <TextInput
                            value={text}
                            onChangeText={setText}
                            placeholder="Type a message..."
                            placeholderTextColor={colors.textMuted}
                            style={[styles.input, { color: colors.text }]}
                            testID="chat-input"
                            multiline
                        />
                        <TouchableOpacity>
                            <Feather name="smile" size={20} color={colors.textMuted} />
                        </TouchableOpacity>
                    </View>
                    <TouchableOpacity
                        style={[styles.sendBtn, { backgroundColor: text.trim() ? colors.primary : colors.border }]}
                        onPress={send}
                        testID="chat-send-btn"
                    >
                        <Ionicons name={text.trim() ? "send" : "mic"} size={18} color={text.trim() ? "#fff" : colors.textMuted} />
                    </TouchableOpacity >
                </View >
            </KeyboardAvoidingView >
        </SafeAreaView >
    );
}

const styles = StyleSheet.create({
    safe: { flex: 1 },
    header: {
        flexDirection: "row", alignItems: "center", paddingHorizontal: 8, paddingVertical: 10, borderBottomWidth: 1
    },
    headerBackBtn: { padding: 6 },
    headerAvatar: { width: 38, height: 38, borderRadius: 19 },
    headerName: {
        fontSize: 15, fontWeight: "700"
    },
    headerSubRow: {
        flexDirection: "row", alignItems: "center", gap: 4, marginTop: 2
    },
    activeDot: { width: 7, height: 7, borderRadius: 4 },
    headerSub: { fontSize: 11 },
    headerIconBtn: {
        width: 40, height: 40, borderRadius: 20, alignItems: "center", justifyContent: "center"
    },
    dayLabel: {
        textAlign: "center", fontSize: 11, fontWeight: "600", marginBottom: 16, letterSpacing: 0.4
    },
    msgWrap: {
        flexDirection: "row", marginBottom: 8, alignItems: "flex-end"
    },
    msgWrapMine: {
        justifyContent: "flex-end"
    },
    msgWrapTheirs: {
        justifyContent: "flex-start", gap: 6
    },
    msgAvatar: { width: 28, height: 28, borderRadius: 14, marginRight: 4 },
    senderName: {
        fontSize: 11, fontWeight: "700", marginLeft: 12, marginBottom: 3
    },
    bubble: { paddingHorizontal: 14, paddingVertical: 10, borderRadius: 20 },
    msgTime: { fontSize: 10, marginTop: 4, marginHorizontal: 6 },
    inputBar: {
        flexDirection: "row", alignItems: "flex-end", padding: 10, borderTopWidth: 1, gap: 6
    },
    inputIconBtn: {
        width: 38, height: 38, borderRadius: 19, alignItems: "center", justifyContent: "center"
    },
    inputField: {
        flex: 1, flexDirection: "row", alignItems: "center", paddingHorizontal: 14, paddingVertical: 8, borderRadius: 22, minHeight: 40
    },
    input: { flex: 1, fontSize: 14.5, maxHeight: 100, paddingVertical: 4 },
    sendBtn: {
        width: 40, height: 40, borderRadius: 20, alignItems: "center", justifyContent: "center"
    },
});
