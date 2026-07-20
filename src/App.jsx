import { useEffect, useRef, useState } from 'react'
import { foundationMap, foundations } from './data/foundations.js'
import { dayWithinLevel, journey, levelForDay, levels } from './data/journey.js'

const NEW_LABEL = 'New affirmation inspired by the teachings of Florence Scovel Shinn'
const STORAGE_KEY = 'affirmation-studio-progress-v1'

const blankProgress = () => ({
  startDate: new Date().toISOString().slice(0, 10),
  counts: {},
  intentions: {},
})

function readProgress() {
  try {
    return { ...blankProgress(), ...JSON.parse(localStorage.getItem(STORAGE_KEY)) }
  } catch {
    return blankProgress()
  }
}

const daysSince = (date) => {
  const start = new Date(`${date}T12:00:00`)
  const now = new Date()
  return Math.max(0, Math.floor((now - start) / 86400000))
}

function Icon({ name, size = 22 }) {
  const paths = {
    today: <><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.66 6.34l1.41-1.41"/></>,
    journey: <><circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2.1 4.9-4.9 2.1 2.1-4.9 4.9-2.1Z"/></>,
    library: <><path d="M4 4h5v16H4zM10 4h5v16h-5zM16 5h4v15h-4z"/></>,
    settings: <><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06-2.83 2.83-.06-.06A1.7 1.7 0 0 0 15 19.4a1.7 1.7 0 0 0-1 .6 1.7 1.7 0 0 0-.4 1.1V21H9.6v-.09A1.7 1.7 0 0 0 8.54 19.4a1.7 1.7 0 0 0-1.88.34l-.06.06-2.83-2.83.06-.06A1.7 1.7 0 0 0 4.2 15a1.7 1.7 0 0 0-1.6-1H2.5v-4h.1A1.7 1.7 0 0 0 4.2 9a1.7 1.7 0 0 0-.34-1.88l-.06-.06L6.63 4.2l.06.06A1.7 1.7 0 0 0 8.57 4a1.7 1.7 0 0 0 1-1.6V2.3h4v.1a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.88-.34l.06-.06 2.83 2.83-.06.06A1.7 1.7 0 0 0 19 8.37a1.7 1.7 0 0 0 1.6 1h.1v4h-.1a1.7 1.7 0 0 0-1.2 1.63Z"/></>,
    chevron: <path d="m8 10 4 4 4-4"/>,
    close: <path d="M6 6l12 12M18 6 6 18"/>,
    arrowRight: <path d="M5 12h14M14 7l5 5-5 5"/>,
    arrowLeft: <path d="M19 12H5M10 7l-5 5 5 5"/>,
    search: <><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></>,
    check: <path d="m5 12 4 4L19 6"/>,
  }
  return <svg aria-hidden="true" className="icon" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>
}

function SourceDisclosure({ sourceIds, compact = false }) {
  return (
    <details className={`source-disclosure ${compact ? 'compact' : ''}`}>
      <summary>Source foundation <Icon name="chevron" size={18} /></summary>
      <div className="source-stack">
        {sourceIds.map((id) => {
          const source = foundationMap[id]
          if (!source) return null
          return (
            <article className="source-note" key={id}>
              <p className="source-attribution">{source.attribution}</p>
              <blockquote>{source.text}</blockquote>
              <p className="source-citation"><cite>{source.work}</cite> · {source.location}</p>
              <p className="source-use">Why it matters: {source.use}</p>
            </article>
          )
        })}
      </div>
    </details>
  )
}

function SpokenDots({ count }) {
  return (
    <div className="spoken-status" aria-label={`${count} of 3 spoken`}>
      <div className="spoken-dots">{[1, 2, 3].map((n) => <span key={n} className={n <= count ? 'filled' : ''} />)}</div>
      <span>{count} of 3 spoken</span>
    </div>
  )
}

function AffirmationCard({ affirmation, index, count, active, onSpeak }) {
  return (
    <article className={`affirmation-card ${active ? 'active' : ''}`}>
      <span className="card-number" aria-hidden="true">{index + 1}</span>
      <div className="affirmation-copy">
        <h3>{affirmation.text}</h3>
        <p className="new-label">{NEW_LABEL}</p>
        <SourceDisclosure sourceIds={affirmation.sources} />
      </div>
      <div className="affirmation-actions">
        <SpokenDots count={count} />
        <button className="speak-button" disabled={count >= 3} onClick={onSpeak}>
          {count >= 3 ? <><Icon name="check" size={19} /> Complete</> : 'I spoke this'}
        </button>
      </div>
    </article>
  )
}

function WeekRail({ dayNumber }) {
  const labels = ['M', 'T', 'W', 'T', 'F', 'S', 'S']
  const active = (dayNumber - 1) % 7
  return <div className="week-rail" aria-label={`Day ${active + 1} of this level`}>{labels.map((label, index) => <div className={index === active ? 'active' : index < active ? 'passed' : ''} key={`${label}-${index}`}><span>{label}</span><i /></div>)}</div>
}

function PathRail({ currentLevel }) {
  const currentIndex = levels.findIndex((item) => item.id === currentLevel.id)
  return (
    <aside className="path-rail">
      <p className="eyebrow">Your path</p>
      <p className="muted">Current level</p>
      <h2>{currentLevel.number} · {currentLevel.name}</h2>
      <div className="path-drawing" aria-hidden="true">
        <svg viewBox="0 0 240 210"><path d="M42 196C76 178 86 152 72 129c-18-30 7-54 43-57 32-3 48-18 60-54"/><path d="M59 195c26-20 30-41 17-63M84 120c5-22 25-36 51-38M148 71c14-9 22-24 26-42"/><circle cx="42" cy="196" r="7"/><path d="m159 42 17-25 17 25M170 42l14-18 17 18"/></svg>
      </div>
      {currentIndex < levels.length - 1 ? <><p className="muted">Next level</p><h3>{levels[currentIndex + 1].number} · {levels[currentIndex + 1].name}</h3></> : <><p className="muted">Final level</p><h3>Practice continues</h3></>}
      <div className="intention-side">
        <p className="eyebrow">Today’s intention</p>
        <p>Speak each statement slowly enough to hear it.</p>
      </div>
      <Botanical />
    </aside>
  )
}

function Botanical() {
  return <svg className="botanical" aria-hidden="true" viewBox="0 0 180 180"><path d="M84 172c4-54 0-92-21-142M81 137c-23-12-38-34-42-57M75 116c20-14 30-32 31-54M68 91C52 79 47 65 48 48M83 142c19-8 31-21 37-40M60 76c-18 0-31-7-39-20M97 83c15-5 25-15 30-29"/><path d="M40 79c-12-10-17 8-2 13 15-2 14-19 2-13ZM105 61c-5-14 13-13 14 2-7 13-22 10-14-2ZM120 102c7-13 21-1 11 10-14 5-21-9-11-10ZM48 48c-4-13 12-14 16-2-4 14-19 14-16 2ZM21 56c-10-9 3-19 12-10 3 13-11 19-12 10Z"/></svg>
}

function TodayView({ dayIndex, progress, setProgress, onPractice }) {
  const today = journey[dayIndex]
  const currentLevel = levelForDay(dayIndex)
  const counts = today.affirmations.map((item) => progress.counts[item.id] ?? 0)
  const dateLabel = new Intl.DateTimeFormat('en-US', { weekday: 'long', month: 'long', day: 'numeric' }).format(new Date())
  const intention = progress.intentions[dayIndex] ?? today.intention

  const increment = (id) => setProgress((previous) => ({
    ...previous,
    counts: { ...previous.counts, [id]: Math.min(3, (previous.counts[id] ?? 0) + 1) },
  }))

  return (
    <div className="today-layout">
      <main className="today-main">
        <section className="today-intro">
          <div>
            <p className="kicker">Day {dayIndex + 1} of {journey.length}</p>
            <h1>Good {new Date().getHours() < 12 ? 'morning' : new Date().getHours() < 18 ? 'afternoon' : 'evening'}</h1>
            <p className="subtitle">Three words of truth for your day.</p>
          </div>
          <div className="level-heading"><span>{currentLevel.name}</span> · Day {dayWithinLevel(dayIndex)} of 7</div>
        </section>
        <div className="date-line"><span aria-hidden="true">◫</span> {dateLabel}</div>
        <WeekRail dayNumber={dayWithinLevel(dayIndex)} />
        <section className="daily-cards" aria-label="Today's affirmations">
          {today.affirmations.map((affirmation, index) => (
            <AffirmationCard
              key={affirmation.id}
              affirmation={affirmation}
              index={index}
              count={counts[index]}
              active={counts[index] < 3 && counts.slice(0, index).every((value) => value >= 3)}
              onSpeak={() => increment(affirmation.id)}
            />
          ))}
        </section>
        <button className="practice-button" onClick={onPractice}>Begin spoken practice <Icon name="arrowRight" /></button>
        <section className="mobile-intention">
          <label htmlFor="intention">Today’s intention</label>
          <textarea id="intention" value={intention} onChange={(event) => setProgress((previous) => ({ ...previous, intentions: { ...previous.intentions, [dayIndex]: event.target.value } }))} />
        </section>
      </main>
      <PathRail currentLevel={currentLevel} />
    </div>
  )
}

function JourneyView({ currentDay, progress, onSelect }) {
  return (
    <main className="page-shell journey-page">
      <div className="page-heading">
        <p className="kicker">Your 28-day path</p>
        <h1>Begin simply. Grow steadily.</h1>
        <p>Each level adds one layer: first the words, then trust, then guidance, then expression.</p>
      </div>
      <div className="level-list">
        {levels.map((level) => {
          const start = (level.number - 1) * 7
          const completed = journey.slice(start, start + 7).filter((day) => day.affirmations.every((item) => (progress.counts[item.id] ?? 0) >= 3)).length
          return (
            <section className={`level-section ${currentDay >= start ? '' : 'locked'}`} key={level.id}>
              <div className="level-number">{level.number}</div>
              <div className="level-copy"><p className="eyebrow">Days {level.days}</p><h2>{level.name}</h2><p>{level.short}</p></div>
              <div className="level-progress"><strong>{completed}/7</strong><span>days complete</span></div>
              <div className="day-grid">
                {journey.slice(start, start + 7).map((item, offset) => {
                  const index = start + offset
                  const isDone = item.affirmations.every((affirmation) => (progress.counts[affirmation.id] ?? 0) >= 3)
                  const isLocked = index > currentDay
                  return <button key={item.title} disabled={isLocked} className={index === currentDay ? 'current' : ''} onClick={() => onSelect(index)}><span>{index + 1}</span><b>{item.title}</b>{isDone && <Icon name="check" size={17} />}</button>
                })}
              </div>
            </section>
          )
        })}
      </div>
    </main>
  )
}

function LibraryView() {
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('All')
  const works = ['All', ...new Set(foundations.map((item) => item.work))]
  const results = foundations.filter((item) => {
    const haystack = `${item.text} ${item.theme} ${item.work}`.toLowerCase()
    return (filter === 'All' || item.work === filter) && haystack.includes(query.toLowerCase())
  })
  return (
    <main className="page-shell library-page">
      <div className="page-heading library-heading">
        <div><p className="kicker">Approved foundations</p><h1>The source library</h1><p>Original language stays untouched here. New daily statements are kept separate and clearly labeled.</p></div>
        <label className="search-box"><Icon name="search"/><span className="sr-only">Search the source library</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search words or themes" /></label>
      </div>
      <div className="filter-row" aria-label="Filter by book">{works.map((work) => <button className={filter === work ? 'active' : ''} key={work} onClick={() => setFilter(work)}>{work === 'All' ? 'All books' : work}</button>)}</div>
      <p className="results-count">{results.length} source {results.length === 1 ? 'foundation' : 'foundations'}</p>
      <section className="library-list">
        {results.map((source) => <article className="library-item" key={source.id}>
          <div className="library-meta"><span>{source.theme}</span><p>{source.attribution}</p></div>
          <blockquote>{source.text}</blockquote>
          <p className="source-citation"><cite>{source.work}</cite> · {source.location}</p>
          <details><summary>Why it matters <Icon name="chevron" size={17}/></summary><p>{source.use}</p></details>
        </article>)}
      </section>
    </main>
  )
}

function PracticeMode({ affirmations, progress, setProgress, onClose }) {
  const firstIncomplete = affirmations.findIndex((item) => (progress.counts[item.id] ?? 0) < 3)
  const [index, setIndex] = useState(firstIncomplete === -1 ? 0 : firstIncomplete)
  const item = affirmations[index]
  const count = progress.counts[item.id] ?? 0
  const spokenRef = useRef(null)
  useEffect(() => spokenRef.current?.focus(), [index])
  const increment = () => {
    const nextCount = Math.min(3, count + 1)
    setProgress((previous) => ({ ...previous, counts: { ...previous.counts, [item.id]: nextCount } }))
    if (nextCount === 3 && index < affirmations.length - 1) window.setTimeout(() => setIndex(index + 1), 350)
  }
  return <div className="practice-mode" role="dialog" aria-modal="true" aria-label="Spoken practice">
    <header><span>Affirmation Studio</span><strong>Spoken practice</strong><button ref={spokenRef} onClick={onClose} aria-label="Close spoken practice"><Icon name="close" size={29}/></button></header>
    <main>
      <div className="practice-words">
        <p className="practice-number">Affirmation {index + 1} of {affirmations.length}</p>
        <h1>{item.text}</h1>
        <p className="new-label">{NEW_LABEL}</p>
      </div>
      <div className="sun-mark">✳</div>
      <p className="breath-cue">Take one easy breath. Speak the words slowly.</p>
      <div className="practice-actions">
        <button className="practice-spoke" onClick={increment} disabled={count >= 3}>{count >= 3 ? <><Icon name="check"/> Spoken three times</> : 'I spoke this'}</button>
      </div>
      <SpokenDots count={count} />
      <div className="practice-nav">
        <button disabled={index === 0} onClick={() => setIndex(index - 1)}><Icon name="arrowLeft"/> Previous</button>
        <span>Affirmation {index + 1} of {affirmations.length}</span>
        <button disabled={index === affirmations.length - 1} onClick={() => setIndex(index + 1)}>Next <Icon name="arrowRight"/></button>
      </div>
      <SourceDisclosure sourceIds={item.sources} compact />
    </main>
    <Botanical />
  </div>
}

function Settings({ onClose, onReset }) {
  const [confirmReset, setConfirmReset] = useState(false)
  return <div className="modal-backdrop" role="presentation" onMouseDown={onClose}><section className="settings-modal" role="dialog" aria-modal="true" aria-labelledby="settings-title" onMouseDown={(event) => event.stopPropagation()}>
    <button className="modal-close" onClick={onClose} aria-label="Close settings"><Icon name="close"/></button>
    <p className="kicker">Private on this device</p><h2 id="settings-title">Practice settings</h2>
    <div className="settings-row"><div><strong>Daily rhythm</strong><p>Three affirmations, spoken three times each.</p></div><span>3 × 3</span></div>
    <div className="settings-row"><div><strong>Progress storage</strong><p>Your journey is stored only in this browser.</p></div><span>Local</span></div>
    {!confirmReset ? <button className="reset-button" onClick={() => setConfirmReset(true)}>Reset my 28-day journey</button> : <div className="reset-confirm" role="alert">
      <p>This clears every spoken count, intention, and the current start date.</p>
      <div><button onClick={() => setConfirmReset(false)}>Keep my progress</button><button onClick={onReset}>Yes, reset my journey</button></div>
    </div>}
  </section></div>
}

function App() {
  const [progress, setProgress] = useState(readProgress)
  const [tab, setTab] = useState('today')
  const [selectedDay, setSelectedDay] = useState(null)
  const [practice, setPractice] = useState(false)
  const [settings, setSettings] = useState(false)
  const currentDay = Math.min(journey.length - 1, daysSince(progress.startDate))
  const dayIndex = selectedDay ?? currentDay
  const selected = journey[dayIndex]

  useEffect(() => localStorage.setItem(STORAGE_KEY, JSON.stringify(progress)), [progress])
  useEffect(() => {
    const onKey = (event) => event.key === 'Escape' && (setPractice(false), setSettings(false))
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const nav = [
    { id: 'today', label: 'Today', icon: 'today' },
    { id: 'journey', label: 'Journey', icon: 'journey' },
    { id: 'library', label: 'Library', icon: 'library' },
  ]

  const goToDay = (index) => { setSelectedDay(index); setTab('today'); window.scrollTo({ top: 0, behavior: 'smooth' }) }
  const reset = () => { setProgress(blankProgress()); setSelectedDay(null); setSettings(false) }

  return <div className="app-shell">
    <header className="site-header">
      <button className="wordmark" onClick={() => setTab('today')}>Affirmation Studio</button>
      <nav className="desktop-nav" aria-label="Main navigation">{nav.map((item) => <button key={item.id} className={tab === item.id ? 'active' : ''} onClick={() => setTab(item.id)}>{item.label}</button>)}</nav>
      <button className="settings-button" onClick={() => setSettings(true)} aria-label="Open settings"><Icon name="settings" size={27}/></button>
    </header>

    {tab === 'today' && <TodayView dayIndex={dayIndex} progress={progress} setProgress={setProgress} onPractice={() => setPractice(true)}/>} 
    {tab === 'journey' && <JourneyView currentDay={currentDay} progress={progress} onSelect={goToDay}/>} 
    {tab === 'library' && <LibraryView/>}

    <nav className="mobile-nav" aria-label="Main navigation">{nav.map((item) => <button key={item.id} className={tab === item.id ? 'active' : ''} onClick={() => setTab(item.id)}><Icon name={item.icon}/><span>{item.label}</span></button>)}</nav>
    {tab === 'today' && <button className="mobile-practice" onClick={() => setPractice(true)}>Begin spoken practice</button>}
    {practice && <PracticeMode affirmations={selected.affirmations} progress={progress} setProgress={setProgress} onClose={() => setPractice(false)}/>} 
    {settings && <Settings onClose={() => setSettings(false)} onReset={reset}/>} 
  </div>
}

export default App
