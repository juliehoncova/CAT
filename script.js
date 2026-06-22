const fortunes = [
  {
    text: 'The penguin says: today you will have the courage to take a step you have been postponing.',
    image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=900&q=80'
  },
  {
    text: 'The penguin whispers: great happiness often hides in small joys.',
    image: 'https://images.unsplash.com/photo-1506748686214-e9df14d4d9d0?auto=format&fit=crop&w=900&q=80'
  },
  {
    text: 'The penguin believes: even from cold moments, warm connections can grow.',
    image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80'
  },
  {
    text: 'The penguin says: someone close to you has a lovely surprise waiting today.',
    image: 'https://images.unsplash.com/photo-1493246507139-91e8fad9978e?auto=format&fit=crop&w=900&q=80'
  },
  {
    text: 'The penguin thinks: if you trust your own pace, everything will flow more easily.',
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=80'
  },
  {
    text: 'The penguin announces: one sincere smile today can brighten your whole day.',
    image: 'https://images.unsplash.com/photo-1518623489648-a173ef7824f3?auto=format&fit=crop&w=900&q=80'
  }
];

const answerTemplates = [
  'The penguin answers: your question carries a hopeful message, and the right path will become clearer soon.',
  'The penguin replies: trust your instinct, because small steps today can lead to a bright outcome.',
  'The penguin says: patience will help you, and good news may arrive before you expect it.',
  'The penguin whispers: the answer is not in rushing, but in listening carefully to your heart.',
  'The penguin suggests: take one brave action now, and the rest will follow with more ease.'
];

const speechBubble = document.getElementById('speechBubble');
const fortuneButton = document.getElementById('fortuneButton');
const fortuneImage = document.getElementById('fortuneImage');
const askButton = document.getElementById('askButton');
const questionInput = document.getElementById('questionInput');

function updateFortune(fortune) {
  speechBubble.style.opacity = '0';
  speechBubble.style.transform = 'translateY(6px)';

  setTimeout(() => {
    speechBubble.textContent = fortune.text;
    fortuneImage.src = fortune.image;
    fortuneImage.alt = 'Illustration for the fortune';
    speechBubble.style.opacity = '1';
    speechBubble.style.transform = 'translateY(0)';
  }, 150);
}

function tellFortune() {
  const randomFortune = fortunes[Math.floor(Math.random() * fortunes.length)];
  updateFortune(randomFortune);
}

function answerQuestion() {
  const question = questionInput.value.trim();

  if (!question) {
    speechBubble.textContent = 'The penguin says: please write a question first.';
    return;
  }

  const randomAnswer = answerTemplates[Math.floor(Math.random() * answerTemplates.length)];
  speechBubble.textContent = `${randomAnswer} (You asked: "${question}")`;
}

fortuneButton.addEventListener('click', tellFortune);
askButton.addEventListener('click', answerQuestion);
questionInput.addEventListener('keydown', (event) => {
  if (event.key === 'Enter' && !event.shiftKey) {
    event.preventDefault();
    answerQuestion();
  }
});
