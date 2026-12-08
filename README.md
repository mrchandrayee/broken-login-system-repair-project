# Broken Login System Repair — Runnable Project

A working recreation of the uploaded **“STOP SCROLLING — Repair This Broken Login System”** UI video.

## What the video shows
- Pale blue-grey neumorphic background.
- Raised `LOGIN SYSTEM` card with three recessed slots.
- Floating username and password pieces below the card.
- Separate black rounded LOGIN button.
- Correct username/password pieces move into their matching slots.
- Incorrect credentials show a red `Wrong password please` toast.
- Successful login shows a green `Login Successful` toast.
- Final state has both inputs and the login button aligned inside the card.

## Implemented interactions
- Type the correct username to animate the username piece into its slot.
- Type the correct password to animate the password piece into its slot.
- Incorrect values get a red outline/shake state.
- Submit with incorrect credentials to show the error toast.
- Submit with correct credentials to move the Login button into the card and show success.
- Reset button restores the broken starting layout.

## Demo credentials

```text
Username: designcodewithAV
Password: 12345
```

The video visibly shows the username `designcodewithAV`; the exact password is not readable,
so `12345` is used as a documented demo password for this recreation.

## Run locally
No package installation or build process is required.

1. Extract the ZIP.
2. Open `index.html` in a modern browser.

Optional local server:

```bash
python3 -m http.server 8000
```

Open `http://localhost:8000`.

## Project structure

```text
broken-login-system-repair-project/
├── index.html
├── README.md
├── css/
│   └── styles.css
└── js/
    └── app.js
```

## Readable source code extracted from the video

### HTML structure visible in the editor

```html
<div class="container">
  <div class="message"></div>
  <div class="card">
    <div class="username-slot">...</div>
    <div class="password-slot">...</div>
    <div class="button-slot">...</div>
  </div>
  <div class="trash-area">
    <div class="username-piece">...</div>
    <div class="password-piece">...</div>
    <button class="login-btn">LOGIN</button>
  </div>
</div>
```

### CSS visible in the editor

```css
.card {
  background: #e9eef5;
  box-shadow:
    20px 20px 40px #cfd5dd,
    -20px -20px 40px #ffffff;
}

.slot {
  background: #e9eef5;
  box-shadow:
    inset 6px 6px 12px #cfd5dd,
    inset -6px -6px 12px #ffffff;
}

.login-btn {
  border-radius: 20px;
  background: #111;
  font-size: 16px;
  font-weight: bold;
  cursor: pointer;
}
```

### JavaScript behavior visible in the editor

The video shows the username and password input listeners comparing entered values with
`validUsername` and `validPassword`, setting correctness flags, and changing the corresponding
piece classes from `wrong` to `fixed`.

The project implements that visible behavior with `input` events so the pieces animate as
soon as the correct values are entered.

## Source fidelity note
The editor panels are small but the main HTML structure, CSS shadow values and validation
logic are readable. The project preserves those visible patterns. The exact original password
and any unreadable source lines cannot be recovered from the video; the demo password above
is an explicit implementation choice, not a claim about the original.
