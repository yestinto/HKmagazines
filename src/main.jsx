import React, { useState } from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'

// These presets give beginners a few Hong Kong magazine-inspired starting points.
// They are simple JavaScript objects, so you can edit the text and colors easily.
const layoutPresets = [
  {
    name: 'Neon City Weekly',
    title: 'HK NIGHT GUIDE',
    subtitle: 'Food, fashion, and stories after dark',
    issueDate: 'June 2026',
    coverPerson: 'Avery Chan',
    mainHeadline: 'Inside the new wave of Mong Kok creators',
    articles: ['Best dai pai dong bites', 'Neon signs we still love', 'Weekend MTR photo walk'],
    theme: 'neon',
  },
  {
    name: 'Harbour Lifestyle',
    title: 'HARBOUR LIVING',
    subtitle: 'Fresh ideas from both sides of Victoria Harbour',
    issueDate: 'Summer Issue',
    coverPerson: 'Jordan Lee',
    mainHeadline: 'A calmer way to explore Central',
    articles: ['Tiny flats, big style', 'Coffee stops in Sheung Wan', 'Ferry rides at golden hour'],
    theme: 'harbour',
  },
  {
    name: 'Street Culture Zine',
    title: 'STREET BEAT HK',
    subtitle: 'Youth culture, sneakers, music, and art',
    issueDate: 'Issue 01',
    coverPerson: 'Mika Wong',
    mainHeadline: 'The artists turning alleys into galleries',
    articles: ['Sham Shui Po thrift map', 'Local bands to watch', 'Poster walls of Wan Chai'],
    theme: 'sunset',
  },
]

// Color themes are intentionally small and readable for beginners.
const themes = {
  neon: {
    label: 'Neon pink',
    background: 'linear-gradient(145deg, #1b0647, #07133f 50%, #0b0f24)',
    accent: '#ff3bd4',
    secondary: '#39f5ff',
  },
  harbour: {
    label: 'Harbour blue',
    background: 'linear-gradient(145deg, #d7f3ff, #4ea3d8 55%, #133c63)',
    accent: '#034078',
    secondary: '#f7c948',
  },
  sunset: {
    label: 'Sunset orange',
    background: 'linear-gradient(145deg, #ffdfba, #ff7a45 48%, #80205f)',
    accent: '#7c1d6f',
    secondary: '#fff3b0',
  },
}

function App() {
  const [page, setPage] = useState('home')

  return (
    <div className="app-shell">
      <nav className="top-nav">
        <button className="logo-button" onClick={() => setPage('home')}>HK Magazine Maker</button>
        <div className="nav-links">
          <button onClick={() => setPage('home')}>Home</button>
          <button onClick={() => setPage('editor')}>Editor</button>
        </div>
      </nav>

      {page === 'home' ? <HomePage onStart={() => setPage('editor')} /> : <EditorPage />}
    </div>
  )
}

function HomePage({ onStart }) {
  return (
    <main className="home-page">
      <section className="hero-card">
        <p className="eyebrow">Beginner-friendly React prototype</p>
        <h1>Design a Hong Kong-style magazine cover in minutes.</h1>
        <p>
          Choose a preset, edit simple fields, and watch the cover preview update live.
          The fake AI buttons use placeholder ideas only, so no API keys are needed.
        </p>
        <button className="primary-button" onClick={onStart}>Open the editor</button>
      </section>

      <section className="feature-grid" aria-label="App features">
        <div>
          <h2>Live preview</h2>
          <p>Every text and color change appears immediately on the magazine cover.</p>
        </div>
        <div>
          <h2>Local only</h2>
          <p>No backend, database, authentication, payment, or real AI service yet.</p>
        </div>
        <div>
          <h2>Easy to edit</h2>
          <p>Plain JavaScript and CSS keep the project approachable for beginners.</p>
        </div>
      </section>
    </main>
  )
}

function EditorPage() {
  const [magazine, setMagazine] = useState(layoutPresets[0])

  // This helper updates one field while keeping the rest of the magazine data.
  function updateField(field, value) {
    setMagazine({ ...magazine, [field]: value })
  }

  // This helper updates one of the three smaller article headline fields.
  function updateArticle(index, value) {
    const nextArticles = [...magazine.articles]
    nextArticles[index] = value
    setMagazine({ ...magazine, articles: nextArticles })
  }

  function applyPreset(preset) {
    setMagazine(preset)
  }

  function generateCoverIdea() {
    setMagazine({
      ...magazine,
      subtitle: 'A bold local issue made with placeholder ideas',
      coverPerson: 'Kai Ho',
      mainHeadline: 'The creative comeback of Hong Kong neighbourhoods',
    })
  }

  function suggestHeadlines() {
    setMagazine({
      ...magazine,
      articles: ['Where to sketch the skyline', 'New cafes under old signs', 'Style notes from Causeway Bay'],
    })
  }

  return (
    <main className="editor-page">
      <section className="editor-panel" aria-label="Magazine editor controls">
        <div className="section-heading">
          <p className="eyebrow">Magazine editor</p>
          <h1>Customize your cover</h1>
        </div>

        <div className="preset-row">
          {layoutPresets.map((preset) => (
            <button key={preset.name} onClick={() => applyPreset(preset)}>{preset.name}</button>
          ))}
        </div>

        <label>
          Magazine title
          <input value={magazine.title} onChange={(event) => updateField('title', event.target.value)} />
        </label>
        <label>
          Subtitle
          <input value={magazine.subtitle} onChange={(event) => updateField('subtitle', event.target.value)} />
        </label>
        <label>
          Issue date
          <input value={magazine.issueDate} onChange={(event) => updateField('issueDate', event.target.value)} />
        </label>
        <label>
          Cover person name
          <input value={magazine.coverPerson} onChange={(event) => updateField('coverPerson', event.target.value)} />
        </label>
        <label>
          Main headline
          <textarea value={magazine.mainHeadline} onChange={(event) => updateField('mainHeadline', event.target.value)} />
        </label>

        {magazine.articles.map((article, index) => (
          <label key={index}>
            Smaller article headline {index + 1}
            <input value={article} onChange={(event) => updateArticle(index, event.target.value)} />
          </label>
        ))}

        <label>
          Color theme
          <select value={magazine.theme} onChange={(event) => updateField('theme', event.target.value)}>
            {Object.entries(themes).map(([themeKey, theme]) => (
              <option key={themeKey} value={themeKey}>{theme.label}</option>
            ))}
          </select>
        </label>

        <div className="mock-actions">
          <button onClick={generateCoverIdea}>Generate cover idea</button>
          <button onClick={suggestHeadlines}>Suggest headlines</button>
        </div>
      </section>

      <MagazinePreview magazine={magazine} />
    </main>
  )
}

function MagazinePreview({ magazine }) {
  const theme = themes[magazine.theme]

  return (
    <section className="preview-panel" aria-label="Live magazine cover preview">
      <p className="eyebrow">Live preview</p>
      <div className="magazine-cover" style={{ background: theme.background }}>
        <div className="cover-topline" style={{ color: theme.secondary }}>{magazine.issueDate}</div>
        <h2>{magazine.title}</h2>
        <p className="cover-subtitle">{magazine.subtitle}</p>

        <div className="cover-person-card" style={{ borderColor: theme.secondary }}>
          <span>Cover story</span>
          <strong>{magazine.coverPerson}</strong>
        </div>

        <h3 style={{ color: theme.secondary }}>{magazine.mainHeadline}</h3>

        <ul className="cover-articles">
          {magazine.articles.map((article, index) => (
            <li key={index} style={{ borderColor: theme.accent }}>{article}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}

createRoot(document.getElementById('root')).render(<App />)
