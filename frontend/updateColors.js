const fs = require('fs');

let css = fs.readFileSync('src/index.css', 'utf8');

// The Vercel-style true black dark theme overrides:
// #141420 -> #000000 (deepest black for body)
// #1e1e2d -> #0a0a0a (slightly elevated black for cards/modals/tables)
// #252536 -> #111111 (further elevated for headers/inputs/hover states)
// #2d2d44 -> #222222 (subtle borders and dividers)
// #64648a -> #666666 (placeholders)

css = css.replace(/#141420/g, '#000000');
css = css.replace(/#1e1e2d/g, '#0a0a0a');
css = css.replace(/#252536/g, '#111111');
css = css.replace(/#2d2d44/g, '#222');
css = css.replace(/#64648a/g, '#555');

// Make the sidebar black in dark mode
if (!css.includes('[data-theme=\'dark\'] .srs-sidebar')) {
    css += '\n/* Sidebar in Dark Mode (Vercel Style) */\n';
    css += '[data-theme=\'dark\'] .srs-sidebar {\n';
    css += '  background-color: #000000 !important;\n';
    css += '  border-right: 1px solid #222 !important;\n';
    css += '}\n';
}

fs.writeFileSync('src/index.css', css);
console.log('✅ Updated index.css colors to Vercel true black style!');
