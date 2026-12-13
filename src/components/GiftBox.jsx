import { useState } from 'react'
import { motion } from 'framer-motion'

export default function GiftBox({ onOpen }) {
  const [opened, setOpened] = useState(false)
  const open = () => { if (opened) return; setOpened(true); window.setTimeout(onOpen, 1500) }
  return <motion.button className={`gift-scene ${opened ? 'is-open' : ''}`} onClick={open} aria-label="Open the birthday gift" whileHover={!opened ? { scale: 1.045, rotate: 1 } : {}} whileTap={{ scale: .97 }}>
    <span className="gift-glow" />
    <span className="gift-lid"><i className="bow bow-left"/><i className="bow bow-right"/><i className="bow-knot"/><i className="lid-ribbon"/></span>
    <span className="gift-box"><i className="box-ribbon"/><i className="box-shine"/></span>
    <span className="gift-shadow" />
  </motion.button>
}
