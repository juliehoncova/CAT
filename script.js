const fortunes = [
  {
    text: 'The penguin says: today you will have the courage to take a step you have been postponing.',
    image: './images/penguin-1.svg'
  },
  {
    text: 'The penguin whispers: great happiness often hides in small joys.',
    image: './images/penguin-2.svg'
  },
  {
    text: 'The penguin believes: even from cold moments, warm connections can grow.',
    image: './images/penguin-3.svg'
  },
  {
    text: 'The penguin says: someone close to you has a lovely surprise waiting today.',
    image: './images/penguin-1.svg'
  },
  {
    text: 'The penguin thinks: if you trust your own pace, everything will flow more easily.',
    image: './images/penguin-2.svg'
  },
  {
    text: 'The penguin announces: one sincere smile today can brighten your whole day.',
    image: './images/penguin-3.svg'
  }
];

const speechBubble = document.getElementById('speechBubble');
const fortuneButton = document.getElementById('fortuneButton');
const fortuneImage = document.getElementById('fortuneImage');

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

fortuneButton.addEventListener('click', tellFortune);
