import { getSetting, saveSetting } from '../services/storage.js';

function setupTheme() {
  const themeToggle = document.getElementById('theme-toggle');
  
  // Load theme from localStorage or use default
  const currentTheme = getSetting('theme', 'dark');
  applyTheme(currentTheme);
  
  // Toggle theme on button click
  themeToggle.addEventListener('click', toggleTheme);
}

function toggleTheme() {
  const currentTheme = getSetting('theme', 'dark');
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
  
  saveSetting('theme', newTheme);
  applyTheme(newTheme);
  
  // Update select in settings if open
  const themeSelect = document.getElementById('theme-select');
  if (themeSelect) {
    themeSelect.value = newTheme;
  }
}

function applyTheme(theme) {
  const themeToggle = document.getElementById('theme-toggle');
  
  if (theme === 'dark') {
    document.body.classList.add('dark-theme');
    document.body.classList.remove('light-theme');
    themeToggle.innerHTML = '<span class="icon">☀️</span>';
  } else {
    document.body.classList.add('light-theme');
    document.body.classList.remove('dark-theme');
    themeToggle.innerHTML = '<span class="icon">🌙</span>';
  }
}

export { setupTheme };