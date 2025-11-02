/**
 * Calculate Words Per Minute (WPM)
 * Standard formula: (characters / 5) / minutes
 * 
 * @param {number} correctChars - Number of correctly typed characters
 * @param {number} incorrectChars - Number of incorrectly typed characters
 * @param {number} timeInMinutes - Time elapsed in minutes
 * @returns {number} - The calculated WPM
 */
function calculateWPM(correctChars, incorrectChars, timeInMinutes) {
  if (timeInMinutes === 0) return 0;
  
  // Standard calculation using 5 characters as the average word length
  const wpm = (correctChars / 5) / timeInMinutes;
  
  return Math.max(0, wpm); // Ensure WPM is never negative
}

/**
 * Calculate typing accuracy percentage
 * 
 * @param {number} correctChars - Number of correctly typed characters
 * @param {number} incorrectChars - Number of incorrectly typed characters
 * @returns {number} - The calculated accuracy as a percentage
 */
function calculateAccuracy(correctChars, incorrectChars) {
  const totalChars = correctChars + incorrectChars;
  if (totalChars === 0) return 100; // No characters typed yet
  
  const accuracy = (correctChars / totalChars) * 100;
  
  return Math.max(0, accuracy); // Ensure accuracy is never negative
}

export { calculateWPM, calculateAccuracy };