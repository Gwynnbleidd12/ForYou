# ForYou 🎁❤️

A small interactive birthday surprise website I built for my girlfriend.
It asks a few playful questions, refuses to take "no" for an answer, and then opens into a celebration page with music, photos and a guitar video I recorded for her.

> Built with plain **HTML, CSS and JavaScript**, no frameworks, no build step.

---

## ✨ Features

- **Interactive question flow** – 4 questions in a row. The "yes" button moves you forward; the "no" button only answers back with teasing warnings until you give up and press "yes" 😄
- **Floating hearts background** – 20 hearts generated with JavaScript, each with a random position, size and animation delay.
- **Confetti celebration** – a confetti burst in the site's burgundy/red palette when the surprise opens ([canvas-confetti](https://github.com/catdad/canvas-confetti)).
- **Background guitar music** – starts on the first click/tap (to get around browser autoplay rules) and loops.
- **Photo gallery** – two photo cards with short messages.
- **Final video surprise** – a guitar video revealed with a smooth scroll. The background music pauses automatically while the video plays and resumes when it's paused.
- **Dark burgundy / gothic look** – deep burgundy, brown and plum gradients instead of the usual pink birthday template.

## 🗂️ Project Structure

```
ForYou/
├── index.html        # Page layout: question card, celebration section, video section
├── style.css         # Theme, cards, gallery, floating-heart and fade animations
├── script.js         # Question logic, confetti, music/video control, heart generator
└── assets/
    ├── foto1.jpeg    # Gallery photo 1
    ├── foto2.jpg     # Gallery photo 2
    ├── gitar-bg.mp3  # Background guitar music
    └── gitar-video.mp4  # Final surprise video
```

## ⚙️ How It Works

1. **Questions** live in a `questions` array in `script.js`. Each one has its text, button labels and a list of `warnings`.
2. `handleAnswer(isYes)` either moves to the next question or shows the next warning. When the warnings run out, it tells you there's no option left but the other button.
3. After the last question, `startSurprise()` hides the intro card, shows the celebration section, plays the music and fires the confetti.
4. `showFinalSurprise()` reveals the video and scrolls to it. `play` / `pause` listeners on the video stop and restart the background music so they never play over each other.

## 🚀 Run It Locally

No installation needed:

```bash
git clone https://github.com/Gwynnbleidd12/ForYou.git
cd ForYou
```

Then open `index.html` in a browser.
(For the smoothest audio/video behavior, you can also serve it locally, for example with the VS Code **Live Server** extension or `python -m http.server`.)

## 🎨 Make Your Own Version

- Change the questions and warnings in the `questions` array in `script.js`.
- Replace the files in `assets/` with your own photos, music and video (keep the same file names, or update the paths in `index.html`).
- Change the title and messages in `index.html`.
- Change the colors in the `body` gradient in `style.css` and in the `colors` list of the `confetti()` call.

## 🛠️ Tech Stack

| Part | Technology |
|------|------------|
| Structure | HTML5 (`<audio>`, `<video>`) |
| Styling | CSS3 (gradients, keyframe animations) |
| Logic | Vanilla JavaScript (DOM manipulation, events) |
| Effects | [canvas-confetti](https://github.com/catdad/canvas-confetti) via CDN |

---

Made with ❤️ and 🎸 by [Burak (Gwynbleidd)](https://github.com/Gwynnbleidd12)
