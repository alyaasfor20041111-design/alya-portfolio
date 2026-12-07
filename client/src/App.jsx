import { useState } from 'react'
import logo from './assets/logo-icon.svg'
import alya from './assets/images/alya.png'

function App() {
  const [dark, setDark] = useState(false)

  const toggleTheme = () => {
    document.documentElement.classList.toggle('dark', !dark)
    setDark(!dark)
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-8 p-8 text-center">
      <img src={logo} alt="شعار عليا" className="w-20 h-20" />

      <div>
        <p className="font-hand text-4xl text-pink" dir="ltr">hello, I'm</p>
        <h1 className="font-ruqaa font-bold text-7xl">
          عليا <span className="text-pink">عصفور</span>
        </h1>
      </div>

      <img src={alya} alt="رسمة عليا الكرتونية" className="w-40 h-40 rounded-full object-cover object-top bg-sun-soft" />

      <p className="text-mut max-w-md">الهوية جاهزة: الألوان، الخطوط، والوضع الداكن.</p>

      <div className="flex flex-wrap justify-center gap-3">
        <span className="rounded-full border border-line px-4 py-1 text-base">كود نظيف</span>
        <span className="rounded-full bg-sun-soft px-4 py-1 text-base font-semibold">مسابقة برمجية 2026</span>
        <span className="font-mono text-sm tracking-widest text-pink self-center" dir="ltr">01 — ABOUT</span>
      </div>

      <button
        type="button"
        onClick={toggleTheme}
        className="rounded-2xl bg-pink px-8 py-4 font-bold text-white cursor-pointer hover:opacity-90"
      >
        {dark ? 'الوضع الفاتح ☀' : 'الوضع الداكن ☾'}
      </button>
    </main>
  )
}

export default App
