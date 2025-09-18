
import React from 'react'

export default function Hero({ t, lang }: { t: any, lang: string }) {
  return (
    <section className="hero rounded-2xl p-8 mb-8" aria-label="hero">
      <div className="container flex flex-col lg:flex-row items-center gap-8">
        <div className="flex-1 z-10">
          <div className="kicker mb-3">{t.kicker || 'خدمات پژوهشی لاکچری'}</div>
          <h1 className="text-3xl lg:text-5xl font-extrabold leading-tight mb-4">{t.heroTitle}</h1>
          <p className="text-lg mb-6 opacity-90">{t.heroSubtitle}</p>
          <div className="flex gap-4">
            <a className="btn-primary" href="#contact" aria-label="شروع پروژه">{t.startProject}</a>
            <a className="btn-ghost" href="#services" aria-label="مشاهده خدمات">{t.servicesOverview || t.viewServices}</a>
          </div>
        </div>
        <div className="flex-1 z-10">
          <div className="placeholder-img" style={{height: '320px'}}>
            <div className="text-center">
              <div style={{fontWeight:700, marginBottom:8}}>{t.placeholderHero}</div>
              <div style={{fontSize:13, color:'#9ca3af'}}>برای بهترین نمایش تصویر هرو، فایل را در <code>public/images/hero.jpg</code> قرار دهید.</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
