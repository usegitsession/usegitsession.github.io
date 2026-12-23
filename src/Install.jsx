import { useState } from 'react'

const RELEASE = 'https://github.com/usegitsession/gitsession/releases/latest/download'

// macOS installers from the latest release; each puts gitsession in /usr/local/bin.
const PACKAGES = [
  { chip: 'Apple silicon', file: 'gitsession-macos-arm64.pkg' },
  { chip: 'Intel', file: 'gitsession-macos-x64.pkg' },
]

const COMMANDS = [
  { system: 'Linux (or macOS from the terminal)', command: 'curl -fsSL https://usegitsession.github.io/install.sh | sh' },
  { system: 'Windows (PowerShell)', command: 'irm https://usegitsession.github.io/install.ps1 | iex' },
]

function MacPackages() {
  return (
    <div className="command">
      <span className="command-system">macOS</span>
      <div className="downloads">
        {PACKAGES.map(({ chip, file }) => (
          <a key={file} className="download" href={`${RELEASE}/${file}`}>
            Download for {chip} <span className="download-file">.pkg</span>
          </a>
        ))}
      </div>
      <span className="download-note">
        Open the .pkg, then run <code>gitsession init --install</code> once. The first time, macOS may ask you
        to allow it in System Settings &gt; Privacy &amp; Security. Not sure which chip? Apple menu &gt; About This Mac.
      </span>
    </div>
  )
}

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
      <MacPackages />
      {COMMANDS.map((c) => (
        <Command key={c.system} {...c} />
      ))}
      <p className="install-next">
        Then open a new terminal: <code>gitsession login</code>, <code>gitsession switch-account work</code>,{' '}
        <code>gitsession help</code>.{' '}
        <a href="#usage">How to use Git Session</a>
        {' · '}
        <a href="https://github.com/usegitsession/gitsession/releases/latest">Downloads and release notes</a>
      </p>
    </section>
  )
}
