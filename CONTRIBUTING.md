# Contributing to Claude Code RTL

Thanks for helping make Claude readable in right-to-left languages! Contributions from native speakers of Hebrew, Arabic, Persian and Urdu are especially welcome.

## Ways to help

- **Report a broken layout.** Open an issue with the prompt, a screenshot with `/rtl` on, and the app you used (terminal or the desktop app's Code tab).
- **Improve the formatting rules.** Each language has its own punctuation, numerals and conventions. If you see a pattern that still renders wrong, propose a rule.
- **Add language-specific rules.** Arabic, Persian and Urdu currently share the general rules; per-language tuning is a priority.
- **Docs and translations.** Better examples and README translations help new users find the plugin.

## Development

1. Fork the repo and clone your fork.
2. Install your local copy as a plugin:
   ```
   claude plugin install rtl-mode --marketplace ./
   ```
3. Start a new Claude Code session, run `/rtl`, and test with mixed RTL/English prompts.
4. Include a before/after screenshot in your pull request when a change affects output.

## Pull requests

- Keep each PR focused on one change.
- Describe the problem, the language(s) affected and how you tested it.
- By contributing, you agree that your contributions are licensed under the MIT License.

## Code of conduct

Be kind and constructive. Everyone here is trying to make Claude better for RTL users.
