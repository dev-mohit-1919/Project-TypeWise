import { setupTypingTest } from './modules/typingTest.js';
import { setupSettings } from './modules/settings.js';
import { setupTheme } from './modules/theme.js';

console.log('Type Wise');

// Initialize theme
setupTheme();

// Initialize settings
setupSettings();

// Initialize typing test
setupTypingTest();

// Setup global event listeners
document.addEventListener('DOMContentLoaded', () => {
  console.log('Type Wise is ready!');
});