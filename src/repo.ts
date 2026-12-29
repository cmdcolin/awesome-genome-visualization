import type { Tool } from './store'

// Many tools give their repo only as `url`, sometimes as a link to a wiki or a
// file inside it. github_stars is set for exactly the URLs that name a repo.
export function repoUrl({ github, github_stars, url }: Tool) {
  const path =
    github_stars === undefined
      ? undefined
      : url?.match(/github\.com\/([^/]+\/[^/#?]+)/)?.[1]
  return (
    github ?? (path === undefined ? undefined : `https://github.com/${path}`)
  )
}
