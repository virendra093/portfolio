import { useEffect, useState } from 'react'

// Reads PUBLIC GitHub data (no token needed). Falls back gracefully on error or rate limit.
export function useGithubStats(username) {
  const [state, setState] = useState({ status: username ? 'loading' : 'idle', data: null })

  useEffect(() => {
    if (!username) return undefined
    let cancelled = false
    async function load() {
      try {
        const [uRes, rRes] = await Promise.all([
          fetch(`https://api.github.com/users/${username}`),
          fetch(`https://api.github.com/users/${username}/repos?per_page=100&sort=updated`),
        ])
        if (!uRes.ok || !rRes.ok) throw new Error('GitHub request failed')
        const user = await uRes.json()
        const repos = await rRes.json()
        const langs = {}
        repos
          .filter((r) => !r.fork && r.language)
          .forEach((r) => {
            langs[r.language] = (langs[r.language] || 0) + 1
          })
        const topLanguages = Object.entries(langs)
          .sort((a, b) => b[1] - a[1])
          .slice(0, 5)
        const stars = repos.reduce((sum, r) => sum + (r.stargazers_count || 0), 0)
        if (!cancelled) {
          setState({
            status: 'ready',
            data: {
              repos: user.public_repos,
              followers: user.followers,
              stars,
              topLanguages,
              latest: repos
                .filter((r) => !r.fork)
                .slice(0, 3)
                .map((r) => ({ name: r.name, url: r.html_url, description: r.description })),
            },
          })
        }
      } catch {
        if (!cancelled) setState({ status: 'error', data: null })
      }
    }
    load()
    return () => {
      cancelled = true
    }
  }, [username])

  return state
}
