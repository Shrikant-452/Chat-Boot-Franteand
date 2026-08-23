import os
import re

SCREENS_DIR = '/home/shrikant/Documents/info/servicify-customer-native/src/screens'

for root, _, files in os.walk(SCREENS_DIR):
    for file in files:
        if file.endswith('.tsx'):
            filepath = os.path.join(root, file)
            with open(filepath, 'r') as f:
                content = f.read()
            
            # Remove isolated SHADOWS imports if ThemeColors, SHADOWS exists
            if 'import { ThemeColors, SHADOWS }' in content:
                content = re.sub(r'import\s*\{\s*SHADOWS\s*\}\s*from\s*[\'"]\.\./theme/colors[\'"];\n?', '', content)
            
            with open(filepath, 'w') as f:
                f.write(content)
