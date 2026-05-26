const fs = require('fs');

const file = 'src/screens/SingleChatScreen.tsx';
let content = fs.readFileSync(file, 'utf8');

const topPart = `import { useState, useRef, useEffect } from "react";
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
import { useTheme } from "@/src/theme/ThemeContext";
import { CHATS, MESSAGES, Message } from "@/src/data/mockData";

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
            id: \`m\${Date.now()}\`, text, mine: true, time: "now"
        }]);
        setText("");
        setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 50);
    };

    return (`;

content = topPart + content.substring(content.indexOf('<SafeAreaView'));
fs.writeFileSync(file, content, 'utf8');
