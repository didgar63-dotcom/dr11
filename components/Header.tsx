
'use client'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import React, { useState } from 'react'

export default function Header({ currentLang }: { currentLang: string }) {
  const router = useRouter()
  const pathname = usePathname() || '/'
  const [open, setOpen] = useState(false)

  function switchTo(l: string) {
    router.push('/' + l)
  }

  return (
    <header className="header">
      <div className="container flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="logo select-none">دیدگر</div>
          <div className="hidden md:flex items-center gap-6 text-sm">
            <a href="#about" className="opacity-90 hover:opacity-100">درباره ما</a>
            <a href="#services" className="opacity-90 hover:opacity-100">خدمات</a>
            <a href="#contact" className="opacity-90 hover:opacity-100">تماس</a>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-2">
            <button onClick={() => switchTo('fa')} className={"px-3 py-1 rounded-full text-sm " + (currentLang==='fa' ? 'bg-white text-black' : '')}>FA</button>
            <button onClick={() => switchTo('en')} className={"px-3 py-1 rounded-full text-sm " + (currentLang==='en' ? 'bg-white text-black' : '')}>EN</button>
            <button onClick={() => switchTo('ar')} className={"px-3 py-1 rounded-full text-sm " + (currentLang==='ar' ? 'bg-white text-black' : '')}>AR</button>
          </div>

          <div className="md:hidden">
            <button onClick={() => setOpen(!open)} aria-label="open menu" className="btn-ghost">منو</button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="container mt-3 md:hidden">
          <div className="card flex flex-col gap-3 p-4">
            <a href="#about">درباره ما</a>
            <a href="#services">خدمات</a>
            <a href="#contact">تماس</a>
            <div className="flex gap-2 mt-2">
              <button onClick={() => switchTo('fa')} className="btn-ghost">FA</button>
              <button onClick={() => switchTo('en')} className="btn-ghost">EN</button>
              <button onClick={() => switchTo('ar')} className="btn-ghost">AR</button>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
