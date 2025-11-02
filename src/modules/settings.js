import { getSetting, saveSetting } from './storage.js';

function setupSettings() {
  // DOM elements
  const settingsToggle = document.getElementById('settings-toggle');
  const settingsModal = document.getElementById('settings-modal');
  const closeSettings = document.getElementById('close-settings');
  
  const themeSelect = document.getElementById('theme-select');
  const caretStyle = document.getElementById('caret-style');
  const difficulty = document.getElementById('difficulty');
  const showLiveWpm = document.getElementById('show-live-wpm');
  const showLiveAccuracy = document.getElementById('show-live-accuracy');
  
  // Load saved settings
  loadSettings();

  // Event listeners for settings modal
  settingsToggle.addEventListener('click', () => {
    settingsModal.classList.remove('hidden');
    settingsModal.classList.add('visible');
  });
  
  closeSettings.addEventListener('click', () => {
    settingsModal.classList.remove('visible');
    setTimeout(() => {
      settingsModal.classList.add('hidden');
    }, 300);
  });
  
  // Handle clicks outside the settings content to close
  settingsModal.addEventListener('click', (e) => {
    if (e.target === settingsModal) {
      closeSettings.click();
    }
  });
  
  // Event listeners for settings changes
  themeSelect.addEventListener('change', () => {
    const theme = themeSelect.value;
    saveSetting('theme', theme);
    applyTheme(theme);
  });
  
  caretStyle.addEventListener('change', () => {
    const style = caretStyle.value;
    saveSetting('caretStyle', style);
    applyCaretStyle(style);
  });
  
  difficulty.addEventListener('change', () => {
    saveSetting('difficulty', difficulty.value);
  });
  
  document.getElementById('show-live-wpm').addEventListener('change', (e) => {
    const isChecked = e.target.checked;
    toggleMetricVisibility('wpm', isChecked);
  });

  document.getElementById('show-live-accuracy').addEventListener('change', (e) => {
    const isChecked = e.target.checked;
    toggleMetricVisibility('accuracy', isChecked);
  });
}

function loadSettings() {
  // Load theme
  const theme = getSetting('theme', 'dark');
  document.getElementById('theme-select').value = theme;
  applyTheme(theme);
  
  // Load caret style
  const caretStyle = getSetting('caretStyle', 'line');
  document.getElementById('caret-style').value = caretStyle;
  applyCaretStyle(caretStyle);
  
  // Load difficulty
  const difficulty = getSetting('difficulty', 'normal');
  document.getElementById('difficulty').value = difficulty;
  
  // Load metric visibility settings
  const showLiveWpm = getSetting('showLiveWpm', true);
  document.getElementById('show-live-wpm').checked = showLiveWpm;
  toggleMetricVisibility('wpm', showLiveWpm);
  
  const showLiveAccuracy = getSetting('showLiveAccuracy', true);
  document.getElementById('show-live-accuracy').checked = showLiveAccuracy;
  toggleMetricVisibility('accuracy', showLiveAccuracy);
}

function applyTheme(theme) {
  if (theme === 'dark') {
    document.body.classList.add('dark-theme');
    document.body.classList.remove('light-theme');
    document.getElementById('theme-toggle').innerHTML = '<span class="icon">☀️</span>';
  } else {
    document.body.classList.add('light-theme');
    document.body.classList.remove('dark-theme');
    document.getElementById('theme-toggle').innerHTML = '<span class="icon">🌙</span>';
  }
}

function applyCaretStyle(style) {
  const caret = document.getElementById('caret');
  
  caret.classList.remove('line', 'block', 'underline');
  caret.classList.add(style);
}

function toggleMetricVisibility(metric, visible) {
  const metricContainer = document.querySelector(`.metric:has(#${metric})`);
  
  if (metricContainer) {
    if (visible) {
      metricContainer.style.display = '';
    } else {
      metricContainer.style.display = 'none';
    }
  }
}

export { setupSettings };