<p align="center">
  <img src="assets/logo.png" width="128" alt="AfterDusk logo: an amber sun setting over lines of code">
</p>

<h1 align="center">AfterDusk</h1>

<p align="center">A dark VS Code theme for long days of coding.</p>

![A React file in AfterDusk](assets/react.png)

I have tried a lot of dark themes. I like One Dark Pro and the GitHub theme, but something always felt missing, so I started my own.

I use it on my own projects and fix whatever bothers me. In one early version, `env` and `SECRET_KEY` in `env.SECRET_KEY` were almost the same colour, and the whole file looked flat. Now they have their own colours.

A few other things I care about:

- You can read the comments.
- The side panels stay dark and quiet, so the code is the brightest part of the screen.
- Functions you wrote are bright gold. Built-in ones like `.map()` are softer.
- Plain green and red are saved for things like diffs, tests and errors.

## Install

It's not on the Marketplace yet, so for now you install it from here. You need [Node.js](https://nodejs.org) 22 or newer and the [`code` command](https://code.visualstudio.com/docs/configure/command-line).

```sh
git clone https://github.com/Krishnarajan7/afterdusk.git
cd afterdusk
npm install
npm run update
```

Then run **Preferences: Color Theme** from the Command Palette and pick **AfterDusk**.

To update, run `git pull` and `npm run update`, then reload the window.

## Colours

|                    | Hex       |
| ------------------ | --------- |
| Background         | `#151a21` |
| Text               | `#d6d2cb` |
| Keywords, tags     | `#5cace0` |
| Functions          | `#f4c12c` |
| Built-in functions | `#ceb472` |
| Strings            | `#ff7ca5` |
| Properties         | `#9bc4ea` |
| Constants          | `#eea164` |
| Types, classes     | `#c5a6fc` |
| Numbers            | `#afcf2c` |
| Comments           | `#938ca0` |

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
