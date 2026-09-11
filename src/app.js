import { setupSettings } from './features/settings.js';
import { setupTheme } from './features/theme.js';
import { setupTypingTest } from './features/typing-test.js';

/**
 * Start each feature after the document structure is available.
 * Keeping startup in one place makes the application entry point easy to find
 * and prevents individual modules from owning global initialization order.
 */
function bootstrap() {
  setupTheme();
  setupSettings();
  setupTypingTest();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootstrap, { once: true });
} else {
  bootstrap();
}