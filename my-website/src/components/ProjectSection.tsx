import { useState } from 'react'
import type { ProjectItem } from '../data/projects'
import { projects } from '../data/projects'

function ProjectCard({ project }: { project: ProjectItem }) {
  const [imageFailed, setImageFailed] = useState(false)

  return (
    <article className="project-card group overflow-hidden rounded-[28px] border p-4 sm:p-5">
      <div className="project-image-shell overflow-hidden rounded-[22px] border">
        {project.imageSrc && !imageFailed ? (
          <img
            src={project.imageSrc}
            alt={project.imageAlt}
            loading="lazy"
            decoding="async"
            className="project-image h-full w-full object-cover"
            onError={() => setImageFailed(true)}
          />
        ) : (
          <div className="project-image-fallback flex h-full min-h-[220px] flex-col justify-between p-6">
            <span className="project-fallback-badge text-xs font-semibold uppercase tracking-[0.18em]">
              screenshot unavailable
            </span>
            <div>
              <p className="project-fallback-title text-xl font-semibold">{project.name}</p>
              <p className="project-fallback-copy mt-3 text-sm leading-6">项目截图暂不可用，但内容结构和链接仍然保持稳定可访问。</p>
            </div>
          </div>
        )}
      </div>

      <div className="mt-5 flex items-start justify-between gap-4">
        <div>
          <p className="project-accent text-xs font-semibold uppercase tracking-[0.18em]">{project.accent}</p>
          <h3 className="project-title mt-2 text-2xl font-semibold">{project.name}</h3>
        </div>
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noreferrer"
          className="project-link shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          GitHub
        </a>
      </div>

      <p className="project-insight mt-4 text-sm leading-7 sm:text-base">{project.insight}</p>
    </article>
  )
}

function ProjectSection() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="section-anchor px-6 py-18 sm:py-20">
      <div className="project-showcase-shell mx-auto max-w-6xl rounded-[36px] border px-5 py-8 sm:px-8 sm:py-10">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="project-showcase-kicker text-xs font-semibold uppercase tracking-[0.24em]">Project Showcase</p>
            <h2 id="projects-title" className="project-showcase-title mt-3 text-3xl font-semibold sm:text-4xl">
              让作品本身，替我继续说话。
            </h2>
          </div>
          <p className="project-showcase-summary max-w-xl text-sm leading-7 sm:text-base">
            这里展示我近期最有代表性的 4 个项目。它们覆盖数据产品、协作体验、设计系统和信息密度控制，重点体现我对界面结构、主题系统和前端交互的理解。
          </p>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:gap-6">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default ProjectSection
