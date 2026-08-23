import os
import glob
import re

def fix_elevation(directory):
    for root, _, files in os.walk(directory):
        for file in files:
            if not file.endswith('.tsx') and not file.endswith('.ts'): continue
            
            filepath = os.path.join(root, file)
            with open(filepath, 'r') as f:
                content = f.read()
            
            # Find all shadowOpacity: theme.isDark ? 0 : X
            # and append elevation: theme.isDark ? 0 : (X*10 approx or just use 4 for default)
            def repl(m):
                opacity_val = float(m.group(1) if m.group(1) != 'SHADOWS.small.shadowOpacity' else '0.05')
                elevation = 4 if opacity_val > 0.05 else 2
                return f"{m.group(0)}\n    elevation: theme.isDark ? 0 : {elevation},"

            new_content = re.sub(r'shadowOpacity:\s*theme\.isDark\s*\?\s*0\s*:\s*([0-9.]+|SHADOWS\.small\.shadowOpacity),?', repl, content)
            
            if new_content != content:
                with open(filepath, 'w') as f:
                    f.write(new_content)
                print(f"Fixed elevation in {filepath}")

fix_elevation('src/')
