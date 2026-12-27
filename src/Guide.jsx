// The usage guide: the README of github.com/usegitsession/gitsession, fetched and
// rendered when the site is built (see readme-plugin.js).
import readme from 'virtual:readme'

export default function Guide() {
  return (
    <section className="guide" id="usage" aria-labelledby="usage-title">
      <h2 id="usage-title">How to use</h2>
      <div className="guide-body" dangerouslySetInnerHTML={{ __html: readme }} />
      <p>
        <a href="https://github.com/usegitsession/usegitsession.github.io/blob/main/COMMANDS.md">
          Every command, with examples
        </a>
        {' · '}
        <a href="https://github.com/usegitsession/usegitsession.github.io/raw/main/gitsession-commands.xlsx">
          Excel sheet
        </a>
        {' · '}
        <a href="https://github.com/usegitsession/gitsession#readme">README on GitHub</a>
      </p>
    </section>
  )
}
