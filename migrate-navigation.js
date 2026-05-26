const fs = require('fs');
const path = require('path');

function walkDir(dir, callback) {
    fs.readdirSync(dir).forEach(f => {
        let dirPath = path.join(dir, f);
        let isDirectory = fs.statSync(dirPath).isDirectory();
        isDirectory ? walkDir(dirPath, callback) : callback(path.join(dir, f));
    });
}

walkDir('./src', (filePath) => {
    if (filePath.endsWith('.ts') || filePath.endsWith('.tsx')) {
        let content = fs.readFileSync(filePath, 'utf8');
        let originalContent = content;

        // Replace expo-router imports
        content = content.replace(/import\s*\{\s*useRouter(?:,\s*useLocalSearchParams)?\s*\}\s*from\s*['"]expo-router['"];/g, 'import { useNavigation, useRoute } from "@react-navigation/native";');
        content = content.replace(/import\s*\{\s*useLocalSearchParams(?:,\s*useRouter)?\s*\}\s*from\s*['"]expo-router['"];/g, 'import { useNavigation, useRoute } from "@react-navigation/native";');
        content = content.replace(/import\s*\{\s*useRouter\s*\}\s*from\s*['"]expo-router['"];/g, 'import { useNavigation } from "@react-navigation/native";');
        content = content.replace(/import\s*\{\s*useLocalSearchParams\s*\}\s*from\s*['"]expo-router['"];/g, 'import { useRoute } from "@react-navigation/native";');

        // Replace router hooks
        content = content.replace(/const\s+router\s*=\s*useRouter\(\);/g, 'const navigation = useNavigation<any>();');
        content = content.replace(/const\s+(\{.*?\})\s*=\s*useLocalSearchParams\(\);/g, 'const route = useRoute<any>();\n    const $1 = route.params || {};');

        // Replace navigation calls
        content = content.replace(/router\.push\(['"]\/screens\/([a-zA-Z0-9]+)['"]\)/g, 'navigation.navigate("$1")');
        content = content.replace(/router\.push\(\{\s*pathname:\s*['"]\/screens\/([a-zA-Z0-9]+)['"],\s*params:\s*(\{.*?\})\s*\}\)/g, 'navigation.navigate("$1", $2)');
        content = content.replace(/router\.push\(['"]\/([a-zA-Z0-9]+)['"]\)/g, (match, p1) => {
             // Convert generic paths if needed, e.g. /home -> Home
             const name = p1.charAt(0).toUpperCase() + p1.slice(1);
             return 'navigation.navigate("' + name + '")';
        });

        // Replace @expo/vector-icons
        content = content.replace(/import\s*\{\s*Ionicons\s*\}\s*from\s*['"]@expo\/vector-icons['"];/g, 'import Ionicons from "react-native-vector-icons/Ionicons";');

        if (content !== originalContent) {
            fs.writeFileSync(filePath, content, 'utf8');
            console.log('Updated', filePath);
        }
    }
});
