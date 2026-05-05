import { useMemo, useState } from 'react'
import { aboutBrandLabel, aboutParagraphs, aboutPhoto } from '../data/about'

function AboutSection() {
  const [imageFailed, setImageFailed] = useState(false)

  const paragraphs = useMemo(
    () => aboutParagraphs.filter((paragraph) => paragraph.trim().length > 0),
    [],
  )

  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="section-anchor px-6 py-16 sm:py-20"
    >
      <div className="about-shell mx-auto grid w-full max-w-6xl gap-8 rounded-[36px] border px-5 py-8 sm:px-8 sm:py-10 lg:grid-cols-[0.88fr_1.12fr] lg:items-center">
        <div className="about-photo-shell relative overflow-hidden rounded-[30px] border">
          {!imageFailed ? (
            <img
              src={aboutPhoto.src}
              alt={aboutPhoto.alt}
              loading="lazy"
              decoding="async"
              className="about-photo h-full w-full object-cover"
              onError={() => setImageFailed(true)}
            />
          ) : (
            <div className="about-photo-fallback flex h-full min-h-[360px] flex-col justify-between p-6 sm:p-8">
              <span className="about-photo-badge text-xs font-semibold uppercase tracking-[0.22em]">
                portrait unavailable
              </span>
              <div className="space-y-3">
                <p className="about-photo-title text-2xl font-semibold">天杰</p>
                <p className="about-photo-copy text-sm leading-7 sm:text-base">
                  人像资源暂时不可用，但 About Section 的结构、文案与品牌表达仍然保持稳定呈现。
                </p>
              </div>
            </div>
          )}
        </div>

        <div className="flex flex-col gap-6">
          <div className="space-y-4">
            <p className="about-kicker text-xs font-semibold uppercase tracking-[0.24em]">About</p>
            <h2 id="about-title" className="about-title text-3xl font-semibold sm:text-4xl">
              用前端、叙事与秩序感，把一个人的气质做成可以被浏览的空间。
            </h2>
          </div>

          <div className="space-y-4">
            {paragraphs.length > 0 ? (
              paragraphs.map((paragraph) => (
                <p key={paragraph} className="about-copy text-sm leading-7 sm:text-base">
                  {paragraph}
                </p>
              ))
            ) : (
              <p className="about-copy text-sm leading-7 sm:text-base">
                个人简介暂未更新，但区域结构和品牌标签会保持稳定呈现。
              </p>
            )}
          </div>

          <div className="about-brand-chip inline-flex w-fit items-center rounded-full border px-5 py-2.5 text-sm font-semibold tracking-[0.18em]">
            {aboutBrandLabel}
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutSection
