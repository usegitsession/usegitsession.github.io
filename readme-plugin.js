// Fetches the gitsession README when the site is built and renders it to HTML,
// served to the app as the module 'virtual:readme' (its default export is the HTML).
//
// A build fails if the README can't be fetched, so the live site keeps its last good
// version. The dev server shows a notice instead, so it still starts offline.

import { Marked } from 'marked'

const REPO = 'https://github.com/usegitsession/gitsession'
const README_URL = 'https://raw.githubusercontent.com/usegitsession/gitsession/main/README.md'
const SITE = 'usegitsession.github.io'
const ID = 'virtual:readme'
const RESOLVED = '\0' + ID

const escape = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

function adjust(token) {
  // The page already has its own h1 and h2: the README's ## sections become h3.
  if (token.type === 'heading') token.depth = Math.min(token.depth + 1, 6)
  // Links relative to the repository (LICENSE, docs/…) point at GitHub.
  if ((token.type === 'link' || token.type === 'image') && !/^([a-z]+:|#|\/\/)/i.test(token.href)) {
    token.href = `${REPO}/blob/main/${token.href.replace(/^\.?\//, '')}`
  }
}

const marked = new Marked({
  renderer: {
    // Raw HTML in the README is dropped, not passed through to the page.
    html: () => '',
    code({ text, lang }) {
      const lines = text.split('\n').map((line) => {
        // Shell lines: "$ " prompt, and a trailing "# comment" moved above its command
        // so the block doesn't run past its box.
        if (!['sh', 'shell', 'bash', 'powershell'].includes(lang)) return escape(line)
        const m = line.match(/^(.*?\S)\s+#\s(.*)$/)
        const prompt = '<span class="command-prompt" aria-hidden="true">$ </span>'
        if (!m) return line ? prompt + escape(line) : ''
        return `<span class="guide-note"># ${escape(m[2])}</span>\n${prompt}${escape(m[1])}`
      })
      return `<pre class="guide-code"><code>${lines.join('\n')}</code></pre>\n`
    },
  },
})

export function renderReadme(markdown) {
  const tokens = marked.lexer(markdown)
  // Sections for maintainers, left off the website: a heading with one of these names,
  // and everything under it up to the next heading of the same or a higher level.
  const HIDDEN = ['releasing']
  let hiding = 0
  const kept = tokens.filter((t, i) => {
    if (t.type === 'heading') {
      if (hiding && t.depth <= hiding) hiding = 0
      if (!hiding && HIDDEN.includes(t.text.trim().toLowerCase())) hiding = t.depth
    }
    if (hiding) return false
    // The README's own title, and its pointer back to this website.
    if (t.type === 'heading' && t.depth === 1 && i === tokens.findIndex((x) => x.type !== 'space')) return false
    if (t.type === 'paragraph' && t.raw.includes(SITE)) return false
    return true
  })
  kept.links = tokens.links
  marked.walkTokens(kept, adjust)
  // Tables sit in a box that scrolls sideways on a narrow screen.
  return marked
    .parser(kept)
    .replace(/<table>/g, '<div class="guide-table"><table>')
    .replace(/<\/table>/g, '</table></div>')
}

export default function readme() {
  let command
  return {
    name: 'gitsession-readme',
    configResolved(config) {
      command = config.command
    },
    resolveId(id) {
      if (id === ID) return RESOLVED
    },
    async load(id) {
      if (id !== RESOLVED) return
      let html
      try {
        const res = await fetch(README_URL)
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        html = renderReadme(await res.text())
      } catch (err) {
        const message = `Could not fetch the gitsession README from ${README_URL}: ${err.message}`
        if (command === 'build') this.error(message)
        this.warn(message)
        html = `<p>The README could not be fetched. <a href="${REPO}#readme">Read it on GitHub</a>.</p>`
      }
      return `export default ${JSON.stringify(html)}`
    },
  }
}
