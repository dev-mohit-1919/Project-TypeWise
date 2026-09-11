/** Calculate gross WPM using the standard five-characters-per-word formula. */
function calculateWPM(correctChars, timeInMinutes) {
  if (timeInMinutes === 0) return 0;
  
  // Standard calculation using 5 characters as the average word length
  const wpm = (correctChars / 5) / timeInMinutes;
  
  return Math.max(0, wpm); // Ensure WPM is never negative
}

/** Calculate the percentage of typed characters that were correct. */
function calculateAccuracy(correctChars, incorrectChars) {
  const totalChars = correctChars + incorrectChars;
  if (totalChars === 0) return 100; // No characters typed yet
  
  const accuracy = (correctChars / totalChars) * 100;
  
  return Math.max(0, accuracy); // Ensure accuracy is never negative
}

export { calculateWPM, calculateAccuracy };