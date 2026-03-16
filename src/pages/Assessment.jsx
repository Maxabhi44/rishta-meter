import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { questions, categories } from '../data/questions'
import { calculateScores, getPersonality } from '../data/scoring'
import { T } from '../data/translations'

function Assessment({ lang, setLang }) {
  const navigate = useNavigate()
  const t = T[lang]
  const [currentQ, setCurrentQ] = useState(0)
  const [answers, setAnswers] = useState(() => {
    const saved = localStorage.getItem('rm_answers')
    return saved ? JSON.parse(saved) : {}
  })
  const [shake, setShake] = useState(false)

  const total = questions.length
  const pct = Math.round(((currentQ + 1) / total) * 100)
  const q = questions[currentQ]

  useEffect(() => {
    localStorage.setItem('rm_answers', JSON.stringify(answers))
  }, [answers])

  const selectOpt = (i) => {
    setAnswers(prev => ({ ...prev, [currentQ]: i }))
  }

  const nextQ = () => {
    if (answers[currentQ] === undefined) {
      setShake(true)
      setTimeout(() => setShake(false), 600)
      return
    }
    if (currentQ < total - 1) {
      setCurrentQ(prev => prev + 1)
    } else {
      const scores = calculateScores(answers, questions)
      const personality = getPersonality(scores)
      localStorage.setItem('rm_scores', JSON.stringify(scores))
      localStorage.setItem('rm_personality', JSON.stringify(personality))
      navigate('/results/local')
    }
  }

  const prevQ = () => {
    if (currentQ > 0) setCurrentQ(prev => prev - 1)
  }

  const letters = ['A', 'B', 'C', 'D']

  return (
    <div style={{ minHeight: '100vh', background: '#FBF7F0', fontFamily: "'DM Sans', sans-serif" }}>

      {/* HEADER */}
      <header style={{
        position: 'sticky', top: 0, zIndex: 100,
        background: 'rgba(251,247,240,0.92)',
        borderBottom: '1px solid rgba(124,28,46,0.15)',
        padding: '12px 24px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between'
      }}>
        <div style={{ fontFamily: "'Playfair Display', serif", fontSize: '22px', color: '#7B1C2E' }}>
          Rishta<span style={{ color: '#B8922A' }}>Meter</span>
        </div>
        <div style={{
          display: 'flex', gap: '2px',
          background: '#F5EFE3',
          border: '1px solid rgba(124,28,46,0.15)',
          borderRadius: '20px', padding: '3px'
        }}>
          {['en', 'hi'].map(l => (
            <button key={l} onClick={() => setLang(l)} style={{
              padding: '5px 14px', border: 'none', cursor: 'pointer',
              borderRadius: '16px', fontSize: '13px', fontWeight: 500,
              background: lang === l ? '#7B1C2E' : 'transparent',
              color: lang === l ? 'white' : '#9A7A6A',
              fontFamily: "'DM Sans', sans-serif"
            }}>
              {l === 'en' ? 'EN' : 'हि'}
            </button>
          ))}
        </div>
      </header>

      <div style={{ maxWidth: '640px', margin: '0 auto', padding: '32px 24px' }}>

        {/* PROGRESS */}
        <div style={{ marginBottom: '24px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', color: '#9A7A6A', marginBottom: '8px' }}>
            <span>{t.qCounter(currentQ + 1, total)}</span>
            <span>{pct}%</span>
          </div>
          <div style={{ height: '4px', background: '#F5EFE3', borderRadius: '4px', overflow: 'hidden' }}>
            <div style={{
              height: '100%',
              width: `${pct}%`,
              background: 'linear-gradient(90deg, #7B1C2E, #C4657A)',
              borderRadius: '4px',
              transition: 'width 0.5s ease'
            }} />
          </div>
        </div>

        {/* CATEGORY BADGE */}
        <div style={{
          display: 'inline-block',
          background: '#F5E6C0',
          border: '1px solid rgba(184,146,42,0.3)',
          color: '#B8922A',
          borderRadius: '20px',
          padding: '5px 14px',
          fontSize: '12px', fontWeight: 500,
          marginBottom: '20px',
          fontFamily: lang === 'hi' ? "'Noto Sans Devanagari', sans-serif" : "'DM Sans', sans-serif"
        }}>
          {lang === 'hi' ? categories[q.cat].hi : categories[q.cat].en}
        </div>

        {/* QUESTION CARD */}
        <div style={{
          background: 'white',
          border: '1px solid rgba(124,28,46,0.15)',
          borderRadius: '20px',
          padding: '32px',
          boxShadow: '0 2px 20px rgba(91,18,32,0.08)',
          marginBottom: '24px'
        }}>
          <p style={{
            fontFamily: lang === 'hi' ? "'Noto Sans Devanagari', sans-serif" : "'Playfair Display', serif",
            fontSize: lang === 'hi' ? '18px' : '20px',
            color: '#2C1810',
            lineHeight: 1.5,
            marginBottom: '28px'
          }}>
            {lang === 'hi' ? q.hi : q.en}
          </p>

          {/* OPTIONS */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {q.opts.map((opt, i) => (
              <button
                key={i}
                onClick={() => selectOpt(i)}
                style={{
                  width: '100%', textAlign: 'left',
                  padding: '14px 18px',
                  background: answers[currentQ] === i ? '#FEF0F2' : '#FBF7F0',
                  border: answers[currentQ] === i ? '1.5px solid #7B1C2E' : '1.5px solid rgba(124,28,46,0.15)',
                  borderRadius: '12px',
                  fontFamily: lang === 'hi' ? "'Noto Sans Devanagari', sans-serif" : "'DM Sans', sans-serif",
                  fontSize: '14px',
                  color: answers[currentQ] === i ? '#7B1C2E' : '#6B4A3A',
                  fontWeight: answers[currentQ] === i ? 500 : 400,
                  cursor: 'pointer',
                  display: 'flex', alignItems: 'center', gap: '12px',
                  transition: 'all 0.2s',
                  outline: shake && answers[currentQ] === undefined ? '2px solid #A82840' : 'none'
                }}
              >
                <span style={{
                  width: '26px', height: '26px', borderRadius: '50%',
                  background: answers[currentQ] === i ? '#7B1C2E' : '#F5EFE3',
                  border: answers[currentQ] === i ? 'none' : '1px solid rgba(124,28,46,0.2)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '12px', fontWeight: 600, flexShrink: 0,
                  color: answers[currentQ] === i ? 'white' : '#9A7A6A',
                  fontFamily: "'DM Sans', sans-serif"
                }}>
                  {letters[i]}
                </span>
                {lang === 'hi' ? opt.hi : opt.en}
              </button>
            ))}
          </div>
        </div>

        {/* NAV BUTTONS */}
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <button
            onClick={prevQ}
            disabled={currentQ === 0}
            style={{
              padding: '12px 24px', borderRadius: '50px',
              fontFamily: "'DM Sans', sans-serif",
              fontSize: '14px', fontWeight: 500,
              cursor: currentQ === 0 ? 'not-allowed' : 'pointer',
              border: '1.5px solid rgba(124,28,46,0.15)',
              background: 'white', color: '#6B4A3A',
              opacity: currentQ === 0 ? 0.4 : 1
            }}
          >
            {t.backBtn}
          </button>
          <button
            onClick={nextQ}
            style={{
              padding: '12px 24px', borderRadius: '50px',
              fontFamily: "'DM Sans', sans-serif",
              fontSize: '14px', fontWeight: 500,
              cursor: 'pointer',
              border: '1.5px solid #7B1C2E',
              background: '#7B1C2E', color: 'white'
            }}
          >
            {currentQ === total - 1 ? t.seeResults : t.nextBtn}
          </button>
        </div>

      </div>
    </div>
  )
}

export default Assessment