const quotes = [
  { text: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
  { text: "Life is what happens when you're busy making other plans.", author: "John Lennon" },
  { text: "The future belongs to those who believe in the beauty of their dreams.", author: "Eleanor Roosevelt" },
  { text: "It does not matter how slowly you go as long as you do not stop.", author: "Confucius" },
  { text: "Success is not final, failure is not fatal: it is the courage to continue that counts.", author: "Winston Churchill" },
  { text: "The best way to predict the future is to create it.", author: "Peter Drucker" },
  { text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
  { text: "Your time is limited, so don't waste it living someone else's life.", author: "Steve Jobs" },
  { text: "In the middle of difficulty lies opportunity.", author: "Albert Einstein" },
  { text: "Simplicity is the soul of efficiency.", author: "Austin Freeman" },
  { text: "Do not wait to strike till the iron is hot, but make it hot by striking.", author: "William Butler Yeats" },
  { text: "Code is like humor. When you have to explain it, it's bad.", author: "Cory House" },
  { text: "First, solve the problem. Then, write the code.", author: "John Johnson" },
  { text: "Experience is the name everyone gives to their mistakes.", author: "Oscar Wilde" },
  { text: "The only limit to our realization of tomorrow is our doubts of today.", author: "Franklin D. Roosevelt" }
];

const backgrounds = [
  "linear-gradient(135deg, #0f172a, #1e293b)",
  "linear-gradient(135deg, #1e1b4b, #4c1d95)",
  "linear-gradient(135deg, #0c4a6e, #164e63)",
  "linear-gradient(135deg, #164e63, #134e4a)",
  "linear-gradient(135deg, #1c1917, #44403c)",
  "linear-gradient(135deg, #3b0764, #581c87)"
];

const quoteText = document.getElementById('quoteText');
const quoteAuthor = document.getElementById('quoteAuthor');
const newQuoteBtn = document.getElementById('newQuoteBtn');
const copyBtn = document.getElementById('copyBtn');
const tweetBtn = document.getElementById('tweetBtn');
const quoteCard = document.getElementById('quoteCard');

let currentQuote = quotes[0];

function showRandomQuote() {
  let next;
  do {
    next = quotes[Math.floor(Math.random() * quotes.length)];
  } while (quotes.length > 1 && next.text === currentQuote.text);

  currentQuote = next;

  quoteCard.style.opacity = 0;
  setTimeout(() => {
    quoteText.textContent = currentQuote.text;
    quoteAuthor.textContent = `— ${currentQuote.author}`;
    document.body.style.background = backgrounds[Math.floor(Math.random() * backgrounds.length)];
    updateTweetLink();
    quoteCard.style.opacity = 1;
  }, 150);
}

function updateTweetLink() {
  const tweetText = encodeURIComponent(`"${currentQuote.text}" — ${currentQuote.author}`);
  tweetBtn.href = `https://twitter.com/intent/tweet?text=${tweetText}`;
}

function copyQuote() {
  const text = `"${currentQuote.text}" — ${currentQuote.author}`;
  navigator.clipboard.writeText(text).then(() => {
    let msg = document.querySelector('.copied-msg');
    if (!msg) {
      msg = document.createElement('div');
      msg.className = 'copied-msg';
      msg.textContent = 'Quote copied to clipboard!';
      document.body.appendChild(msg);
    }
    msg.classList.add('show');
    setTimeout(() => msg.classList.remove('show'), 1500);
  });
}

newQuoteBtn.addEventListener('click', showRandomQuote);
copyBtn.addEventListener('click', copyQuote);
quoteCard.style.transition = 'opacity 0.15s ease';

// Init
showRandomQuote();
