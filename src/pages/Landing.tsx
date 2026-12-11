import { useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { BookOpen, Briefcase, CalendarCheck, ChevronDown, ClipboardCheck, GraduationCap, Landmark, Loader2, MessageCircleQuestion, Newspaper, PenLine, Send, Sparkles, Timer, Wand2 } from 'lucide-react'
import { Logo } from '../ui'
import '../styles/landing.css'

const CHIPS = [
  { c: 1, r: 1, icon: BookOpen, t: 'Complete GS Syllabus', tone: '' },
  { c: 6, r: 1, icon: ClipboardCheck, t: 'Prelims MCQs', tone: 'gold' },
  { c: 1, r: 2, icon: PenLine, t: 'Instant Answer Evaluation', tone: '' },
  { c: 7, r: 2, icon: Sparkles, t: 'Model Answers', tone: 'gold' },
  { c: 2, r: 3, icon: Newspaper, t: 'Daily News Analysis', tone: 'gold' },
  { c: 6, r: 3, icon: MessageCircleQuestion, t: 'AI Doubt Resolution', tone: '' },
]

const FAQ = [
  ['What is free and what is Premium?', 'Learning and practice are open: all lessons, PYQ practice, current-affairs reading, daily targets and your mistake notebook. Premium (₹299 a month or ₹2,499 a year) adds unlimited AI tutor and evaluations, ranked mocks, mock interviews, AI maps and downloads.'],
  ['Can I get Premium free?', 'Yes. Invite friends with your referral code and earn extra Premium days, up to 90 bonus days a year.'],
  ['How fast and accurate is the Mains evaluation?', 'You get marks and feedback in under a minute. The current version is a demo scorer that checks structure, keywords, examples and length; full AI evaluation is being connected.'],
  ['I’m a beginner or a working professional. Where should I start?', 'Open your daily targets. They give you a short, realistic plan of news, MCQs, one Mains question and a lesson that fits into a busy day.'],
  ['Does YoLakshya support Hindi?', 'You can choose Hindi or English at signup. More content in both languages is being added.'],
]

function Showcase({ flip, title, sub, cta, children }: { flip?: boolean; title: string; sub: string; cta: string; children: ReactNode }) {
  return (
    <section className={`lp-show ${flip ? 'flip' : ''}`}>
      <div className="lp-panel">{children}</div>
      <div className="lp-show-copy">
        <h2>{title}</h2>
        <p>{sub}</p>
        <Link to="/start" className="btn btn-primary btn-lg">{cta}</Link>
      </div>
    </section>
  )
}

function Skyline() {
  return (
    <svg className="lp-sky" viewBox="0 0 1440 260" preserveAspectRatio="xMidYMax slice" aria-hidden>
      <defs>
        <radialGradient id="door" cx="50%" cy="100%" r="90%"><stop offset="0" stopColor="#fff" stopOpacity=".95" /><stop offset="1" stopColor="#c8904b" /></radialGradient>
      </defs>
      <path d="M0 260 V170 L180 90 L300 160 L470 60 L640 170 L720 130 L900 200 L1060 80 L1240 170 L1440 110 V260Z" fill="#a38c65" opacity=".45" />
      <path d="M0 260 V200 L150 130 L280 190 L430 120 L600 200 L760 150 L930 220 L1100 130 L1280 200 L1440 150 V260Z" fill="#254a72" opacity=".85" />
      <path d="M0 260 V225 L200 180 L380 230 L560 195 L720 235 L900 195 L1080 235 L1260 190 L1440 230 V260Z" fill="#0a2857" />
      <path d="M660 260 V190 a60 60 0 0 1 120 0 V260Z" fill="url(#door)" />
      <circle cx="1180" cy="60" r="26" fill="#e3bd8a" opacity=".9" />
    </svg>
  )
}

export default function Landing() {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <div className="lp">
      <header className="lp-nav">
        <Logo />
        <nav className="lp-links">
          <a href="#features">Features</a><a href="#audience">Who it’s for</a><a href="#tokens">Pricing</a><a href="#faq">FAQ</a>
        </nav>
        <Link to="/start" className="btn btn-primary btn-sm">Login / Sign up</Link>
      </header>

      {/* 1. Hero */}
      <section className="lp-hero">
        <div className="lp-hero-in">
          <span className="lp-pill"><span className="token-coin" style={{ width: 20, height: 20, fontSize: 10 }}>Y</span> Start free when you sign up</span>
          <h1>Crack UPSC with your<br />Personal AI Mentor</h1>
          <p>100% Prelims & Mains prep with daily guidance</p>
          <div className="row wrap" style={{ justifyContent: 'center' }}>
            <Link to="/start" className="btn btn-primary btn-lg">Get Started Free</Link>
            <a href="#features" className="btn btn-secondary btn-lg">See how it works</a>
          </div>
        </div>
        <Skyline />
        <a href="#journey" className="lp-scroll" aria-label="Scroll down"><ChevronDown size={18} /><span>SCROLL</span></a>
      </section>

      {/* 2. Journey */}
      <section id="journey" className="lp-journey">
        <h2>Your journey to LBSNAA starts today</h2>
        <div className="lp-landscape" aria-hidden>
          <svg viewBox="0 0 1000 260" preserveAspectRatio="xMidYMax slice">
            <rect width="1000" height="260" fill="url(#sun)" />
            <defs><linearGradient id="sun" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f8ecda" /><stop offset="1" stopColor="#e3bd8a" /></linearGradient></defs>
            <path d="M0 260 V150 L160 90 L300 150 L470 70 L640 160 L800 100 L1000 160 V260Z" fill="#254a72" opacity=".55" />
            <path d="M0 260 V190 L200 140 L420 200 L620 150 L820 210 L1000 170 V260Z" fill="#0a2857" opacity=".9" />
            <path d="M440 260 V170 h120 V260Z" fill="#c8904b" /><path d="M440 170 L500 130 L560 170Z" fill="#9c6b2d" />
          </svg>
        </div>
        <p className="lp-built">Built for aspirants who want a clear plan, honest feedback and a mentor that never sleeps.</p>
      </section>

      {/* 3. Everything you need */}
      <section id="features" className="lp-everything">
        <div className="lp-chipgrid">
          {CHIPS.map(({ c, r, icon: Icon, t, tone }) => (
            <div key={t} className={`lp-chip ${tone}`} style={{ gridColumn: `${c} / span 2`, gridRow: r }}><span className="icon-box"><Icon size={18} /></span>{t}</div>
          ))}
          <h2 className="lp-everything-title">Everything You Need for<br />Prelims & Mains</h2>
        </div>
      </section>

      {/* 4. Showcases */}
      <Showcase title="Practice Prelims MCQs, Get Instant Explanations" sub="Learn from every question with explanations that show the trap and a hook to remember it." cta="Start Practicing">
        <div className="lp-mockcard">
          <div className="row between"><span className="badge badge-navy">Indian Polity</span><span className="badge">Prelims 2024</span></div>
          <p className="lp-q">Under which Article has the Supreme Court placed the Right to Privacy?</p>
          {[['A', 'Article 15', 2], ['B', 'Article 16', 1], ['C', 'Article 19', 7], ['D', 'Article 21', 90]].map(([l, o, p]) => (
            <div key={l as string} className={`option ${l === 'D' ? 'correct' : ''}`} style={{ padding: '9px 12px' }}>
              <span className="bar" style={{ width: `${p}%` }} /><span className="letter">{l}</span><span className="grow">{o}</span><b style={{ fontSize: 13 }}>{p}%</b>
            </div>
          ))}
          <div className="callout callout-trap"><b>Trap</b>Article 19 covers freedoms like speech, so it feels right.</div>
          <div className="callout callout-hook"><b>Memory hook</b>Privacy is personal liberty: Puttaswamy put it in 21.</div>
        </div>
      </Showcase>

      <Showcase flip title="Get Your Mains Answer Evaluated in 60 Seconds" sub="Marks, feedback and a model answer, the way UPSC evaluates." cta="Evaluate Now">
        <div className="lp-mockcard">
          <div className="row"><span className="badge badge-navy">GS 3</span><span className="badge">10 marks · 150 words</span></div>
          <p className="lp-q">Discuss the formation and effects of photochemical smog.</p>
          <div className="lp-lines"><i /><i /><i style={{ width: '70%' }} /></div>
          <button className="btn btn-accent btn-block" tabIndex={-1}><Wand2 size={16} /> Evaluate Answer</button>
          <div className="col" style={{ gap: 6 }}>
            {['Reading your answer', 'Checking structure and keywords', 'Marking against UPSC standard'].map((t) => <div key={t} className="row muted" style={{ fontSize: 13 }}><Loader2 size={13} /> {t}</div>)}
          </div>
          <div className="row between" style={{ marginTop: 6 }}><b>Marks Scored</b><span className="lp-score">7.5<small>/10</small></span></div>
        </div>
      </Showcase>

      <Showcase title="Doubt Resolution with AI Mentor" sub="Get answers to every doubt 24x7, with notes you can revise later." cta="Ask a Doubt">
        <div className="lp-mockcard" style={{ minHeight: 300, justifyContent: 'space-between' }}>
          <div className="chat">
            <div className="bubble me">What are Fundamental Rights?</div>
            <div className="bubble ai">Fundamental Rights (Part III, Articles 12–35) are basic rights enforceable by courts. Six groups: Equality, Freedom, Against Exploitation, Religion, Cultural & Educational, and Constitutional Remedies.</div>
          </div>
          <div className="row"><div className="input muted" style={{ flex: 1 }}>Ask anything…</div><span className="btn btn-accent"><Send size={16} /></span></div>
        </div>
      </Showcase>

      <Showcase flip title="The Complete GS Syllabus, Simplified for You" sub="Simple lessons and smart notes for every subject, made for quick understanding and revision." cta="Start Learning">
        <div className="lp-mockcard">
          <span className="badge badge-gold">Indian Polity</span>
          <h3>Unit 3 · Preamble of the Constitution</h3>
          {[['Text of the Preamble', '3m', true], ['Key Concepts in the Preamble', '10m', false], ['Significance of the Preamble', '5m', false]].map(([t, m, d]) => (
            <div key={t as string} className="target"><span className={`check ${d ? 'done' : ''}`}>{d ? '✓' : ''}</span><div className="grow"><b style={{ fontSize: 14 }}>{t}</b></div><span className="muted" style={{ fontSize: 13 }}>{m}</span></div>
          ))}
          <div className="callout callout-trap"><b>Common mistake</b>The Preamble promises economic justice, not economic liberty.</div>
        </div>
      </Showcase>

      <Showcase title="Know Exactly Where to Start & What to Study" sub="Your AI mentor gives personalised daily targets that build your UPSC habit." cta="Set Up Targets">
        <div className="lp-mockcard">
          <b>Your Targets</b>
          {[['Read & practice today’s news', '25 min · 4 articles', true, Newspaper], ['Practice 5 Prelims MCQs', '10 min · Mixed', true, ClipboardCheck], ['Daily Mains Question', 'Today: Geography', false, PenLine], ['Finish one lesson', 'Indian Polity · Unit 3', false, CalendarCheck]].map(([t, m, d, I]) => {
            const Icon = I as typeof Newspaper
            return <div key={t as string} className="target"><span className="icon-box" style={{ width: 36, height: 36 }}><Icon size={16} /></span><div className="grow"><b style={{ fontSize: 14 }}>{t as string}</b><div className="muted" style={{ fontSize: 12 }}>{m as string}</div></div><span className={`check ${d ? 'done' : ''}`}>{d ? '✓' : ''}</span></div>
          })}
        </div>
      </Showcase>

      {/* 5. Audience */}
      <section id="audience" className="lp-sec">
        <h2>Made for Every UPSC Aspirant</h2>
        <div className="grid grid-3" style={{ marginTop: 32 }}>
          {[
            [GraduationCap, 'Full-time Aspirants', 'Prelims and Mains prep in one place, with daily targets that keep you on track.'],
            [Briefcase, 'Working Professionals', 'Study in the hours you have after work, with a plan that fits your routine.'],
            [Landmark, 'College Students', 'Start early, build strong basics and plan your prep around semesters.'],
          ].map(([I, t, d]) => {
            const Icon = I as typeof Timer
            return <div key={t as string} className="card card-hover"><div className="icon-box gold"><Icon size={22} /></div><h4 style={{ margin: '12px 0 6px' }}>{t as string}</h4><p className="muted">{d as string}</p></div>
          })}
        </div>
      </section>

      {/* 6. Tokens */}
      <section id="tokens" className="lp-sec" style={{ paddingTop: 0 }}>
        <div className="card card-navy lp-tokens">
          <div>
            <span className="badge badge-gold"><Sparkles size={12} /> Free to begin</span>
            <h2 style={{ margin: '12px 0 8px' }}>Open learning, Premium when you’re ready</h2>
            <p style={{ color: '#b4c2d8', maxWidth: 440 }}>Lessons, PYQ practice and current affairs are free. Premium unlocks unlimited AI, ranked mocks, interviews and more.</p>
            <Link to="/start" className="btn btn-accent btn-lg" style={{ marginTop: 20 }}>Start free</Link>
          </div>
          <div className="lp-costs">
            {[['Free', '₹0'], ['Premium Monthly', '₹299 / month'], ['Premium Yearly', '₹2,499 / year (save 30%)']].map(([l, c]) => (
              <div key={l} className="row between"><span>{l}</span><b>{c}</b></div>
            ))}
            <div className="row between"><span>Refer friends</span><b style={{ color: 'var(--gold-300)' }}>Earn free days</b></div>
          </div>
        </div>
      </section>

      {/* 7. FAQ */}
      <section id="faq" className="lp-sec" style={{ maxWidth: 820, paddingTop: 0 }}>
        <h2>Frequently Asked Questions</h2>
        <div style={{ marginTop: 24 }}>
          {FAQ.map(([q, a], i) => (
            <div key={q} className="lp-faq">
              <button onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i}><span>{q}</span><ChevronDown size={18} style={{ transform: open === i ? 'rotate(180deg)' : undefined, transition: '.2s' }} /></button>
              {open === i && <p>{a}</p>}
            </div>
          ))}
        </div>
      </section>

      {/* 8. Final CTA */}
      <section className="lp-cta">
        <h2>Your daily UPSC discipline starts today with YoLakshya</h2>
        <Link to="/start" className="btn btn-primary btn-lg">Sign Up for Free</Link>
      </section>

      <footer className="lp-foot">
        <div className="col" style={{ gap: 8 }}><Logo light size={30} /><span>Your personal AI mentor for UPSC preparation.</span></div>
        <div className="lp-foot-cols">
          <div><b>Study</b><a href="#features">Prelims</a><a href="#features">Mains</a><a href="#features">Current Affairs</a></div>
          <div><b>Product</b><a href="#tokens">Pricing</a><a href="#faq">FAQ</a></div>
        </div>
        <span style={{ width: '100%' }}>© YoLakshya. Built for UPSC aspirants.</span>
      </footer>
    </div>
  )
}
