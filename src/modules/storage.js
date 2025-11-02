// Constants
const STORAGE_KEY = 'typewise_history';
const MAX_HISTORY_ITEMS = 100;

/**
 * Save a test result to localStorage
 * 
 * @param {Object} result - The test result to save
 */
function saveResult(result) {
  // Get existing history
  const history = getHistory();
  
  // Add new result
  history.push(result);
  
  // Limit the history size
  if (history.length > MAX_HISTORY_ITEMS) {
    history.shift(); // Remove the oldest item
  }
  
  // Save back to localStorage
  localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
}

/**
 * Get the test history from localStorage
 * 
 * @returns {Array} - Array of test results
 */
function getHistory() {
  const historyJson = localStorage.getItem(STORAGE_KEY);
  return historyJson ? JSON.parse(historyJson) : [];
}

/**
 * Clear all test history from localStorage
 */
function clearHistory() {
  localStorage.removeItem(STORAGE_KEY);
}

/**
 * Get a specific setting from localStorage
 * 
 * @param {string} key - The setting key
 * @param {*} defaultValue - Default value if setting doesn't exist
 * @returns {*} - The setting value
 */
function getSetting(key, defaultValue) {
  const value = localStorage.getItem(`setting_${key}`);
  return value !== null ? JSON.parse(value) : defaultValue;
}

/**
 * Save a setting to localStorage
 * 
 * @param {string} key - The setting key
 * @param {*} value - The setting value
 */
function saveSetting(key, value) {
  localStorage.setItem(`setting_${key}`, JSON.stringify(value));
}

export { saveResult, getHistory, clearHistory, getSetting, saveSetting };