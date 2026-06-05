import { useMemo } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getCategoryById } from '../data/nav'

export function CategoryPage() {
  const params = useParams()
  const categoryId = params.categoryId || ''

  const category = useMemo(() => getCategoryById(categoryId), [categoryId])

  if (!category) {
    return (
      <div className="page">
        <h1>未找到分类</h1>
        <Link to="/" className="pill">
          返回首页
        </Link>
      </div>
    )
  }

  return (
    <div className="page">
      <div className="pageHeader">
        <h1>{category.title}</h1>
        <div className="muted">{category.description}</div>
      </div>

      <div className="sections">
        {category.sections.map((s) => (
          <div key={s.id} className="section">
            <h2>{s.title}</h2>
            <div className="items">
              {s.items.map((it) => {
                if (it.type === 'external') {
                  return (
                    <a
                      key={it.id}
                      className="item"
                      href={it.url}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {it.title}
                      <span className="itemMeta">外链</span>
                    </a>
                  )
                }

                return (
                  <Link key={it.id} className="item" to={`/p/${it.path}`}>
                    {it.title}
                    <span className="itemMeta">Markdown</span>
                  </Link>
                )
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
