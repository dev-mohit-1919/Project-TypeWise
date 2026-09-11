# TypeWise

TypeWise is a lightweight browser typing practice app. It gives users timed
exercises, live WPM and accuracy feedback, configurable typing modes, and a
local history of completed tests.

## Features

- 15, 30, and 60 second typing tests
- Words, punctuation, and numbers practice modes
- Live WPM, accuracy, remaining time, and caret feedback
- Dark and light themes
- Line, block, and underline caret styles
- Live-metric visibility preferences
- Test history and a simple WPM chart stored in the browser
- Responsive, dependency-free frontend with no build step

## Run Locally

🔗 [View Live Demo](https://dev-mohit-tanwar.github.io/Project-TypeWise/)

The app uses JavaScript modules, so serve the project over HTTP rather than
opening the HTML file directly:

```bash
python -m http.server 8000
```

Open <http://localhost:8000> in a browser. Any static file server can be used
instead.

## Project Structure

```text
.
├── index.html                 # Application markup and module entry point
├── assets/
│   └── logo.png               # Browser and application logo
├── src/
│   ├── app.js                 # Application bootstrap and startup order
│   ├── data/
│   │   └── word-bank.js       # Word sources and random prompt generation
│   ├── features/
│   │   ├── settings.js        # Settings dialog and preference bindings
│   │   ├── theme.js           # Theme toggle and theme persistence
│   │   └── typing-test.js     # Test lifecycle, input, metrics, and results
│   ├── services/
│   │   ├── statistics.js      # WPM and accuracy calculations
│   │   └── storage.js         # localStorage access for settings and history
│   └── styles/
│       └── main.css           # Application styles and responsive rules
└── README.md
```

## Architecture

`index.html` owns the DOM structure. `src/app.js` is the only startup entry
point and initializes the theme, settings, and typing test after the document
is ready. Feature modules communicate through the DOM and the small storage
API; there is no framework or bundler.

The typing test owns the current exercise state and delegates calculations to
`statistics.js`, prompt generation to `word-bank.js`, and persistence to
`storage.js`. Preferences are saved as `setting_<name>` keys and test results
are kept in the `typewise_history` localStorage entry.

## Development Notes

- Keep browser-facing paths relative so the app works from static hosting and
   from a local server subdirectory.
- Add new word sources in `src/data/word-bank.js` and expose them through
   the existing test mode buttons.
- Keep calculation logic free of DOM access so it remains easy to test.
- Use the existing CSS variables and theme selectors when adding UI.

## Contributing

Bug reports, issues, and pull requests are welcome. Please describe the user
behavior that changed and include reproduction steps for bug fixes.

## License

No license has been declared yet. Add a license file before distributing the
project under specific reuse terms.
