const fs = require('fs');

// 1. Extract ALL_Q from index.html
const indexContent = fs.readFileSync('index.html', 'utf8');
const match = indexContent.match(/const ALL_Q\s*=\s*\[([\s\S]*?)\];/);
if (!match) {
  console.error("Could not find ALL_Q in index.html");
  process.exit(1);
}

// Evaluate the string to get the original array
// (Using eval here because it's a controlled local file and contains just an object array)
let ALL_Q = [];
eval(`ALL_Q = [${match[1]}];`);

console.log(`Extracted ${ALL_Q.length} original questions.`);

let idCounter = 1000;

const makeQ = (t, q, o, a, e, tip, pyq=false) => {
  // Shuffle options to make sure correct answer is not always the same index
  let originalCorrect = o[a];
  // Simple shuffle
  let options = [...o];
  for (let i = options.length - 1; i > 0; i--) {
    let j = Math.floor(Math.random() * (i + 1));
    [options[i], options[j]] = [options[j], options[i]];
  }
  let correctIndex = options.indexOf(originalCorrect);
  
  ALL_Q.push({ id: `${t.charAt(0)}${idCounter++}`, t, pyq, q, o: options, a: correctIndex, e, tip });
};

// Target: 500 total per category.
const getCount = (cat) => ALL_Q.filter(q => q.t === cat).length;

// 1. GENERATE QUANT (up to 500)
while (getCount('quant') < 500) {
  let type = Math.floor(Math.random() * 4);
  if (type === 0) { // Speed
    let speed = 40 + Math.floor(Math.random() * 60);
    let time = 2 + Math.floor(Math.random() * 8);
    let dist = speed * time;
    makeQ('quant', `A car travels at ${speed} km/hr for ${time} hours. What is the total distance covered?`, 
      [`${dist - 20} km`, `${dist + 20} km`, `${dist} km`, `${dist + 50} km`], 2, 
      `Distance = Speed × Time = ${speed} × ${time} = ${dist} km.`, `D = S × T`);
  } else if (type === 1) { // SI
    let p = 1000 + Math.floor(Math.random() * 9000);
    let r = 5 + Math.floor(Math.random() * 10);
    let t = 2 + Math.floor(Math.random() * 4);
    let si = Math.floor((p * r * t) / 100);
    makeQ('quant', `Find the simple interest on ₹${p} at ${r}% p.a. for ${t} years.`, 
      [`₹${si}`, `₹${si + 100}`, `₹${si - 50}`, `₹${si * 2}`], 0, 
      `SI = (P×R×T)/100 = (${p}×${r}×${t})/100 = ${si}.`, `SI = PRT/100`);
  } else if (type === 2) { // Time & Work
    let a = 10 + Math.floor(Math.random() * 10);
    let b = 15 + Math.floor(Math.random() * 15);
    let combined = (a * b) / (a + b);
    makeQ('quant', `A can do a piece of work in ${a} days and B can do it in ${b} days. How many days will they take to complete it together?`, 
      [`${combined.toFixed(2)} days`, `${(combined + 2).toFixed(2)} days`, `${(a + b).toFixed(2)} days`, `${Math.abs(a - b).toFixed(2)} days`], 0, 
      `Combined rate = 1/${a} + 1/${b}. Time = (A×B)/(A+B).`, `Time = AB/(A+B)`);
  } else { // Profit
    let p = 100 + Math.floor(Math.random() * 900);
    let profit = 10 + Math.floor(Math.random() * 40);
    let sp = Math.floor(p + (p * profit / 100));
    makeQ('quant', `If the cost price is ₹${p} and profit is ${profit}%, find the selling price.`, 
      [`₹${sp}`, `₹${sp + 10}`, `₹${sp - p}`, `₹${p + profit}`], 0, 
      `SP = CP + Profit = ${p} + (${profit}% of ${p}) = ${sp}.`, `SP = CP(1 + Profit%)`);
  }
}

// 2. GENERATE REASONING (up to 500)
const directions = ['North', 'South', 'East', 'West'];
const opposite = {'North':'South', 'South':'North', 'East':'West', 'West':'East'};
while (getCount('reasoning') < 500) {
  let type = Math.floor(Math.random() * 2);
  if (type === 0) { // Directions
    let d1 = directions[Math.floor(Math.random() * 4)];
    let dist1 = 10 + Math.floor(Math.random() * 40);
    makeQ('reasoning', `A person walks ${dist1}m towards ${d1}, then turns back and walks ${dist1}m. Where is he from the start?`, 
      ['At the starting point', `20m ${d1}`, `10m ${opposite[d1]}`, 'Cannot be determined'], 0, 
      `He walked forward and came back the exact same distance. Net displacement is 0.`, `Draw the path!`);
  } else { // Series
    let start = 2 + Math.floor(Math.random() * 10);
    let diff = 2 + Math.floor(Math.random() * 5);
    let s = [start, start + diff, start + 2 * diff, start + 3 * diff, start + 4 * diff];
    makeQ('reasoning', `Find the next number in the series: ${s[0]}, ${s[1]}, ${s[2]}, ${s[3]}, ?`, 
      [`${s[4]}`, `${s[4] + 1}`, `${s[4] + diff}`, `${s[4] - 1}`], 0, 
      `The difference between consecutive terms is ${diff}. ${s[3]} + ${diff} = ${s[4]}.`, `Find the common difference!`);
  }
}

// 3. GENERATE ENGLISH (up to 500)
const words = [
  { w: "Benevolent", s: "Kind", a: "Cruel" }, { w: "Abundant", s: "Plentiful", a: "Scarce" },
  { w: "Candid", s: "Honest", a: "Deceptive" }, { w: "Diligent", s: "Hardworking", a: "Lazy" },
  { w: "Eloquent", s: "Articulate", a: "Inarticulate" }, { w: "Frugal", s: "Thrifty", a: "Extravagant" },
  { w: "Garrulous", s: "Talkative", a: "Silent" }, { w: "Lucid", s: "Clear", a: "Confusing" },
  { w: "Mitigate", s: "Alleviate", a: "Aggravate" }, { w: "Obscure", s: "Unclear", a: "Prominent" }
];
while (getCount('english') < 500) {
  let pair = words[Math.floor(Math.random() * words.length)];
  let isSynonym = Math.random() > 0.5;
  if (isSynonym) {
    makeQ('english', `Choose the correct synonym for "${pair.w.toUpperCase()}":`, 
      [pair.s, pair.a, 'Random', 'Irrelevant'], 0, 
      `${pair.w} means ${pair.s.toLowerCase()}.`, `Vocab: Learn roots!`);
  } else {
    makeQ('english', `Choose the correct antonym for "${pair.w.toUpperCase()}":`, 
      [pair.a, pair.s, 'Random', 'Irrelevant'], 0, 
      `The opposite of ${pair.w} is ${pair.a.toLowerCase()}.`, `Vocab: Learn roots!`);
  }
}

// 4. GENERATE COMPUTER (up to 500)
const compFacts = [
  { q: "What does CPU stand for?", a: "Central Processing Unit", w: ["Computer Personal Unit", "Central Program Unit", "Core Processing Unit"] },
  { q: "What is the brain of the computer?", a: "CPU", w: ["RAM", "Hard Disk", "Monitor"] },
  { q: "Which memory is volatile?", a: "RAM", w: ["ROM", "Hard Disk", "Flash Drive"] },
  { q: "What does HTTP stand for?", a: "HyperText Transfer Protocol", w: ["HighText Transfer Protocol", "HyperText Transmission Protocol", "Hyper Transfer Text Protocol"] },
  { q: "Which of these is an input device?", a: "Keyboard", w: ["Monitor", "Printer", "Speaker"] }
];
while (getCount('computer') < 500) {
  let fact = compFacts[Math.floor(Math.random() * compFacts.length)];
  makeQ('computer', fact.q, [fact.a, fact.w[0], fact.w[1], fact.w[2]], 0, `The correct answer is ${fact.a}.`, `Memorize computer basics!`);
}

// 5. GENERATE GK (up to 500)
const gkFacts = [
  { q: "What is the capital of India?", a: "New Delhi", w: ["Mumbai", "Kolkata", "Chennai"] },
  { q: "Who is known as the Iron Man of India?", a: "Sardar Patel", w: ["Gandhi", "Nehru", "Bose"] },
  { q: "What is the currency of Japan?", a: "Yen", w: ["Yuan", "Dollar", "Euro"] },
  { q: "Which is the largest ocean?", a: "Pacific Ocean", w: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean"] },
  { q: "In which year did India gain independence?", a: "1947", w: ["1950", "1945", "1935"] }
];
while (getCount('gk') < 500) {
  let fact = gkFacts[Math.floor(Math.random() * gkFacts.length)];
  makeQ('gk', fact.q, [fact.a, fact.w[0], fact.w[1], fact.w[2]], 0, `The correct answer is ${fact.a}.`, `Stay updated with current affairs!`);
}

const fileContent = "const ALL_Q = " + JSON.stringify(ALL_Q, null, 2) + ";";
fs.writeFileSync('questions.js', fileContent);
console.log('Successfully generated ' + ALL_Q.length + ' questions!');
