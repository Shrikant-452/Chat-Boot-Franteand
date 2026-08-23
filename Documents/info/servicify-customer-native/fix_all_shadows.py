import os
import re

def fix_shadows(directory):
    for root, _, files in os.walk(directory):
        for file in files:
            if not file.endswith('.tsx'): continue
            
            filepath = os.path.join(root, file)
            with open(filepath, 'r') as f:
                content = f.read()
            
            # We want to replace ...SHADOWS.small, (if not followed by shadowOpacity)
            # Actually, simpler: regex to find ...SHADOWS.(small|medium),
            # Then look ahead 50 chars to see if shadowOpacity is defined. If not, append it.
            
            def replacer(match):
                shadow_type = match.group(1)
                full_match = match.group(0)
                
                # Check if this block already overrides shadowOpacity
                block_after = content[match.end():match.end()+150]
                if 'shadowOpacity: theme.isDark' in block_after:
                    return full_match # Already handled
                
                # Otherwise, append the overrides
                indent = match.group(0).split('...')[0].lstrip('\n') # Get original indentation
                if '\n' in indent: indent = '    ' # Fallback
                
                if shadow_type == 'small':
                    return f"{full_match}\n{indent}shadowOpacity: theme.isDark ? 0 : 0.05,\n{indent}elevation: theme.isDark ? 0 : 2,"
                else:
                    return f"{full_match}\n{indent}shadowOpacity: theme.isDark ? 0 : 0.1,\n{indent}elevation: theme.isDark ? 0 : 4,"
            
            # Match whitespace, ...SHADOWS.(small|medium), 
            new_content = re.sub(r'([ \t]*)\.\.\.SHADOWS\.(small|medium),?', replacer, content)
            
            if new_content != content:
                with open(filepath, 'w') as f:
                    f.write(new_content)
                print(f"Fixed {filepath}")

fix_shadows('src/')
