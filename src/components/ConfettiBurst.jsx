import confetti from 'canvas-confetti'
export function burst() {
  const end = Date.now() + 1700
  const colors = ['#f3bfd2', '#d8b66a', '#ffffff', '#b98acb', '#e98eae']
  ;(function frame() {
    confetti({ particleCount: 5, angle: 60, spread: 65, origin: { x: 0, y: .72 }, colors, scalar: .95 })
    confetti({ particleCount: 5, angle: 120, spread: 65, origin: { x: 1, y: .72 }, colors, scalar: .95 })
    if (Date.now() < end) requestAnimationFrame(frame)
  })()
}
