<div align="center">

# 🌍 Claude Code RTL

### Hebrew · Arabic · Persian · Urdu — finally readable in Claude

![license](https://img.shields.io/badge/license-MIT-green) ![claude code](https://img.shields.io/badge/Claude%20Code-plugin-orange) ![rtl](https://img.shields.io/badge/RTL-Hebrew%20%7C%20Arabic%20%7C%20Persian%20%7C%20Urdu-blue) ![install](https://img.shields.io/badge/install-1%20line-brightgreen)

**Mixed Hebrew + English in Claude is a mess. This plugin fixes it.**

[English](#-english) · [עברית](#-עברית)

</div>

---

## 👀 Before / After

| ❌ Mode off | ✅ Mode on (`/rtl`) |
| :---: | :---: |
| ![before](docs/before-rtl-off.jpg) | ![after](docs/after-rtl-on.jpg) |

Same prompt, same app. With the mode on, bullets sit on the right, and Hebrew + English + punctuation + code stay in the right order.

---

## 🇬🇧 English

### ✨ What it does

- 🧭 **Fixes scrambled lists and mixed lines.** Claude writes replies so every line opens in your language. The app then lays the line out right-to-left, with no flipped words, jumping brackets or stranded punctuation.
- 🧱 **Smart formatting rules.** One English term per line where possible, English terms at the end, code in backticks, no mixed-direction tables.
- 🔀 **`/rtl` toggle.** Turn it on or off any time.
- 🪄 **Zero config.** Install once, works in every Claude Code session.

### 🚀 Install

In a Claude Code terminal session:

```
/plugin install rtl-mode --marketplace asafa3-cmyk/claude-code-rtl
```

From a shell:

```
claude plugin install rtl-mode --marketplace asafa3-cmyk/claude-code-rtl
```

Then start a new session and type `/rtl`. You should see `RTL mode on` or `RTL mode off`.

### 🎨 Try it

Ask Claude something in Hebrew that mixes in English terms, for example:

> תסביר לי מה ההבדל בין Zustand ל-Redux, ומה עושה הפקודה `npm run build`

Compare with `/rtl` off and on.

### ⚠️ Honest limits

- Works in **Claude Code sessions** (terminal and the Code tab of the desktop app). The regular Claude chat has no plugin system.
- It works by shaping how Claude writes; the right-to-left layout itself comes from the app's own text direction handling.
- Early version (0.1.0). Issues and PRs are welcome. ⭐ a star helps others find it.

---

## 🇮🇱 עברית

### ✨ מה זה עושה

- 🧭 **מתקן רשימות ושורות מעורבבות.** Claude כותב כך שכל שורה נפתחת בעברית, והאפליקציה מציגה אותה מימין לשמאל, בלי מילים הפוכות, סוגריים שקופצים וסימני פיסוק שנעלמים.
- 🧱 **כללי עיצוב חכמים.** מונח אנגלי אחד בשורה, מונחים באנגלית בסוף המשפט, קוד בתוך backticks, בלי טבלאות מעורבות.
- 🔀 **הפקודה `/rtl`** מדליקה ומכבה.
- 🪄 **בלי הגדרות.** מתקינים פעם אחת וזה עובד בכל סשן.

### 🚀 התקנה

```
/plugin install rtl-mode --marketplace asafa3-cmyk/claude-code-rtl
```

אחרי ההתקנה פותחים סשן חדש ומקלידים `/rtl`.

### 📣 אהבת? 

תן ⭐ למאגר ושתף חברים שכותבים עברית עם Claude.

---

MIT License
