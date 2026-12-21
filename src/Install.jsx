import { useState } from 'react'

const COMMANDS = [
  { system: 'macOS and Linux', command: 'curl -fsSL https://usegitsession.github.io/install.sh | sh' },
  { system: 'Windows (PowerShell)', command: 'irm https://usegitsession.github.io/install.ps1 | iex' },
]

function Command({ system, command }) {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(command)
      setCopied(true)
      setTimeout(() => setCopied(false), 1600)
    } catch {
      // No clipboard (an insecure page, an old browser): the command can still be selected.
    }
  }
  return (
    <div className="command">
      <span className="command-system">{system}</span>
      <div className="command-line">
        <code>
          <span className="command-prompt" aria-hidden="true">$ </span>
          {command}
        </code>
        <button type="button" className="command-copy" onClick={copy} aria-label={`Copy the ${system} install command`}>
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
    </div>
  )
}

export default function Install() {
  return (
    <section className="install" aria-labelledby="install-title">
      <h2 id="install-title">Install</h2>
      {COMMANDS.map((c) => (
        <Command key={c.system} {...c} />
      ))}
      <p className="install-next">
        Then open a new terminal: <code>gitsession login</code>, <code>gitsession switch-account work</code>,{' '}
        <code>gitsession help</code>.{' '}
        <a href="https://github.com/usegitsession/gitsession/blob/main/README.md">How to use Git Session</a>
        {' · '}
        <a href="https://github.com/usegitsession/gitsession/releases/latest">Downloads and release notes</a>
      </p>
    </section>
  )
}
