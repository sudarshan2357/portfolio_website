import { useEffect, useMemo, useState } from 'react'
import { KNOWN_REPOS, HIDDEN_REPOS } from '../data.js'

const fallback = Object.entries(KNOWN_REPOS).map(([name, [language, description]]) => ({
  name, language, description, html_url: 'https://github.com/sudarshan2357/' + name,
}))

export default function Repos() {
  const [repos, setRepos] = useState(fallback)
  const [live, setLive] = useState(false)
  const [lang, setLang] = useState('All')

  useEffect(() => {
    const ctl = new AbortController()
    fetch('https://api.github.com/users/sudarshan2357/repos?per_page=100&sort=pushed', { signal: ctl.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((list) => {
        setRepos(
          list
            .filter((r) => !r.fork && !r.name.startsWith('skills-') && !HIDDEN_REPOS.includes(r.name))
            .map((r) => ({ ...r, description: KNOWN_REPOS[r.name]?.[1] || r.description, language: r.language || KNOWN_REPOS[r.name]?.[0] || '' })),
        )
        setLive(true)
      })
      .catch(() => {})
    return () => ctl.abort()
  }, [])

  const langs = useMemo(() => ['All', ...new Set(repos.map((r) => r.language).filter(Boolean))], [repos])
  const shown = repos.filter((r) => lang === 'All' || r.language === lang)

  return (
    <>
      <p className="repos-status">{live ? 'Loaded live from GitHub, newest push first.' : 'Saved list. Live GitHub data is unavailable right now.'}</p>
      <div className="chips" role="group" aria-label="Filter repositories by language">
        {langs.map((l) => (
          <button key={l} type="button" aria-pressed={l === lang} onClick={() => setLang(l)}>{l}</button>
        ))}
      </div>
      <ul className="repos">
        {shown.map((r) => (
          <li key={r.name}>
            <a href={r.html_url}>{r.name}</a>
            <span>{r.description || 'No description yet'}</span>
            <span>{[r.language, r.pushed_at && new Date(r.pushed_at).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' })].filter(Boolean).join(', ')}</span>
          </li>
        ))}
      </ul>
    </>
  )
}
