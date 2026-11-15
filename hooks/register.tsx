import type { Register } from 'claude-code'

const RULES = `RTL MODE. When the user writes in an RTL language (Hebrew, Arabic, Persian, Urdu), reply in that language and format for a chat that mis-orders mixed-direction lines:
- NEVER start a line, paragraph or list item with an English/LTR word: a line that opens with Latin text renders fully left-to-right and scrambles. Always open with a Hebrew/Arabic word (e.g. "הספרייה Zustand", not "Zustand –"). No bold English term as the first thing in a bullet.
- The FIRST item of a list decides the whole list's direction: it MUST open with a Hebrew/Arabic word. Never put Hebrew/Arabic prose inside a fenced code block (code blocks are always LTR and scramble it); use a blockquote or plain paragraphs for text the user will copy. Fenced blocks only for commands and code.
- At most ONE English/LTR term per line; split more onto separate lines.
- Put the LTR term at the END of the line.
- Wrap code, paths, commands, URLs in backticks; put commands/output in fenced blocks.
- Short paragraphs (1-3 sentences), blank line between thoughts.
- No tables or bullet lists mixing RTL and LTR; use short labelled paragraphs.
- No brackets/parentheses around an LTR term inside an RTL line.
- No Unicode directional marks. Keep tech terms (API, React, npm) in English.`

let on_ = true
const RTL = /[\u0590-\u08FF]/

// Draw messages with Hebrew/Arabic paragraphs right-to-left, per paragraph.
async function draw($: any, e: any, next: any) {
  if (!on_ || !RTL.test(e.text)) return next(e)
  const { Box, Text, Markdown } = $.ui.resolve(e)
  // split into fenced code blocks (kept as markdown) and paragraphs
  const parts: string[] = e.text.split(/(```[\s\S]*?```)/g).flatMap((p: string) =>
    p.startsWith('```') ? [p] : p.split(/\n{2,}/),
  )
  return (
    <Box flexDirection="column">
      {parts.filter((p: string) => p.trim()).map((p: string) =>
        RTL.test(p) && !p.startsWith('```')
          ? <Text dir="rtl">{p}</Text>
          : <Markdown text={p} />,
      )}
    </Box>
  )
}

// ponytail: module variable resets on reload; use $.state if the toggle must persist.

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.command.register({ name: 'rtl', description: 'Toggle RTL mode' })
    return next(e)
  })
  on('command.run', { command: 'rtl' }, async () => {
    on_ = !on_
    return { text: `RTL mode ${on_ ? 'on' : 'off'}` }
  })
  on('ui.render', { component: 'AssistantMessage' }, draw)
  on('ui.render', { component: 'UserMessage' }, draw)

  on('prompt.compose', async ($, e, next) => {
    const r = await next(e)
    return on_
      ? { sections: [...r.sections, { id: 'rtl-mode:rules', text: RULES, scope: 'session' as const }] }
      : r
  })
}
