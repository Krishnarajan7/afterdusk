<p align="center">
  <img src="assets/logo.png" width="128" alt="AfterDusk logo: an amber sun setting over lines of code">
</p>

<h1 align="center">AfterDusk</h1>

<p align="center">VS Code themes for long days of coding: dark or off-white, with or without italics.</p>

![A React file in AfterDusk](assets/react.png)

![The same file in AfterDusk Light](assets/react-light.png)

I have tried a lot of dark themes. I like One Dark Pro and the GitHub theme, but something always felt missing, so I started my own.

I use it on my own projects and fix whatever bothers me. In one early version, `env` and `SECRET_KEY` in `env.SECRET_KEY` were almost the same colour, and the whole file looked flat. Now they have their own colours.

A few other things I care about:

- You can read the comments.
- The side panels stay quiet, so the code is the brightest part of the screen.
- Functions you wrote are bright gold. Built-in ones like `.map()` are softer.
- Plain green and red are saved for things like diffs, tests and errors.

## Pick one

| Theme                  | Background | Comments and keywords |
| ---------------------- | ---------- | --------------------- |
| AfterDusk              | dark       | upright               |
| AfterDusk Italic       | dark       | italic                |
| AfterDusk Light        | off-white  | upright               |
| AfterDusk Light Italic | off-white  | italic                |

The handwriting look comes from your font, not from the theme. Most fonts only slant the letters. If you want real cursive, try a font like [Victor Mono](https://rubjo.github.io/victor-mono/) and set it in `editor.fontFamily`.

<details>
<summary>Italic screenshots</summary>

![A React file in AfterDusk Italic](assets/react-italic.png)

![The same file in AfterDusk Light Italic](assets/react-light-italic.png)

</details>

## Install

It's not on the Marketplace yet, so for now you install it from here. You need [Node.js](https://nodejs.org) 22 or newer and the [`code` command](https://code.visualstudio.com/docs/configure/command-line).

```sh
git clone https://github.com/Krishnarajan7/afterdusk.git
cd afterdusk
npm install
npm run update
```

Then run **Preferences: Color Theme** from the Command Palette and type **AfterDusk** to see all four.

To update, run `git pull` and `npm run update`, then reload the window.

## Colours

|                    | Dark      | Light     |
| ------------------ | --------- | --------- |
| Background         | `#151a21` | `#faf9f6` |
| Text               | `#d6d2cb` | `#2d2f38` |
| Keywords, tags     | `#5cace0` | `#0968b9` |
| Functions          | `#f4c12c` | `#956902` |
| Built-in functions | `#ceb472` | `#7a6034` |
| Strings            | `#ff7ca5` | `#cb0c71` |
| Properties         | `#9bc4ea` | `#25528e` |
| Constants          | `#eea164` | `#963201` |
| Types, classes     | `#c5a6fc` | `#773fc7` |
| Numbers            | `#afcf2c` | `#4d6602` |
| Comments           | `#938ca0` | `#726b7e` |

<details>
<summary>Python and Dart screenshots</summary>

![A Python file in AfterDusk](assets/python.png)

![A Dart file in AfterDusk](assets/dart.png)

</details>

## Something looks wrong?

Please [open an issue](https://github.com/Krishnarajan7/afterdusk/issues/new/choose) with a screenshot. I can't test every language myself, so this helps a lot.

If you want to fix it yourself, [CONTRIBUTING.md](CONTRIBUTING.md) shows where things are.

## License

[MIT](LICENSE)
