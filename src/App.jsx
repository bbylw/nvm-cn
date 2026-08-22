import { useEffect, useState } from 'react'
import { ALL_IDS, NAV, VERSION } from './nav.js'
import Ticker from './components/Ticker.jsx'
import Features from './components/Features.jsx'
import { Hero, InstallSections } from './sections/intro-install.jsx'
import { UsageSections } from './sections/usage.jsx'
import { ReferenceSections } from './sections/reference-help.jsx'
import { HelpSections } from './sections/help.jsx'

function Sidebar({ active, onNavigate }) {
  return (
    <nav className="sidebar" aria-label="页面目录">
      {NAV.map((group) => (
        <div className="nav-group" key={group.group}>
          <p className="nav-group-title">{group.group}</p>
          <ul>
            {group.items.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={active === item.id ? 'active' : ''}
                  onClick={onNavigate}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ))}
      <div className="nav-spec corners" aria-hidden="true">
        <p className="nav-spec-title">SPEC</p>
        <p>support · latest only</p>
        <p>shells · posix</p>
        <p>git ≥ 1.7.10</p>
      </div>
    </nav>
  )
}

export default function App() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('intro')

  useEffect(() => {
    const spy = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id)
        }
      },
      { rootMargin: '-90px 0px -70% 0px' },
    )
    for (const id of ALL_IDS) {
      const el = document.getElementById(id)
      if (el) spy.observe(el)
    }

    const revealer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            revealer.unobserve(entry.target)
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.05 },
    )
    document.querySelectorAll('.reveal').forEach((el) => revealer.observe(el))

    return () => {
      spy.disconnect()
      revealer.disconnect()
    }
  }, [])

  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <button
            type="button"
            className="burger"
            aria-label="打开目录"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
            <span />
          </button>
          <a className="brand" href="#top">
            <svg viewBox="0 0 64 64" width="26" height="26" aria-hidden="true">
              <rect width="64" height="64" rx="14" fill="#101711" />
              <path
                d="M18 47V17l15 19V17"
                stroke="#49d06e"
                strokeWidth="7"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
              <circle cx="46" cy="44" r="4" fill="#d9a53f" />
            </svg>
            <strong>nvm</strong>
            <span className="brand-cn">Node 版本管理器</span>
          </a>
          <span className="version-badge">
            <i aria-hidden="true" />
            {VERSION}
          </span>
          <div className="header-spacer" />
          <nav className="header-nav" aria-label="快捷入口">
            <a href="#install-script">安装</a>
            <a href="#usage">用法</a>
            <a href="#problems">排错</a>
          </nav>
          <a
            className="gh-link"
            href="https://github.com/nvm-sh/nvm"
            target="_blank"
            rel="noreferrer"
          >
            GitHub ↗
          </a>
        </div>
        <div className="progress-bar" aria-hidden="true" />
      </header>

      {open ? <div className="drawer-mask" role="presentation" onClick={() => setOpen(false)} /> : null}

      <div className="layout">
        <aside className="sidebar-wrap">
          <Sidebar active={active} onNavigate={() => {}} />
        </aside>
        <div className={`mobile-sidebar ${open ? 'open' : ''}`}>
          <Sidebar active={active} onNavigate={() => setOpen(false)} />
        </div>

        <main className="content">
          <Hero />
          <Features />
          <Ticker />
          <InstallSections />
          <UsageSections />
          <ReferenceSections />
          <HelpSections />

          <footer className="site-footer">
            <div className="footer-grid">
              <div className="footer-col footer-brand">
                <p className="footer-logo">nvm</p>
                <p className="footer-note">
                  本页面是 nvm-sh/nvm 中文文档的非官方社区呈现，基于项目 README
                  翻译整理，内容以官方仓库为准。
                </p>
              </div>
              <div className="footer-col">
                <p className="footer-title">快速链接</p>
                <ul>
                  <li><a href="#install-script">安装与更新脚本</a></li>
                  <li><a href="#usage">基本用法</a></li>
                  <li><a href="#nvmrc">.nvmrc</a></li>
                  <li><a href="#problems">常见问题</a></li>
                </ul>
              </div>
              <div className="footer-col">
                <p className="footer-title">项目</p>
                <ul>
                  <li><a href="https://github.com/nvm-sh/nvm" target="_blank" rel="noreferrer">GitHub 仓库</a></li>
                  <li><a href={`https://github.com/nvm-sh/nvm/releases/tag/${VERSION}`} target="_blank" rel="noreferrer">{VERSION} 发行版</a></li>
                  <li><a href="https://github.com/nvm-sh/nvm/blob/master/LICENSE.md" target="_blank" rel="noreferrer">LICENSE.md</a></li>
                </ul>
              </div>
            </div>
            <div className="status-bar">
              <span>
                <i aria-hidden="true" /> latest · {VERSION}
              </span>
              <span>react · vite · bun</span>
              <span>© OpenJS Foundation / nvm 贡献者</span>
            </div>
          </footer>
        </main>
      </div>
    </>
  )
}
