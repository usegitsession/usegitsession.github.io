import Mark from './Mark.jsx'
import Install from './Install.jsx'
import Guide from './Guide.jsx'

function Wordmark() {
  return (
    <span className="wordmark">
      <span className="wordmark-git">git</span>session
    </span>
  )
}

export default function App() {
  return (
    <div className="shell">
      <header className="top">
        <a className="brand" href="/" aria-label="Git Session home">
          <Mark size={32} />
          <Wordmark />
        </a>
        <a className="top-link" href="https://github.com/usegitsession/gitsession">GitHub</a>
      </header>

      <main className="hero">
        <Mark size={120} title="Git Session" />
        <h1>
          <Wordmark />
          <span className="cursor" aria-hidden="true" />
        </h1>
        <p className="lead">Manage your git sessions from the terminal.</p>
        <Install />
        <p className="status">
          <span className="status-dot" aria-hidden="true" /> Now available
        </p>
        <Guide />
      </main>

      <footer className="foot">© {new Date().getFullYear()} Git Session</footer>
    </div>
  )
}
