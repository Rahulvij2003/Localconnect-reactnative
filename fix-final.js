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

        // Fix absoluteFillObject
        content = content.replace(/StyleSheet\.absoluteFillObject/g, 'StyleSheet.absoluteFill as any');

        // Fix remaining router calls
        content = content.replace(/router\.push/g, 'navigation.navigate');

        // Fix missing navigation definitions where router was used but useNavigation wasn't called
        if (content.includes('navigation.navigate') && !content.includes('const navigation =')) {
             content = content.replace(/export default function (\w+)\(\)\s*\{/g, "import { useNavigation } from '@react-navigation/native';\n\nexport default function $1() {\n    const navigation = useNavigation<any>();");
        }

        // Fix useLocalSearchParams that weren't caught
        content = content.replace(/const\s+(\w+)\s*=\s*useLocalSearchParams\(\)/g, 'const route = useRoute<any>();\n    const $1 = route.params || {}');
        if (content.includes('useLocalSearchParams') && !content.includes('useRoute')) {
            content = "import { useRoute } from '@react-navigation/native';\n" + content;
            content = content.replace(/useLocalSearchParams/g, 'useRoute<any>().params || {}');
        }

        if (content !== originalContent) {
            fs.writeFileSync(filePath, content, 'utf8');
            console.log('Fixed', filePath);
        }
    }
});
