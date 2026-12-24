<p align="center">
  <img src="assets/logo.png" width="128" alt="AfterDusk logo: an amber sun setting over lines of code">
</p>

<h1 align="center">AfterDusk</h1>

<p align="center">A dark VS Code theme with lively code, calm sides and no glare.</p>

![A React file in AfterDusk](assets/react.png)

## Why another dark theme?

Many dark themes are either too dull to scan or too bright to look at all day. AfterDusk tries to fix both.

- **Each colour has a job.** `env` and `.SECRET_KEY` never look like the same word.
- **Definitions stand out.** In most languages, the place where a function or class is defined is bold. Its uses are not.
- **Your code comes first.** Built-in functions are a softer gold than your own.
- **Green and red mean something.** They are kept for added, passed, deleted and broken.
- **Comments are readable.** Their contrast is 5.4:1, above the 4.5:1 accessibility guideline.
- **Made for ordinary screens too.** Colours are checked against a simulation of a cheap LCD.

## The colours

| Colour | Hex | Used for |
|---|---|---|
| Steel blue | `#5cace0` | Keywords and tags |
| Gold | `#f4c12c` | Your functions |
| Soft gold | `#ceb472` | Built-in functions |
| Rose | `#fc98bb` | Strings |
| Aqua | `#71c9c8` | Properties |
| Lilac | `#c5a6fc` | Types and classes |
| Hot pink | `#ff7dcb` | Numbers and constants |
| Warm white | `#d6d2cb` | Variables and text |
| Night blue | `#151a21` | Editor background |

<details>
<summary>More screenshots</summary>

**Python**

![A Python file in AfterDusk](assets/python.png)

**Dart**

![A Dart file in AfterDusk](assets/dart.png)

</details>

## Install

AfterDusk is not on the VS Code Marketplace yet. For now, install it from this repository. You need [Node.js](https://nodejs.org) 22 or newer and the [`code` command](https://code.visualstudio.com/docs/configure/command-line).

```sh
git clone https://github.com/Krishnarajan7/afterdusk.git
cd afterdusk
npm install
npm run update
```

Then open the Command Palette, run **Preferences: Color Theme** and choose **AfterDusk**.

To get a newer version later, run `git pull` and `npm run update`, then **Developer: Reload Window**.

## Contributing

Help is welcome, and you don't need to be a designer. The most useful thing you can send is a screenshot of code that looks wrong in a language you use every day.

- [Report a colour that looks wrong](https://github.com/Krishnarajan7/afterdusk/issues/new/choose)
- [Read the contributing guide](CONTRIBUTING.md)
- [See everyone who has contributed](https://github.com/Krishnarajan7/afterdusk/graphs/contributors)

## License

[MIT](LICENSE)
