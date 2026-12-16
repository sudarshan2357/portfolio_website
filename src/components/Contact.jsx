import { useState } from 'react'
import { CONTACT as C } from '../data.js'

function CopyButton({ value, label }) {
  const [state, setState] = useState('idle')
  async function copy() {
    try { await navigator.clipboard.writeText(value); setState('done') } catch { setState('fail') }
    setTimeout(() => setState('idle'), 2200)
  }
  return (
    <button type="button" className="copy" onClick={copy} aria-label={`Copy ${label}`}>
      {state === 'done' ? 'Copied' : state === 'fail' ? 'Select it instead' : 'Copy'}
    </button>
  )
}

export default function Contact() {
  const rows = [
    ['Work email', C.workEmail, `mailto:${C.workEmail}`],
    ['Alternate email', C.altEmail, `mailto:${C.altEmail}`],
    ['Phone', C.phoneDisplay, `tel:${C.phoneTel}`],
  ]
  return (
    <div className="contact-grid">
      <ul className="contact-list">
        {rows.map(([label, text, href]) => (
          <li key={label}>
            <span className="contact-label">{label}</span>
            <a href={href}>{text}</a>
            <CopyButton value={label === 'Phone' ? C.phoneTel : text} label={label.toLowerCase()} />
          </li>
        ))}
        <li>
          <span className="contact-label">WhatsApp</span>
          <a href={C.whatsapp}>{C.phoneDisplay}</a>
          <span className="copy-spacer" />
        </li>
      </ul>
      <div className="contact-actions">
        <a className="btn btn-orange" href={C.whatsapp}>Message on WhatsApp</a>
        <a className="btn btn-light" href="/Sudarshan_Singh_Resume.pdf" download>Download resume (PDF)</a>
        <a className="btn btn-ghost-light" href={C.linkedin}>LinkedIn profile</a>
        <a className="btn btn-ghost-light" href={C.github}>GitHub code</a>
        <a className="btn btn-ghost-light" href={C.leetcode}>LeetCode profile</a>
      </div>
    </div>
  )
}
