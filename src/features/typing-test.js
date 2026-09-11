import { getRandomWords } from '../data/word-bank.js';
import { calculateWPM, calculateAccuracy } from '../services/statistics.js';
import { saveResult, getHistory } from '../services/storage.js';

let words = [];
let currentWordArray = [];
let completedWords = [];
let currentWordIndex = 0;
let currentLetterIndex = 0;
let startTime = null;
let testTime = 30; // Default test time in seconds
let testType = 'words'; // Default test type
let testActive = false;
let timerInterval = null;
let elapsedTime = 0;
let correctChars = 0;
let incorrectChars = 0;
let totalChars = 0;

// DOM elements
let wordsDisplay;
let typingInput;
let caretElement;
let wpmElement;
let accuracyElement;
let timeElement;
let testContainer;
let resultsContainer;
let resultWPM;
let resultAccuracy;
let resultCharacters;
let resultTime;
let historyList;
let historyChart;
let restartButton;
let newTestButton;

function setupTypingTest() {
  // Get DOM elements
  wordsDisplay = document.getElementById('words-display');
  typingInput = document.getElementById('typing-input');
  caretElement = document.getElementById('caret');
  wpmElement = document.getElementById('wpm');
  accuracyElement = document.getElementById('accuracy');
  timeElement = document.getElementById('time');
  testContainer = document.querySelector('.test-container');
  resultsContainer = document.getElementById('results');
  resultWPM = document.getElementById('result-wpm');
  resultAccuracy = document.getElementById('result-accuracy');
  resultCharacters = document.getElementById('result-characters');
  resultTime = document.getElementById('result-time');
  historyList = document.getElementById('history-list');
  historyChart = document.getElementById('history-chart');
  restartButton = document.getElementById('restart-button');
  newTestButton = document.getElementById('new-test-button');
  
  // Initialize test
  initTest();
  
  // Setup event listeners
  document.addEventListener('keydown', handleKeyDown);
  typingInput.addEventListener('input', handleInput);
  restartButton.addEventListener('click', restartTest);
  newTestButton.addEventListener('click', restartTest);
  
  // Test options event listeners
  const timeButtons = document.querySelectorAll('.option-button[data-time]');
  timeButtons.forEach(button => {
    button.addEventListener('click', function() {
      timeButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');
      testTime = parseInt(button.dataset.time);
      restartTest();
    });
  });
  
  const typeButtons = document.querySelectorAll('.option-button[data-type]');
  typeButtons.forEach(button => {
    button.addEventListener('click', function() {
      typeButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');
      testType = button.dataset.type;
      restartTest();
    });
  });
  
  // Focus on the typing input when clicking the words display
  wordsDisplay.addEventListener('click', () => {
    typingInput.focus();
  });
}

function initTest() {
  // Generate random words for the test
  words = getRandomWords(100, testType);
  
  // Reset variables
  currentWordIndex = 0;
  currentLetterIndex = 0;
  completedWords = [];
  startTime = null;
  testActive = false;
  elapsedTime = 0;
  correctChars = 0;
  incorrectChars = 0;
  totalChars = 0;
  
  // Reset the UI
  updateWordDisplay();
  updateCaret();
  
  // Show test container, hide results
  testContainer.classList.remove('hidden');
  resultsContainer.classList.add('hidden');
  
  // Set default metrics
  wpmElement.textContent = '0';
  accuracyElement.textContent = '0%';
  timeElement.textContent = testTime + 's';
  
  // Focus on the typing input
  typingInput.value = '';
  typingInput.focus();
  
  // Clear any existing timer
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
}

function updateWordDisplay() {
  // Clear the display before rendering the current prompt state.
  wordsDisplay.innerHTML = '';
  typingInput.maxLength = words[currentWordIndex]?.length ?? 0;
  
  // Create elements for each word and letter
  words.forEach((word, wordIndex) => {

    const wordElement = document.createElement('div');
    wordElement.className = 'word';
    wordElement.dataset.index = wordIndex;
    if (wordIndex < currentWordIndex) {
      wordElement.style.color = 'red';
    }

    if( currentWordArray.includes(wordIndex)) {
      wordElement.style.color = "green";
    }
    
    // Split word into letters
    [...word].forEach((letter, letterIndex) => {
      const letterElement = document.createElement('span');
      letterElement.className = 'letter';
      letterElement.dataset.index = letterIndex;
      letterElement.textContent = letter;
      
      // Add classes based on current state
      if (wordIndex === currentWordIndex) {
        if (letterIndex === currentLetterIndex) {
          letterElement.classList.add('current');
        }
      }
      
      wordElement.appendChild(letterElement);
    });
    
    wordsDisplay.appendChild(wordElement);
  });
}

function updateCaret() {
  if (currentWordIndex >= words.length) return;
  
  const currentWord = document.querySelector(`.word[data-index="${currentWordIndex}"]`);
  if (!currentWord) return;
  
  let caretLeft, caretTop;
  
  if (currentLetterIndex <= words[currentWordIndex].length) {
    let targetElement;
    
    if (currentLetterIndex >= words[currentWordIndex].length) {
      // Position after the last letter
      targetElement = currentWord.querySelector(`.letter[data-index="${words[currentWordIndex].length - 1}"]`);
      if (targetElement) {
        const rect = targetElement.getBoundingClientRect();
        caretLeft = rect.right - wordsDisplay.getBoundingClientRect().left + 12;
        caretTop = rect.top - wordsDisplay.getBoundingClientRect().top + 22;
      }
    } else {
      // Position before the current letter
      targetElement = currentWord.querySelector(`.letter[data-index="${currentLetterIndex}"]`);
      if (targetElement) {
        const rect = targetElement.getBoundingClientRect();
        caretLeft = rect.left - wordsDisplay.getBoundingClientRect().left + 12;
        caretTop = rect.top - wordsDisplay.getBoundingClientRect().top + 22;
      }
    }
    
    if (targetElement) {
      caretElement.style.left = `${caretLeft}px`;
      caretElement.style.top = `${caretTop}px`;
      caretElement.style.height = `${targetElement.offsetHeight}px`;
      caretElement.classList.add('visible');
    }
  }
}

function handleKeyDown(e) {
  if (!testActive && e.key !== 'Tab') {
    startTest();
  }

  if (e.key === 'Backspace' && typingInput.value === '' && currentWordIndex > 0) {
    e.preventDefault();
    restorePreviousWord();
    return;
  }
  
  // Handle space key
  if (e.key === ' ') {
    e.preventDefault(); // Prevent page scrolling
    
    // Space submits the current word, including incomplete or incorrect input.
    processWord(typingInput.value);
  }
}

function handleInput(e) {
  if (!testActive) return;
  
  const inputValue = e.target.value;
  
  // Update current letter index
  currentLetterIndex = inputValue.length;
  // Update the display
  updateWordDisplay();
  updateLetterClasses(inputValue);
  updateCaret();
  updateMetrics();
}

function processWord(typedWord) {
  // Update character statistics
  const correctWord = words[currentWordIndex];
  updateCharStats(typedWord, correctWord);
  completedWords.push({ typedWord, correctWord });
  
  // Move to next word
  currentWordIndex++;
  currentLetterIndex = 0;
  typingInput.value = '';
  
  // Check if we've reached the end of the test
  if (currentWordIndex >= words.length) {
    endTest();
    return;
  }
  
  // Update display for the next word
  updateWordDisplay();
  updateCaret();
  updateMetrics();
}

function updateLetterClasses(inputValue) {
  if (currentWordIndex >= words.length) return;
  
  const currentWord = document.querySelector(`.word[data-index="${currentWordIndex}"]`);
  if (!currentWord) return;
  
  const currentWordText = words[currentWordIndex];
  const letters = currentWord.querySelectorAll('.letter');
  
  // Clear current class from all letters
  letters.forEach(letter => letter.classList.remove('current'));
  
  // Add classes based on input
  for (let i = 0; i < Math.max(inputValue.length, currentWordText.length); i++) {
    
    const letter = letters[i];

    if (!letter) continue;

    if (i === inputValue.length) {
      letter.classList.add('current');
    } else if (i < inputValue.length) {
      if (inputValue[i] === currentWordText[i]) {
        letter.classList.add('correct');
        letter.classList.remove('incorrect');
      } else {
        letter.classList.add('incorrect');
        letter.classList.remove('correct');
      }
    }
  }

  if (inputValue == currentWordText) {
    currentWordArray.push(currentWordIndex);
  }
}

function updateCharStats(typedWord, correctWord, direction = 1) {
  for (let i = 0; i < Math.max(typedWord.length, correctWord.length); i++) {
    totalChars += direction;
    
    if (i < typedWord.length && i < correctWord.length) {
      if (typedWord[i] === correctWord[i]) {
        correctChars += direction;
      } else {
        incorrectChars += direction;
      }
    } else {
      // Extra or missing characters
      incorrectChars += direction;
    }
  }
}

function restorePreviousWord() {
  const completedWord = completedWords.pop();
  if (!completedWord) return;

  updateCharStats(completedWord.typedWord, completedWord.correctWord, -1);
  currentWordIndex--;
  currentLetterIndex = completedWord.typedWord.length;
  currentWordArray = currentWordArray.filter(index => index !== currentWordIndex);
  typingInput.value = completedWord.typedWord;

  updateWordDisplay();
  updateLetterClasses(completedWord.typedWord);
  updateCaret();
  updateMetrics();
}

function startTest() {
  if (testActive) return;
  
  // Set the start time
  startTime = new Date();
  testActive = true;
  
  // Show the caret
  caretElement.classList.add('visible');
  
  // Start the timer
  timerInterval = setInterval(() => {
    const currentTime = new Date();
    elapsedTime = Math.floor((currentTime - startTime) / 1000);
    const remainingTime = Math.max(0, testTime - elapsedTime);
    
    timeElement.textContent = remainingTime + 's';
    
    if (remainingTime <= 0) {
      endTest();
    }
    
    updateMetrics();
  }, 1000);
}

function updateMetrics() {
  if (!testActive) return;
  
  const currentTime = new Date();
  const elapsedTimeMinutes = (currentTime - startTime) / 60000; // Convert to minutes
  
  // Calculate WPM
  const wpm = calculateWPM(correctChars, elapsedTimeMinutes);
  wpmElement.textContent = Math.round(wpm);
  
  // Calculate accuracy
  const accuracy = calculateAccuracy(correctChars, incorrectChars);
  accuracyElement.textContent = Math.round(accuracy) + '%';
}

function endTest() {
  testActive = false;
  
  // Clear the timer
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
  
  // Capture completion time even when the test ends between timer ticks.
  if (startTime) {
    elapsedTime = Math.floor((Date.now() - startTime.getTime()) / 1000);
  }

  // Calculate final metrics
  const finalTime = Math.min(elapsedTime, testTime);
  const finalTimeMinutes = finalTime / 60;
  const finalWPM = calculateWPM(correctChars, finalTimeMinutes);
  const finalAccuracy = calculateAccuracy(correctChars, incorrectChars);
  
  // Save the result
  saveResult({
    wpm: finalWPM,
    accuracy: finalAccuracy,
    characters: {
      correct: correctChars,
      incorrect: incorrectChars,
      total: totalChars
    },
    time: finalTime,
    date: new Date().toISOString()
  });
  
  // Display the results
  displayResults(finalWPM, finalAccuracy);
}

function displayResults(wpm, accuracy) {
  // Hide test container, show results
  testContainer.classList.add('hidden');
  resultsContainer.classList.remove('hidden');
  
  // Update the results
  resultWPM.textContent = Math.round(wpm);
  resultAccuracy.textContent = Math.round(accuracy) + '%';
  resultCharacters.textContent = `${correctChars}/${totalChars}`;
  resultTime.textContent = elapsedTime + 's';
  
  // Display history
  displayHistory();
}

function displayHistory() {
  const history = getHistory();
  historyList.innerHTML = '';
  
  if (history.length === 0) {
    historyList.innerHTML = '<div class="history-item">No history available</div>';
    return;
  }
  
  // Sort by date (newest first)
  history.sort((a, b) => new Date(b.date) - new Date(a.date));
  
  // Display the history items
  history.slice(0, 10).forEach((item, index) => {
    const historyItem = document.createElement('div');
    historyItem.className = 'history-item';

    [
      `#${index + 1}`,
      `${Math.round(item.wpm)} WPM`,
      `${Math.round(item.accuracy)}%`,
      new Date(item.date).toLocaleString()
    ].forEach((value) => {
      const detail = document.createElement('div');
      detail.textContent = value;
      historyItem.appendChild(detail);
    });

    historyList.appendChild(historyItem);
  });
  
  // Create a simple chart
  displayHistoryChart(history.slice(0, 10).reverse());
}

function displayHistoryChart(history) {
  // Simple ASCII chart for now
  historyChart.innerHTML = '';
  
  if (history.length === 0) return;
  
  // Create a very simple chart
  const chartContainer = document.createElement('div');
  chartContainer.style.display = 'flex';
  chartContainer.style.alignItems = 'flex-end';
  chartContainer.style.height = '100%';
  chartContainer.style.gap = '4px';
  
  // Get max WPM for scaling
  const maxWPM = Math.max(...history.map(item => item.wpm));
  
  history.forEach(item => {
    const bar = document.createElement('div');
    const height = (item.wpm / maxWPM) * 100;
    
    bar.style.height = `${height}%`;
    bar.style.backgroundColor = 'var(--primary)';
    bar.style.flex = '1';
    bar.style.borderRadius = '2px';
    bar.style.minWidth = '20px';
    bar.style.position = 'relative';
    
    // Tooltip with WPM value
    bar.title = `${Math.round(item.wpm)} WPM`;
    
    chartContainer.appendChild(bar);
  });
  
  historyChart.appendChild(chartContainer);
}

function restartTest() {
  currentWordArray = [];
  initTest();
}

export { setupTypingTest };