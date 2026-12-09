import { Code2, GitFork, Star, Users } from 'lucide-react'
import { site } from '../data/site'
import { useGithubStats } from '../hooks/useGithubStats'
import { Card, Section } from '../components/ui'

function Stat({ icon: Icon, label, value }) {
  return (
    <div className="flex items-center gap-3">
      <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent/10 text-accent">
        <Icon size={18} />
      </span>
      <div>
        <p className="text-2xl font-bold leading-none">{value ?? '—'}</p>
        <p className="mt-1 text-xs text-muted">{label}</p>
      </div>
    </div>
  )
}

export default function CodingStats() {
  const gh = useGithubStats(site.githubUsername)
  const lc = site.leetcode

  return (
    <Section id="stats" eyebrow="Consistency" title="Coding activity" intro="Live GitHub data from the public API. LeetCode numbers are updated by hand. Nothing here is made up.">
      <div className="grid gap-5 md:grid-cols-2">
        <Card>
          <h3 className="font-semibold">GitHub</h3>
          {gh.status === 'ready' ? (
            <>
              <div className="mt-5 grid grid-cols-3 gap-4">
                <Stat icon={GitFork} label="Public repos" value={gh.data.repos} />
                <Stat icon={Star} label="Stars" value={gh.data.stars} />
                <Stat icon={Users} label="Followers" value={gh.data.followers} />
              </div>
              {gh.data.topLanguages.length > 0 && (
                <p className="mt-5 text-sm text-muted">
                  Top languages: {gh.data.topLanguages.map(([l, n]) => `${l} (${n})`).join(', ')}
                </p>
              )}
            </>
          ) : (
            <p className="mt-4 text-sm text-muted">
              {gh.status === 'loading'
                ? 'Loading GitHub data…'
                : 'Live GitHub stats appear here once githubUsername is set in src/data/site.js (or if the API is temporarily unavailable, see the profile directly).'}
            </p>
          )}
          <a href={site.social.github} target="_blank" rel="noopener noreferrer" className="mt-5 inline-block text-sm text-accent hover:underline">
            Open GitHub profile
          </a>
        </Card>

        <Card>
          <h3 className="font-semibold">LeetCode</h3>
          <div className="mt-5 grid grid-cols-4 gap-4 text-center">
            {[
              ['Solved', lc.solved],
              ['Easy', lc.easy],
              ['Medium', lc.medium],
              ['Hard', lc.hard],
            ].map(([label, v]) => (
              <div key={label}>
                <p className="text-2xl font-bold">{v ?? '—'}</p>
                <p className="mt-1 text-xs text-muted">{label}</p>
              </div>
            ))}
          </div>
          <p className="mt-5 flex items-center gap-2 text-sm text-muted">
            <Code2 size={16} className="text-accent" /> Practising DSA by pattern, daily.
          </p>
          <a href={site.social.leetcode} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block text-sm text-accent hover:underline">
            Open LeetCode profile
          </a>
        </Card>
      </div>
    </Section>
  )
}
