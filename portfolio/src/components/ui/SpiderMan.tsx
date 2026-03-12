import { useState, useEffect, useRef } from 'react'

const ACTIONS = ['swinging', 'jumping', 'throwing', 'hello']

export default function SpiderMan() {
  const [action, setAction] = useState('idle')
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [showText, setShowText] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const interval = setInterval(() => {
      const randomAction = ACTIONS[Math.floor(Math.random() * ACTIONS.length)]
      setAction(randomAction)
      setShowText(randomAction === 'hello')

      if (randomAction === 'jumping') {
        setPosition({ x: Math.random() * 100 - 50, y: -50 })
      }

      setTimeout(() => {
        setAction('idle')
        setShowText(false)
        setPosition({ x: 0, y: 0 })
      }, 2000)
    }, 4000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div
      ref={containerRef}
      className="spider-man-container"
      style={{
        position: 'fixed',
        bottom: '20px',
        right: '20px',
        zIndex: 40,
        perspective: '1000px',
      }}
    >
      {showText && (
        <div className="spider-speech-bubble">
          <div className="speech-text">Hey! I'm here! 👋</div>
        </div>
      )}

      <div
        className={`spider-man ${action}`}
        style={{
          transform: `translate(${position.x}px, ${position.y}px)`,
          transition: 'transform 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        }}
      >
        {/* Realistic Spider-Man SVG */}
        <svg
          viewBox="0 0 200 280"
          className="spider-svg"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <radialGradient id="headGradient" cx="35%" cy="35%">
              <stop offset="0%" stopColor="#e74c3c" />
              <stop offset="100%" stopColor="#c0392b" />
            </radialGradient>
            <linearGradient id="suitGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#e74c3c" />
              <stop offset="50%" stopColor="#c0392b" />
              <stop offset="100%" stopColor="#a93226" />
            </linearGradient>
            <filter id="shadow">
              <feDropShadow dx="2" dy="4" stdDeviation="3" floodOpacity="0.3" />
            </filter>
          </defs>

          {/* Head/Mask */}
          <ellipse
            cx="100"
            cy="65"
            rx="38"
            ry="42"
            fill="url(#headGradient)"
            stroke="#1a1a1a"
            strokeWidth="1.5"
            filter="url(#shadow)"
          />

          {/* Eye whites */}
          <ellipse cx="82" cy="55" rx="14" ry="18" fill="#ffffff" />
          <ellipse cx="118" cy="55" rx="14" ry="18" fill="#ffffff" />

          {/* Eye pupils - animated */}
          <circle cx="82" cy="58" r="9" fill="#1a1a1a" />
          <circle cx="118" cy="58" r="9" fill="#1a1a1a" />

          {/* Web pattern on mask */}
          <path
            d="M 82 40 Q 100 50 118 40"
            stroke="#ffffff"
            strokeWidth="1"
            fill="none"
            opacity="0.3"
          />
          <path
            d="M 80 65 Q 100 75 120 65"
            stroke="#ffffff"
            strokeWidth="0.8"
            fill="none"
            opacity="0.2"
          />

          {/* Neck */}
          <rect
            x="88"
            y="102"
            width="24"
            height="12"
            fill="url(#suitGradient)"
            stroke="#1a1a1a"
            strokeWidth="1"
          />

          {/* Torso */}
          <ellipse
            cx="100"
            cy="155"
            rx="38"
            ry="50"
            fill="url(#suitGradient)"
            stroke="#1a1a1a"
            strokeWidth="2"
            filter="url(#shadow)"
          />

          {/* Chest spider symbol */}
          <g id="spider-symbol">
            {/* Body */}
            <circle cx="100" cy="155" r="8" fill="#000" />
            {/* Legs - stylized spider */}
            <line
              x1="92"
              y1="155"
              x2="75"
              y2="145"
              stroke="#000"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <line
              x1="108"
              y1="155"
              x2="125"
              y2="145"
              stroke="#000"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <line
              x1="92"
              y1="155"
              x2="75"
              y2="165"
              stroke="#000"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <line
              x1="108"
              y1="155"
              x2="125"
              y2="165"
              stroke="#000"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </g>

          {/* Left Shoulder/Arm */}
          <g id="left-arm-group" className={`arm ${action}`}>
            <ellipse cx="72" cy="130" rx="10" ry="24" fill="url(#suitGradient)" stroke="#1a1a1a" strokeWidth="1.5" />
            <ellipse cx="55" cy="95" rx="9" ry="28" fill="url(#suitGradient)" stroke="#1a1a1a" strokeWidth="1.5" />
            <circle cx="50" cy="65" r="7" fill="#ffc0ad" stroke="#1a1a1a" strokeWidth="1" />
          </g>

          {/* Right Shoulder/Arm */}
          <g id="right-arm-group" className={`arm ${action}`}>
            <ellipse cx="128" cy="130" rx="10" ry="24" fill="url(#suitGradient)" stroke="#1a1a1a" strokeWidth="1.5" />
            <ellipse cx="145" cy="95" rx="9" ry="28" fill="url(#suitGradient)" stroke="#1a1a1a" strokeWidth="1.5" />
            <circle cx="150" cy="65" r="7" fill="#ffc0ad" stroke="#1a1a1a" strokeWidth="1" />
          </g>

          {/* Belt detail */}
          <rect
            x="75"
            y="200"
            width="50"
            height="6"
            fill="#1a1a1a"
            opacity="0.6"
            rx="3"
          />

          {/* Left Leg */}
          <g id="left-leg-group" className={`leg ${action}`}>
            <ellipse cx="80" cy="225" rx="11" ry="35" fill="url(#suitGradient)" stroke="#1a1a1a" strokeWidth="1.5" />
            <circle cx="75" cy="260" r="8" fill="#000" stroke="#1a1a1a" strokeWidth="1" />
          </g>

          {/* Right Leg */}
          <g id="right-leg-group" className={`leg ${action}`}>
            <ellipse cx="120" cy="225" rx="11" ry="35" fill="url(#suitGradient)" stroke="#1a1a1a" strokeWidth="1.5" />
            <circle cx="125" cy="260" r="8" fill="#000" stroke="#1a1a1a" strokeWidth="1" />
          </g>

          {/* Web lines when throwing */}
          {action === 'throwing' && (
            <g className="web-throw" opacity="0.7">
              <path
                d="M 150 65 Q 190 40 220 20"
                stroke="#00bfff"
                strokeWidth="2.5"
                fill="none"
                strokeLinecap="round"
              />
              <path
                d="M 150 65 Q 200 80 240 110"
                stroke="#00bfff"
                strokeWidth="2.5"
                fill="none"
                strokeLinecap="round"
              />
              <circle cx="220" cy="20" r="5" fill="#00bfff" opacity="0.8" />
              <circle cx="240" cy="110" r="5" fill="#00bfff" opacity="0.8" />
            </g>
          )}

          {/* Swinging web */}
          {action === 'swinging' && (
            <g className="swing-web" opacity="0.6">
              <path
                d="M 100 0 Q 70 35 60 65"
                stroke="#00bfff"
                strokeWidth="3"
                fill="none"
                strokeLinecap="round"
              />
            </g>
          )}
        </svg>
      </div>

      {/* Web particles when throwing */}
      {action === 'throwing' && (
        <div className="web-particles">
          {[...Array(12)].map((_, i) => (
            <div
              key={i}
              className="web-particle"
              style={{
                left: '85%',
                top: '25%',
                transform: `rotate(${(i / 12) * 360}deg) translateY(-50px)`,
              }}
            />
          ))}
        </div>
      )}
    </div>
  )
}
