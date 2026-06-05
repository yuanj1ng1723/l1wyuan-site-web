import fs from 'node:fs/promises'
import path from 'node:path'

async function main() {
  const root = process.cwd()

  const owner = process.env.CONTENT_REPO_OWNER
  const repo = process.env.CONTENT_REPO_NAME
  const branch = process.env.CONTENT_REPO_BRANCH || 'main'
  const token = process.env.GITHUB_CONTENT_TOKEN

  if (!owner || !repo || !token) {
    throw new Error('Missing env: CONTENT_REPO_OWNER, CONTENT_REPO_NAME, GITHUB_CONTENT_TOKEN')
  }

  const outDir = path.join(root, 'src', 'generated')
  await fs.mkdir(outDir, { recursive: true })

  const navUrl = `https://raw.githubusercontent.com/${owner}/${repo}/${branch}/nav.json`
  const res = await fetch(navUrl, {
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: 'application/vnd.github.raw',
    },
  })

  if (!res.ok) {
    throw new Error(`Failed to fetch nav.json: ${res.status}`)
  }

  const text = await res.text()
  await fs.writeFile(path.join(outDir, 'nav.json'), text, 'utf8')

  // Content markdown is served from /public/content (synced separately)
  console.log('Generated src/generated/nav.json')
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
