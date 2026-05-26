import { useState } from "react";
import {
    View,
    Text,
    StyleSheet,
    TextInput,
    TouchableOpacity,
    ScrollView,
    KeyboardAvoidingView,
    Platform,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Ionicons from "react-native-vector-icons/Ionicons";
import { useNavigation, useRoute } from "@react-navigation/native";
import { useTheme } from "../theme/ThemeContext";

const CATEGORIES = [
    {
        key: "Sports", icon: "football", color: "#FF3366" },
  {
            key: "Study", icon: "book", color: "#A78BFA" },
  {
                key: "Gaming", icon: "game-controller", color: "#00C2D1" },
  {
                    key: "Fitness", icon: "barbell", color: "#F59E0B" },
  { key: "Food", icon: "restaurant", color: "#10B981" },
];

export default function CreateMeetup() {
    const { colors } = useTheme();
    const navigation = useNavigation<any>();
    const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [location, setLocation] = useState("");
  const [cat, setCat] = useState("Sports");
  const [maxA, setMaxA] = useState(6);

    return (
        <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]} testID="create-meetup-screen">
            < KeyboardAvoidingView
    behavior = {
        Platform.OS === "ios" ? "padding" : "height"}
        style = {{ flex: 1 }
}
      >
        <View style={[styles.header, { borderColor: colors.border }]}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={[styles.iconBtn, { backgroundColor: colors.surface }]}>
            <Ionicons name="arrow-back" size={22} color={colors.text} />
          </TouchableOpacity>
          <Text style={[styles.title, { color: colors.text }]}>Host a Meetup</Text>
          <View style={{ width: 40 }} />
        </View>

        <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 120 }} keyboardShouldPersistTaps="handled">
    < Text style = { [styles.kicker, { color: colors.textMuted }]} >
        Bring people together · happens nearby
          </Text >

    {/* Category */ }
    < Text style = { [styles.label, { color: colors.text }]} > Category</Text >
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
            {CATEGORIES.map((c) => {
                const active = cat === c.key;
                return (
                    <TouchableOpacity
                        key={c.key}
                        onPress={() => setCat(c.key)}
                        style={[
                            styles.catChip,
                            {
                                backgroundColor: active ? c.color : colors.surface,
                                borderColor: active ? c.color : colors.border,
                            },
                        ]}
                    >
                        <Ionicons name={c.icon as any} size={16} color={active ? "#fff" : c.color} />
                        <Text style={{ color: active ? "#fff" : colors.text, fontWeight: "700", fontSize: 13 }}>{c.key}</Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView >

    {/* Title */ }
    < Text style = { [styles.label, { color: colors.text }]} > Title</Text >
        <View style={[styles.inputWrap, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <TextInput
                value={title}
                onChangeText={setTitle}
                placeholder="e.g. Sunday Football Match"
            placeholderTextColor={colors.textMuted}
            style={[styles.input, { color: colors.text }]}
            />
        </View>

{/* Description */ }
          <Text style={[styles.label, { color: colors.text }]}>Description</Text>
          <View style={[styles.inputWrap, { backgroundColor: colors.surface, borderColor: colors.border, minHeight: 100 }]}>
            <TextInput
              value={desc}
              onChangeText={setDesc}
              placeholder="What should attendees know?"
              placeholderTextColor={colors.textMuted}
              multiline
              style={[styles.input, { color: colors.text, height: 90, textAlignVertical: "top" }]}
            />
          </View>

{/* Date + Time */ }
<View style={styles.row2}>
    <View style={{ flex: 1 }}>
        <Text style={[styles.label, { color: colors.text }]}>Date</Text>
        <View style={[styles.inputWrap, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <Ionicons name="calendar-outline" size={18} color={colors.textMuted} />
            <TextInput
                value={date}
                onChangeText={setDate}
                placeholder="Sat, 17 Feb"
            placeholderTextColor={colors.textMuted}
            style={[styles.input, { color: colors.text, marginLeft: 8 }]}
                />
        </View>
    </View>
    <View style={{ flex: 1 }}>
        <Text style={[styles.label, { color: colors.text }]}>Time</Text>
        <View style={[styles.inputWrap, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <Ionicons name="time-outline" size={18} color={colors.textMuted} />
            <TextInput
                value={time}
                onChangeText={setTime}
                placeholder="6:30 AM"
            placeholderTextColor={colors.textMuted}
            style={[styles.input, { color: colors.text, marginLeft: 8 }]}
                />
        </View>
    </View>
</View>

{/* Location */ }
          <Text style={[styles.label, { color: colors.text }]}>Location</Text>
          <View style={[styles.inputWrap, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <Ionicons name="location-outline" size={18} color={colors.textMuted} />
            <TextInput
              value={location}
              onChangeText={setLocation}
              placeholder="Kanteerava Stadium"
              placeholderTextColor={colors.textMuted}
              style={[styles.input, { color: colors.text, marginLeft: 8 }]}
            />
          </View>

{/* Max attendees stepper */ }
          <Text style={[styles.label, { color: colors.text }]}>Max attendees</Text>
          <View style={[styles.stepperWrap, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <TouchableOpacity onPress={() => setMaxA(Math.max(2, maxA - 1))} style={[styles.stepBtn, { backgroundColor: colors.background }]}>
              <Ionicons name="remove" size={20} color={colors.text} />
            </TouchableOpacity>
            <View style={styles.stepperMiddle}>
              <Text style={[styles.stepValue, { color: colors.text }]}>{maxA}</Text>
              <Text style={[styles.stepLabel, { color: colors.textMuted }]}>people</Text>
            </View>
            <TouchableOpacity onPress={() => setMaxA(maxA + 1)} style={[styles.stepBtn, { backgroundColor: colors.background }]}>
              <Ionicons name="add" size={20} color={colors.text} />
            </TouchableOpacity>
          </View>
        </ScrollView >

    <View style={[styles.bottomBar, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <TouchableOpacity
            style={[styles.cta, { backgroundColor: colors.primary }]}
            onPress={() => navigation.goBack()}
            testID="publish-meetup-btn"
          >
        <Ionicons name="rocket-outline" size={18} color="#fff" />
        <Text style={styles.ctaText}>Publish Meetup</Text>
    </TouchableOpacity>
        </View >
      </KeyboardAvoidingView >
    </SafeAreaView >
  );
}

const styles = StyleSheet.create({
    safe: { flex: 1 },
    header: {
        flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 16, paddingVertical: 12, borderBottomWidth: 1 },
  iconBtn: {
    width: 40, height: 40, borderRadius: 20, alignItems: "center", justifyContent: "center" },
  title: {
    fontSize: 17, fontWeight: "700" },
  kicker: {
    fontSize: 13, fontWeight: "500" },
  label: {
    marginTop: 20, marginBottom: 8, fontSize: 12, fontWeight: "800", letterSpacing: 0.5, textTransform: "uppercase" },
  catChip: {
    flexDirection: "row", alignItems: "center", gap: 6, paddingHorizontal: 14, paddingVertical: 10, borderRadius: 9999, borderWidth: 1 },
  inputWrap: {
    flexDirection: "row", alignItems: "center", paddingHorizontal: 16, paddingVertical: 12, borderRadius: 16, borderWidth: 1 },
  input: { flex: 1, fontSize: 15 },
    row2: {
        flexDirection: "row", gap: 12 },
  stepperWrap: {
    flexDirection: "row", alignItems: "center", justifyContent: "space-between", padding: 12, borderRadius: 20, borderWidth: 1 },
  stepBtn: {
    width: 44, height: 44, borderRadius: 22, alignItems: "center", justifyContent: "center" },
  stepperMiddle: {
    alignItems: "center" },
  stepValue: {
    fontSize: 28, fontWeight: "800" },
  stepLabel: { fontSize: 11, marginTop: -2 },
    bottomBar: { padding: 16, borderTopWidth: 1 },
    cta: {
        flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, paddingVertical: 16, borderRadius: 9999 },
  ctaText: {
    color: "#fff", fontSize: 15, fontWeight: "800" },
});
