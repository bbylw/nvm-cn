export function Section({ id, title, kicker, children }) {
  return (
    <section className="doc-section reveal" id={id}>
      {kicker ? <p className="doc-kicker">{kicker}</p> : null}
      <h2>{title}</h2>
      {children}
    </section>
  )
}

export function Sub({ id, title, children }) {
  return (
    <div className="doc-sub reveal" id={id}>
      <h3>{title}</h3>
      {children}
    </div>
  )
}

export function Mini({ title, children }) {
  return (
    <div className="doc-mini">
      <h4>{title}</h4>
      {children}
    </div>
  )
}

const NOTE_TITLES = { note: '注意', warn: '警告', tip: '提示' }

export function Note({ type = 'note', title, children }) {
  return (
    <aside className={`note note-${type}`}>
      <span className="note-badge">{title || NOTE_TITLES[type]}</span>
      <div className="note-body">{children}</div>
    </aside>
  )
}

export function A({ href, children }) {
  return (
    <a href={href} target="_blank" rel="noreferrer">
      {children}
    </a>
  )
}
