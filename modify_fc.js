const fs = require('fs');
let text = fs.readFileSync('index.html', 'utf8');

// Insert <script src="flashcards.js"></script> after <script src="questions.js"></script>
if (!text.includes('flashcards.js')) {
    text = text.replace(
        '<script src="questions.js"></script>',
        '<script src="questions.js"></script>\n<script src="flashcards.js"></script>'
    );
}

// Remove the FC array declaration completely
text = text.replace(/\/\/ ═══════════════════════════════════════════════════\r?\n\/\/ FLASHCARDS[\s\S]*?];\r?\n/, '');

fs.writeFileSync('index.html', text);
console.log('Modified index.html successfully.');
