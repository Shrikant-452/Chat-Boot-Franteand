const fs = require('fs');
const path = require('path');
const parser = require('@babel/parser');

function checkDir(dir) {
    const files = fs.readdirSync(dir);
    for (const file of files) {
        const fullPath = path.join(dir, file);
        if (fs.statSync(fullPath).isDirectory()) {
            checkDir(fullPath);
        } else if (fullPath.endsWith('.tsx') || fullPath.endsWith('.ts')) {
            const code = fs.readFileSync(fullPath, 'utf8');
            try {
                parser.parse(code, { sourceType: 'module', plugins: ['jsx', 'typescript'] });
            } catch (e) {
                console.error(`Syntax error in ${fullPath}: ${e.message}`);
            }
        }
    }
}
checkDir('./src');
