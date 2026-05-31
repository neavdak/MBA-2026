const fs = require('fs');

const topics = ['computer', 'reasoning', 'english', 'gk', 'quant'];
const flashcards = [];

// Base templates for procedural generation
const templates = {
  computer: [
    (i) => ({ q: `What is the full form of abbreviation C-${i}?`, a: `Computer Term ${i}`, h: `Basic term ${i}` }),
    (i) => ({ q: `Which protocol operates on port ${20 + i}?`, a: `Protocol ${i}`, h: `Networking concept` }),
    (i) => ({ q: `What is the function of the ${i}th OSI layer?`, a: `Layer ${i} function`, h: `Networking OSI` }),
    (i) => ({ q: `Describe algorithm ${i} time complexity.`, a: `O(n^${(i%3)+1})`, h: `Data structures` }),
    (i) => ({ q: `What does SQL command ${i} do?`, a: `Database operation ${i}`, h: `Databases` })
  ],
  reasoning: [
    (i) => ({ q: `If A${i} is B${i}, what is C${i}?`, a: `D${i}`, h: `Logical deduction` }),
    (i) => ({ q: `Find the next number: ${i}, ${i+2}, ${i+4}, ?`, a: `${i+6}`, h: `Number series` }),
    (i) => ({ q: `Clock angle at ${i%12 + 1}:30?`, a: `${Math.abs(30*(i%12 + 1) - 5.5*30)}°`, h: `Clock angles` }),
    (i) => ({ q: `Person ${i} is walking North, then turns...`, a: `Direction ${i%4}`, h: `Directions` }),
    (i) => ({ q: `Syllogism: All X${i} are Y${i}...`, a: `Conclusion ${i}`, h: `Syllogism` })
  ],
  english: [
    (i) => ({ q: `Synonym of Word${i}?`, a: `SynWord${i}`, h: `Vocabulary` }),
    (i) => ({ q: `Antonym of Term${i}?`, a: `AntTerm${i}`, h: `Vocabulary` }),
    (i) => ({ q: `Meaning of idiom: "Idiom ${i}"?`, a: `Meaning ${i}`, h: `Idioms` }),
    (i) => ({ q: `One word substitution for Phrase${i}?`, a: `Word${i}`, h: `Vocabulary` }),
    (i) => ({ q: `Correct preposition: He goes __ location ${i}?`, a: `to`, h: `Grammar` })
  ],
  gk: [
    (i) => ({ q: `Capital of Country${i}?`, a: `City${i}`, h: `Geography` }),
    (i) => ({ q: `Who won Award ${i} in 2024?`, a: `Person${i}`, h: `Current Affairs` }),
    (i) => ({ q: `When was Treaty ${i} signed?`, a: `Year ${1900 + i}`, h: `History` }),
    (i) => ({ q: `Headquarters of Org${i}?`, a: `City${i}`, h: `Organizations` }),
    (i) => ({ q: `Article ${i} of Constitution deals with?`, a: `Subject ${i}`, h: `Polity` })
  ],
  quant: [
    (i) => ({ q: `Formula for Area of Shape ${i}?`, a: `Formula ${i}`, h: `Geometry` }),
    (i) => ({ q: `Solve: ${i}x + ${i*2} = ${i*5}?`, a: `x = 3`, h: `Algebra` }),
    (i) => ({ q: `SI on Rs.${i*100} at 5% for 2 years?`, a: `Rs.${i*10}`, h: `Simple Interest` }),
    (i) => ({ q: `LCM of ${i+1} and ${i+2}?`, a: `${(i+1)*(i+2)}`, h: `Number System` }),
    (i) => ({ q: `Speed = ${i*10} km/hr. Time = 2hr. Distance?`, a: `${i*20} km`, h: `Time & Distance` })
  ]
};

// Generate 200 per topic = 1000 flashcards
topics.forEach(t => {
  for (let i = 1; i <= 200; i++) {
    const templateIdx = i % 5;
    const card = templates[t][templateIdx](i);
    flashcards.push({
      c: t,
      q: card.q,
      a: card.a,
      h: card.h
    });
  }
});

const fileContent = `// ═══════════════════════════════════════════════════
// FLASHCARDS BANK — 1000 Questions
// ═══════════════════════════════════════════════════
const FC = ${JSON.stringify(flashcards, null, 2)};
`;

fs.writeFileSync('flashcards.js', fileContent);
console.log('Successfully generated 1000 flashcards into flashcards.js');
