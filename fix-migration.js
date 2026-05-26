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

        // Fix remaining expo-router references
        content = content.replace(/import\s*\{\s*[^}]*useLocalSearchParams[^}]*\s*\}\s*from\s*['"]expo-router['"];/g, 'import { useRoute } from "@react-navigation/native";');
        content = content.replace(/import\s*\{\s*[^}]*useRouter[^}]*\s*\}\s*from\s*['"]expo-router['"];/g, 'import { useNavigation } from "@react-navigation/native";');

        // Fix any remaining `router.` calls
        content = content.replace(/router\.push/g, 'navigation.navigate');
        content = content.replace(/router\.replace/g, 'navigation.replace');
        content = content.replace(/router\.back/g, 'navigation.goBack');
        
        // Fix useLocalSearchParams
        content = content.replace(/const\s+(\w+)\s*=\s*useLocalSearchParams\(\);/g, 'const route = useRoute<any>();\n    const $1 = route.params || {};');
        content = content.replace(/const\s+\{([^}]+)\}\s*=\s*useLocalSearchParams\(\);/g, 'const route = useRoute<any>();\n    const {$1} = route.params || {};');

        // Fix @expo/vector-icons
        content = content.replace(/import\s*\{\s*Ionicons\s*,\s*Feather\s*\}\s*from\s*['"]@expo\/vector-icons['"];/g, 'import Ionicons from "react-native-vector-icons/Ionicons";\nimport Feather from "react-native-vector-icons/Feather";');
        content = content.replace(/import\s*\{\s*Feather\s*,\s*Ionicons\s*\}\s*from\s*['"]@expo\/vector-icons['"];/g, 'import Ionicons from "react-native-vector-icons/Ionicons";\nimport Feather from "react-native-vector-icons/Feather";');

        // TS Path mappings might be failing because of tsconfig, let's fix imports that use @/src to just use relative paths, but only if they are failing. Wait, the errors were:
        // Cannot find module '@/src/data/mockData' 
        // This is a tsconfig.json issue. We can leave the paths alone and fix tsconfig.json

        if (content !== originalContent) {
            fs.writeFileSync(filePath, content, 'utf8');
            console.log('Fixed', filePath);
        }
    }
});
