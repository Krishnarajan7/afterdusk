# Contributing to AfterDusk

Thank you for helping. Small fixes are as welcome as big ones.

## Report a colour that looks wrong

Open an issue with a screenshot, the language and a few lines of code. Please remove anything private first.

It helps to know which rule coloured the text. Put the cursor on it, run **Developer: Inspect Editor Tokens and Scopes** and copy what it shows.

## Change the theme

You need Node.js 22 or newer.

```sh
npm install
npm run build
npm run format
npm test
```

Press **F5** in VS Code to try your change in a second window.

| File                  | What it holds                                       |
| --------------------- | --------------------------------------------------- |
| `src/palettes.mjs`    | The colours                                         |
| `src/theme.mjs`       | Which part of the code or VS Code gets which colour |
| `samples/`            | Example files in many languages                     |
| `test/theme.test.mjs` | The checks                                          |

Never edit `themes/` or `blind-test/index.html` by hand. `npm run build` creates them.

## What to keep in mind

- Colours are written as contrast, strength and hue, so you can change one without breaking the others.
- Green and red are only for added, passed, deleted and broken.
- Bright amber is only for small things, such as the cursor.
- Two words that often sit side by side should not look the same.
- If a check fails, change the colour first. Change the limit only with a good reason, and explain it.

## Add or improve a language

1. Add a short file to `samples/`, or extend the one that is there.
2. Fix the rules in `src/theme.mjs`.
3. Run `npm run build` and `npm test`.
4. Add before and after screenshots to your pull request.

## Send a pull request

1. Create a branch from `main`, such as `fix/ruby-symbols` or `feature/zig`.
2. Keep it to one change.
3. Commit the generated files together with your change.

For a big change, such as a new palette colour, please open an issue first so we can agree on it.

Please be kind. Taste differs, so talk about what is hard to read rather than what is ugly.
