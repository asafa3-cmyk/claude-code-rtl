# Claude Code RTL — Hebrew, Arabic, Persian & Urdu support

**Right-to-left (RTL) mode for Claude Code and Claude Desktop.**
Write in Hebrew, Arabic, Persian or Urdu and read the conversation the way it was meant to be read: right-to-left.

> עברית? גלול למטה לגרסה בעברית ↓

## What it does

- **Per-paragraph RTL rendering.** Paragraphs containing Hebrew / Arabic script are drawn right-to-left, in both your messages and Claude's replies. English paragraphs and code blocks stay left-to-right.
- **Smarter replies for RTL readers.** Adds formatting rules to the system prompt so Claude writes in a way that avoids scrambled mixed-direction lines (one LTR term per line, short paragraphs, backticks for code, no mixed tables).
- **`/rtl` toggle.** Turn the mode on or off at any time.
- **Zero config.** Install once, works in every session.

## Install

In a terminal session:

```
/plugin install rtl-mode --marketplace asafa3-cmyk/claude-code-rtl
```

From a shell:

```
claude plugin install rtl-mode --marketplace asafa3-cmyk/claude-code-rtl
```

Then start a new session and type `/rtl` — you should see `RTL mode on` or `RTL mode off`.

## Usage

Just write in your language. Use `/rtl` to toggle the mode.

## Known limits (honest list)

- Works in **Claude Code sessions** (terminal and the Code tab of the desktop app). The regular Claude chat has no plugin system, so it can't be changed from here.
- RTL paragraphs are drawn as plain text, so inline markdown (bold, links) inside an RTL paragraph is not styled. Code blocks and English paragraphs keep full markdown.
- Early version (0.1.0). Issues and pull requests are welcome.

## עברית

**מצב RTL ל-Claude Code ול-Claude Desktop.**
כותבים בעברית, בערבית, בפרסית או באורדו, וההודעות מוצגות מימין לשמאל.

- כל פסקה בעברית או בערבית מוצגת מימין לשמאל, גם בהודעות שלך וגם בתשובות של Claude.
- פסקאות באנגלית ובלוקי קוד נשארים משמאל לימין.
- המוד מוסיף הנחיות עיצוב שמונעות ערבוב מילים בין עברית לאנגלית.
- הפקודה `/rtl` מדליקה ומכבה את המצב.

התקנה:

```
/plugin install rtl-mode --marketplace asafa3-cmyk/claude-code-rtl
```

## License

MIT
