// The usage guide, taken from the README of github.com/usegitsession/gitsession.
// Update it here when that README changes.

const RELEASES = 'https://github.com/usegitsession/gitsession/releases/latest'

const USAGE = [
  ['gitsession login', 'sign in an account (token, browser, ssh-key or gpg-key)'],
  ['gitsession login --as work', 'another account, named "work"'],
  ['gitsession list active-accounts', 'the accounts signed in'],
  ['gitsession switch-account work', 'this terminal commits and pushes as "work"'],
  ['gitsession pin work', 'this repository always uses "work"'],
  ['gitsession help', 'every command, its arguments and examples'],
]

const BUILDS = [
  ['macOS, Apple silicon', 'gitsession-macos-arm64.tar.gz'],
  ['macOS, Intel', 'gitsession-macos-x64.tar.gz'],
  ['Linux x64 (static, any distribution)', 'gitsession-linux-x64.tar.gz'],
  ['Linux arm64 (static, any distribution)', 'gitsession-linux-arm64.tar.gz'],
  ['Windows x64 (and Arm)', 'gitsession-windows-x64.zip'],
]

export default function Guide() {
  return (
    <section className="guide" id="usage" aria-labelledby="usage-title">
      <h2 id="usage-title">How to use</h2>
      <p>
        Several git accounts on one computer, all signed in at once. Each terminal can use a
        different account.
      </p>

      <div className="guide-block">
        <pre className="guide-code">
          <code>
            {USAGE.map(([command, note]) => (
              <span className="guide-row" key={command}>
                <span className="guide-note"># {note}</span>
                {'\n'}
                <span className="command-prompt" aria-hidden="true">$ </span>
                {command}
                {'\n'}
              </span>
            ))}
          </code>
        </pre>
      </div>

      <h3>What the installer does</h3>
      <p>
        It downloads the build for your system from the <a href={RELEASES}>latest release</a>,
        checks its SHA-256, puts <code>gitsession</code> in <code>~/.local/bin</code> (Windows:{' '}
        <code>%LOCALAPPDATA%\Programs\gitsession</code>, added to your PATH), and adds one line to your
        shell's startup file so every new terminal can switch accounts. Open a new terminal afterwards.
      </p>
      <p>
        To install a given version: <code>curl -fsSL .../install.sh | GITSESSION_VERSION=v0.1.0 sh</code>.
        To leave your shell's startup file alone: <code>GITSESSION_NO_SHELL_SETUP=1</code>.
      </p>

      <h3>Builds</h3>
      <div className="guide-table">
        <table>
          <thead>
            <tr><th scope="col">System</th><th scope="col">File</th></tr>
          </thead>
          <tbody>
            {BUILDS.map(([system, file]) => (
              <tr key={file}><td>{system}</td><td><code>{file}</code></td></tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        Each has a <code>.sha256</code> file beside it.{' '}
        <a href="https://github.com/usegitsession/gitsession/blob/main/README.md">README on GitHub</a>
      </p>
    </section>
  )
}
