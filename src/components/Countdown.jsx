import { useEffect, useState } from 'react'
export default function Countdown({ date }) {
  const get = () => {
    const [, month, day] = date.split('-').map(Number)
    const now = new Date()
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
    let target = new Date(now.getFullYear(), month - 1, day)
    if (target < today) target = new Date(now.getFullYear() + 1, month - 1, day)
    const diff = Math.max(0, target.getTime() - Date.now())
    return { days: Math.floor(diff / 86400000), hours: Math.floor(diff / 3600000) % 24, minutes: Math.floor(diff / 60000) % 60, seconds: Math.floor(diff / 1000) % 60, passed: diff === 0 }
  }
  const [time, setTime] = useState(get)
  useEffect(() => { const timer = setInterval(() => setTime(get()), 1000); return () => clearInterval(timer) }, [date])
  return <div className="countdown">{time.passed ? <span className="countdown-live">Today is your day! ♡</span> : Object.entries(time).filter(([k]) => k !== 'passed').map(([k,v]) => <div className="time-unit" key={k}><strong>{String(v).padStart(2,'0')}</strong><span>{k}</span></div>)}</div>
}
