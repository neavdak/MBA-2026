const fs = require('fs');
let text = fs.readFileSync('index.html', 'utf8');
text = text.replace(/<\/nav>\r?\n\r?\n<script>/, '</nav>\n\n<!-- Load External Question Bank -->\n<script src="questions.js"></script>\n\n<script>');
text = text.replace(/\/\/ ═══════════════════════════════════════════════════\r?\n\/\/ QUESTION BANK — 150\+ Questions[\s\S]*?];\r?\n/, '');
fs.writeFileSync('index.html', text);
console.log('Modified index.html successfully.');
