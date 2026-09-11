# TypeWise

TypeWise is a browser-based typing practice application built with plain HTML,
CSS, and JavaScript. It helps users improve typing speed and accuracy through
short timed exercises, immediate feedback, and a simple history of completed
tests.

The project has no framework, package manager, or build step. It is intentionally
small and uses native JavaScript modules so the code is easy to read and deploy
as a static website.

## Live Demo

[Open the TypeWise live demo](https://dev-mohit-tanwar.github.io/Project-TypeWise/)

## Features

### Typing practice

- Choose a 15, 30, or 60 second test.
- Practice common words, punctuation, or numbers.
- Type the current word and press **Space** to submit it.
- Use **Backspace** at the beginning of a word to return to the previous word
  and correct it.
- See the active caret and correct or incorrect character styling while typing.

### Feedback and history

- Live words per minute (WPM), accuracy, and remaining time.
- Final WPM, accuracy, character counts, and test duration.
- Recent results saved locally in the browser.
- A small WPM history chart generated from completed tests.

### Personalization

- Dark and light themes.
- Line, block, or underline caret styles.
- Independent toggles for live WPM and live accuracy.
- Responsive layout for desktop, tablet, and phone screens.

## Run Locally

Because TypeWise uses ES modules, open it through a local HTTP server instead
of opening `index.html` directly with a `file://` URL. Browser security rules
can block module imports when a page is opened directly from the filesystem.

From the project root, run:

```bash
python -m http.server 8000
```

Then open <http://localhost:8000>.

You can use another static server if Python is not installed. For example,
the VS Code Live Server extension also works.

## How The App Works

1. `index.html` provides the page structure, controls, typing area, results
   view, settings dialog, and the `src/app.js` module entry point.
2. `src/app.js` waits until the document is ready, then initializes the theme,
   settings, and typing-test features.
3. The typing-test feature creates a 100-word prompt from the selected mode.
4. The hidden input receives keyboard input while the visible word display is
   updated with feedback and caret positioning.
5. When Space submits a word, the test records correct and incorrect
   characters, updates the current position, and refreshes the metrics.
6. When the timer expires or the prompt ends, the result is saved and the
   results screen displays the latest history.

## Project Structure

```text
.
├── index.html                 # Page markup and application entry reference
├── assets/
│   └── logo.png               # Browser favicon and application logo
├── src/
│   ├── app.js                 # Application bootstrap and startup order
│   ├── data/
│   │   └── word-bank.js       # Word, punctuation, and number prompt sources
│   ├── features/
│   │   ├── settings.js        # Settings dialog and preference bindings
│   │   ├── theme.js           # Theme toggle and theme persistence
│   │   └── typing-test.js     # Test state, input, timer, metrics, and results
│   ├── services/
│   │   ├── statistics.js      # WPM and accuracy calculations
│   │   └── storage.js         # Safe localStorage access
│   └── styles/
│       └── main.css           # Theme, layout, component, and responsive styles
└── README.md
```

## Module Responsibilities

### `src/features/typing-test.js`

Owns the active test state: the generated words, current word, typed input,
timer, caret, character counters, result screen, and history rendering. It
delegates word generation, calculations, and persistence instead of placing
those responsibilities in the UI markup.

### `src/data/word-bank.js`

Contains the vocabulary for each practice mode. The regular vocabulary is
combined from common, extended, and advanced words. Punctuation and number
entries are added to that shared base pool for their respective modes. The
generator samples randomly and returns the requested number of entries.

### `src/services/statistics.js`

Contains DOM-independent calculations for WPM and accuracy. Keeping these
functions separate makes the formulas easier to review and test.

### `src/services/storage.js`

Centralizes browser storage. Test results use the `typewise_history` key, while
preferences use keys in the form `setting_<name>`. Invalid saved JSON falls
back to safe defaults instead of preventing the app from starting.

### `src/features/settings.js` and `src/features/theme.js`

Connect the settings dialog and theme toggle to the DOM, apply changes
immediately, and persist the selected preferences through the storage service.

## Stored Data

TypeWise does not use a server or account system. Data stays in the browser's
local storage:

- `typewise_history`: completed test results, limited to the most recent 100.
- `setting_theme`: selected dark or light theme.
- `setting_caretStyle`: selected caret style.
- `setting_showLiveWpm`: live WPM visibility preference.
- `setting_showLiveAccuracy`: live accuracy visibility preference.

Clearing the browser's site data will clear these preferences and test results.

## Extending The Project

### Add more words

Add entries to the appropriate source array in
`src/data/word-bank.js`. Keep entries as strings and avoid duplicates where
possible; the shared base pool is deduplicated before prompts are generated.

### Add a new test mode

1. Add a new mode button in `index.html` with a unique `data-type` value.
2. Add a matching source or selection branch in `getRandomWords()`.
3. Confirm the mode still returns enough entries for a full test.
4. Test both desktop and mobile layouts.

### Add a setting

Add the control to the settings modal, load its default in `settings.js`, save
changes through `storage.js`, and apply the behavior where it is consumed. A
setting should affect a real feature; avoid adding controls that only store a
value without changing the application.

## Development Checklist

Before submitting a change:

1. Serve the project locally with `python -m http.server 8000`.
2. Test a normal, punctuation, and numbers exercise.
3. Check Space submission and Backspace correction.
4. Check both themes and the settings dialog.
5. Test a narrow phone viewport for clipped content or horizontal scrolling.
6. Run `node --check` on changed JavaScript files.
7. Review `git diff` and make sure no unrelated files changed.

## Contributing

Bug reports, issues, and pull requests are welcome. Include the browser,
viewport, reproduction steps, and expected behavior when reporting a bug.
For feature changes, explain the user workflow that the change supports.

## License

No license has been declared yet. Add a license file before distributing the
project under specific reuse terms.
