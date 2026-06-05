import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { navData } from '../data/nav'

export function SearchBox() {
  const [q, setQ] = useState('')

  const results = useMemo(() => {
    const query = q.trim().toLowerCase()
    if (!query) return []

    const items: Array<{ label: string; href: string }> = []

    for (const cat of navData.categories) {
      if (cat.title.toLowerCase().includes(query)) {
        items.push({ label: `分类：${cat.title}`, href: `/c/${cat.id}` })
      }

      for (const section of cat.sections) {
        if (section.title.toLowerCase().includes(query)) {
          items.push({ label: `${cat.title} / ${section.title}`, href: `/c/${cat.id}` })
        }

        for (const item of section.items) {
          if (item.title.toLowerCase().includes(query)) {
            if (item.type === 'md') {
              items.push({ label: `${cat.title} / ${item.title}`, href: `/p/${item.path}` })
            } else {
              items.push({ label: `${cat.title} / ${item.title}`, href: item.url })
            }
          }
        }
      }
    }

    return items.slice(0, 8)
  }, [q])

  return (
    <div className="search">
      <input
        className="searchInput"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="搜索分类/条目..."
        aria-label="Search"
      />

      {q.trim() && results.length > 0 ? (
        <div className="searchResults">
          {results.map((r) =>
            r.href.startsWith('http') ? (
              <a
                key={`${r.label}-${r.href}`}
                className="searchResult"
                href={r.href}
                target="_blank"
                rel="noreferrer"
              >
                {r.label}
              </a>
            ) : (
              <Link key={`${r.label}-${r.href}`} className="searchResult" to={r.href}>
                {r.label}
              </Link>
            ),
          )}
        </div>
      ) : null}
    </div>
  )
}
