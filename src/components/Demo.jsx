import { useRef, useState } from 'react'
import { useReducedMotion } from 'motion/react'

const P = { you: [60, 170], a: [200, 70], b: [200, 270], c: [370, 70], d: [370, 270], srv: [570, 170] }
const NAMES = { you: 'You, offline', a: 'Phone A', b: 'Phone B', c: 'Phone C, online', d: 'Phone D, online', srv: 'Server' }
const LINKS = [['you', 'a'], ['you', 'b'], ['a', 'c'], ['b', 'd'], ['a', 'd'], ['c', 'srv'], ['d', 'srv']]
const START = [{ k: 'idle', t: 'Press “Send ₹500”.' }]

async function shortHash(text) {
  try {
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text))
    return [...new Uint8Array(buf)].slice(0, 4).map((b) => b.toString(16).padStart(2, '0')).join('')
  } catch {
    return Math.random().toString(16).slice(2, 10)
  }
}

export default function Demo() {
  const reduce = useReducedMotion()
  const run = useRef(0)
  const count = useRef(0)
  const [lit, setLit] = useState([])
  const [pkts, setPkts] = useState([])
  const [bal, setBal] = useState({ a: 2000, b: 0 })
  const [log, setLog] = useState(START)
  const [busy, setBusy] = useState(false)

  const add = (k, t) => setLog((l) => [...(l[0]?.k === 'idle' ? [] : l), { k, t }].slice(-8))

  function hop(from, to, id, evil, key) {
    return new Promise((res) => {
      const [x1, y1] = P[from]
      const [x2, y2] = P[to]
      const dur = reduce ? 1 : 520
      let t0
      const f = (t) => {
        if (id !== run.current) { setPkts((p) => p.filter((q) => q.key !== key)); return res(false) }
        t0 ??= t
        const k = Math.min((t - t0) / dur, 1)
        const pos = { key, evil, x: x1 + (x2 - x1) * k, y: y1 + (y2 - y1) * k }
        setPkts((p) => [...p.filter((q) => q.key !== key), pos])
        if (k < 1) return requestAnimationFrame(f)
        setPkts((p) => p.filter((q) => q.key !== key))
        setLit((l) => [...new Set([...l, to])])
        res(true)
      }
      requestAnimationFrame(f)
    })
  }

  async function send(evil) {
    const id = ++run.current
    const amt = 500
    count.current += 1
    const n = count.current
    setBusy(true); setLit(['you']); setPkts([]); setLog([])
    add('info', evil ? 'A relay flips bits in the encrypted packet.' : `Phone encrypts and signs a ₹${amt} payment.`)
    const waves = [[['you', 'a'], ['you', 'b']], [['a', 'c'], ['b', 'd'], ['a', 'd']]]
    let w = 0
    for (const wave of waves) {
      const ok = await Promise.all(wave.map(([p, q], i) => hop(p, q, id, evil, `w${w}-${i}`)))
      w += 1
      if (ok.includes(false)) return
    }
    add('info', 'Two phones with internet now hold three copies.')
    const h = await shortHash(`packet-${n}-${evil}`)
    let first = true
    for (const [i, via] of ['c', 'd', 'd'].entries()) {
      if (!(await hop(via, 'srv', id, evil, `u${i}`))) return
      if (evil) add('bad', `Rejected: authentication tag mismatch.`)
      else if (!first) add('dup', `Duplicate dropped: ${h} is already claimed.`)
      else { first = false; setBal((b) => ({ a: b.a - amt, b: b.b + amt })); add('ok', `Claimed ${h}. Settled ₹${amt} once.`) }
    }
    setBusy(false)
  }

  function reset() {
    run.current += 1
    setBal({ a: 2000, b: 0 }); setLit([]); setPkts([]); setLog(START); setBusy(false)
  }

  return (
    <div className="demo">
      <div className="demo-controls">
        <button className="btn btn-orange" type="button" disabled={busy} onClick={() => send(false)}>Send ₹500</button>
        <button className="btn btn-ghost" type="button" disabled={busy} onClick={() => send(true)}>Tamper with the packet</button>
        <button className="btn btn-ghost" type="button" onClick={reset}>Reset</button>
      </div>
      <div className="demo-grid">
        <svg className="mesh" viewBox="0 0 640 340" role="img" aria-label="A sender phone, four relay phones and a server. Encrypted packets travel from the sender through the relays to the server.">
          {LINKS.map(([p, q]) => (
            <line key={p + q} x1={P[p][0]} y1={P[p][1]} x2={P[q][0]} y2={P[q][1]} />
          ))}
          {Object.entries(P).map(([k, [x, y]]) => (
            <g key={k}>
              <circle className={'node' + (lit.includes(k) ? ' on' : '')} cx={x} cy={y} r={k === 'srv' ? 38 : 24} />
              <text x={x} y={y + (k === 'srv' ? 64 : 46)}>{NAMES[k]}</text>
            </g>
          ))}
          {pkts.map((p) => (
            <rect key={p.key} className={'pkt' + (p.evil ? ' evil' : '')} x={p.x - 9} y={p.y - 9} width="18" height="18" rx="3" />
          ))}
        </svg>
        <div className="ledger">
          <div className="bal">
            <div><span>Sender</span><b>₹{bal.a}</b></div>
            <div><span>Receiver</span><b>₹{bal.b}</b></div>
          </div>
          <ol className="log" aria-live="polite">
            {log.map((l, i) => (<li key={i} className={l.k}>{l.t}</li>))}
          </ol>
        </div>
      </div>
      <p className="demo-note">An illustration running in your browser with pretend money. It does not call the real backend. The packet hash is a real SHA-256 of a stand-in value.</p>
    </div>
  )
}
