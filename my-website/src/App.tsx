import { useEffect, useState } from 'react'
import AboutSection from './components/AboutSection'
import ParticleCanvas from './components/ParticleCanvas'
import ProjectSection from './components/ProjectSection'
import SiteNavigation from './components/SiteNavigation'

type Theme = 'light' | 'dark'

function getInitialTheme(): Theme {
  const savedTheme = localStorage.getItem('theme')
  if (savedTheme === 'light' || savedTheme === 'dark') {
    return savedTheme
  }

  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function App() {
  const [theme, setTheme] = useState<Theme>(() => getInitialTheme())

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('theme', theme)
  }, [theme])

  const handleThemeToggle = () => {
    setTheme((currentTheme) => (currentTheme === 'dark' ? 'light' : 'dark'))
  }

  return (
    <>
      <SiteNavigation theme={theme} onToggleTheme={handleThemeToggle} />

      <main id="main-content" className="site-root min-h-screen">
        <section
          id="home"
          aria-labelledby="hero-title"
          className="section-anchor hero-surface hero-viewport relative overflow-hidden px-6 py-16 flex items-center justify-center text-center"
        >
          <div className="absolute inset-0 z-0">
            <ParticleCanvas />
          </div>

          <div className="relative z-10 w-full max-w-3xl space-y-6">
            <p className="hero-kicker text-sm font-medium uppercase tracking-[0.2em]">个人品牌</p>
            <h1 id="hero-title" className="hero-title text-4xl font-bold sm:text-5xl md:text-6xl">
              天杰
            </h1>
            <p className="hero-role text-xl">前端工程师</p>
            <p className="hero-summary mx-auto max-w-2xl text-base leading-7 sm:text-lg">
              我专注于构建高质量的 Web 体验，把想法打磨成真正有用的产品。
            </p>
            <a
              href="#projects"
              className="hero-cta inline-flex rounded-full px-6 py-3 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              查看项目
            </a>
          </div>
        </section>

        <ProjectSection />
        <AboutSection />

        <section id="contact" aria-labelledby="contact-title" className="section-anchor px-6 py-16">
          <div className="projects-card mx-auto w-full max-w-5xl rounded-2xl border p-8 text-left">
            <h2 id="contact-title" className="text-2xl font-semibold">联系我</h2>
            <p className="projects-summary mt-3">
              如果你想聊合作、产品想法或前端实现，欢迎通过这里预留的联系信息找到我。
            </p>
          </div>
        </section>
      </main>
    </>
  )
}

export default App
