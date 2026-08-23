import os
import re

SCREENS_DIR = '/home/shrikant/Documents/info/servicify-customer-native/src/screens'

def refactor_file(filepath):
    with open(filepath, 'r') as f:
        content = f.read()

    if 'useTheme' in content:
        print(f"Skipping {filepath} - already refactored")
        return

    # 1. Add imports
    if "import { useTheme }" not in content:
        imports_end = [m.end() for m in re.finditer(r'^import .*;$', content, re.MULTILINE)]
        if imports_end:
            insert_pos = imports_end[-1]
            content = content[:insert_pos] + "\nimport { useTheme } from '../theme/ThemeContext';\nimport { ThemeColors, SHADOWS } from '../theme/colors';" + content[insert_pos:]

    # 2. Remove PREM definition
    content = re.sub(r'// Premium Color Palette\nconst PREM = \{[\s\S]*?\};\n', '', content)
    content = re.sub(r'const PREM = \{[\s\S]*?\};\n', '', content)

    # 3. Add useTheme hook inside main component
    comp_match = re.search(r'export const (\w+)(:\s*React\.FC<[^>]+>)?\s*=\s*\([^)]*\)\s*=>\s*\{', content)
    if comp_match:
        insert_pos = comp_match.end()
        hook_code = "\n  const { theme } = useTheme();\n  const styles = React.useMemo(() => createStyles(theme), [theme]);\n"
        content = content[:insert_pos] + hook_code + content[insert_pos:]
    else:
        # Check if it's default export function
        comp_match = re.search(r'export default function (\w+)\([^)]*\)\s*\{', content)
        if comp_match:
            insert_pos = comp_match.end()
            hook_code = "\n  const { theme } = useTheme();\n  const styles = React.useMemo(() => createStyles(theme), [theme]);\n"
            content = content[:insert_pos] + hook_code + content[insert_pos:]

    # 4. Replace StyleSheet.create
    content = content.replace('const styles = StyleSheet.create({', 'const createStyles = (theme: ThemeColors) => StyleSheet.create({')

    # 5. Replace PREM. and COLORS. with theme.
    content = content.replace('PREM.', 'theme.')
    content = content.replace('COLORS.', 'theme.')

    # Edge cases: COLORS might have been imported from '../theme/colors'
    content = re.sub(r'import \{[^}]*COLORS[^}]*\}\s*from\s*\'../theme/colors\';\n?', '', content)
    content = re.sub(r'import \{\s*COLORS\s*,\s*SHADOWS\s*\}\s*from\s*\'../theme/colors\';\n?', '', content)

    with open(filepath, 'w') as f:
        f.write(content)
    print(f"Refactored {filepath}")

for filename in os.listdir(SCREENS_DIR):
    if filename.endswith('.tsx'):
        filepath = os.path.join(SCREENS_DIR, filename)
        refactor_file(filepath)
