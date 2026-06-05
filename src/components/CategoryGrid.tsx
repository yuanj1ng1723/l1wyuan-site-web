import type { NavCategory } from '../types/nav'
import { Link } from 'react-router-dom'

export function CategoryGrid({ categories }: { categories: NavCategory[] }) {
  return (
    <div className="grid">
      {categories.map((c) => (
        <Link key={c.id} className="card" to={`/c/${c.id}`}>
          <div className="cardTitle">{c.title}</div>
          <div className="cardDesc">{c.description}</div>
          <div className="cardCta">进入</div>
        </Link>
      ))}
    </div>
  )
}
