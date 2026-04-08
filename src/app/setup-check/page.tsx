import fs from 'fs'
import path from 'path'

export default function SetupCheck() {
  const resumePath = path.join(process.cwd(), 'public', 'resume.pdf')
  const resumeExists = fs.existsSync(resumePath)
  const resumeSize = resumeExists ? fs.statSync(resumePath).size : 0
  const hasResendKey = !!process.env.RESEND_API_KEY
  const hasContactEmail = !!process.env.CONTACT_EMAIL

  return (
    <div style={{ padding: '40px', fontFamily: 'monospace', background: '#000', color: '#e5e5e5', minHeight: '100vh' }}>
      <h1 style={{ color: '#3b82f6', marginBottom: '24px' }}>Setup Check</h1>
      <table style={{ borderCollapse: 'collapse', width: '100%' }}>
        {[
          ['resume.pdf in /public', resumeExists, resumeExists ? `${resumeSize} bytes` : 'MISSING — copy file to /public/resume.pdf'],
          ['RESEND_API_KEY set', hasResendKey, hasResendKey ? '✓ set' : 'MISSING — add to .env.local'],
          ['CONTACT_EMAIL set', hasContactEmail, hasContactEmail ? String(process.env.CONTACT_EMAIL) : 'using default: samarthmutagekar.dev@gmail.com'],
        ].map(([label, ok, note]) => (
          <tr key={String(label)} style={{ borderBottom: '1px solid #222' }}>
            <td style={{ padding: '12px', color: ok ? '#22c55e' : '#ef4444', width: '28px' }}>{ok ? '✓' : '✗'}</td>
            <td style={{ padding: '12px' }}>{String(label)}</td>
            <td style={{ padding: '12px', color: '#737373', fontSize: '13px' }}>{String(note)}</td>
          </tr>
        ))}
      </table>
      <div style={{ marginTop: '32px', color: '#737373', fontSize: '13px' }}>
        Visit /api/resume to test download directly.<br/>
        Delete this page before deploying.
      </div>
    </div>
  )
}
