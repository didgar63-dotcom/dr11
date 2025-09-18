
import React from 'react'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <div className="logo mb-2">دیدگر</div>
          <div className="text-sm">پلتفرم برتر انجام پروژه‌های پژوهشی و خدمات علمی. طراحی لاکچری، پشتیبانی حرفه‌ای.</div>
        </div>
        <div>
          <div className="text-sm font-semibold mb-2">خدمات</div>
          <ul className="text-sm space-y-1">
            <li>نگارش مقاله</li>
            <li>آنالیز داده</li>
            <li>توسعه نرم‌افزار</li>
          </ul>
        </div>
        <div>
          <div className="text-sm font-semibold mb-2">تماس</div>
          <div className="text-sm">info@didgaronline.ir</div>
          <div className="text-sm">تهران، ایران</div>
        </div>
      </div>
      <div className="container text-center mt-6 text-sm opacity-70">© {new Date().getFullYear()} دیدگر — همه حقوق محفوظ است.</div>
    </footer>
  )
}
