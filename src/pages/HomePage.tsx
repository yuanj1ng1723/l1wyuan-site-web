import { navData } from '../data/nav'
import { CategoryGrid } from '../components/CategoryGrid'
import { ExternalLinks } from '../components/ExternalLinks'
import { SearchBox } from '../components/SearchBox'

export function HomePage() {
  return (
    <div className="home">
      <header className="hero">
        <div className="heroTitle">{navData.site.name}</div>
        <div className="heroTagline">{navData.site.tagline}</div>
        <div className="heroRow">
          <ExternalLinks links={navData.site.externalLinks} />
          <SearchBox />
        </div>
      </header>

      <section className="block">
        <div className="blockTitle">分类</div>
        <CategoryGrid categories={navData.categories} />
      </section>

      <footer className="footer">
        <div className="muted">© {new Date().getFullYear()} {navData.site.name}</div>
      </footer>
    </div>
  )
}
